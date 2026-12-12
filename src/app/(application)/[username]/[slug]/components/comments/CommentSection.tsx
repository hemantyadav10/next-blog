import { ErrorState } from '@/components/error-state';
import { Alert, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { verifyAuth } from '@/lib/auth';
import { commentsQueryOptions } from '@/lib/queries/comments.queries';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { AlertTriangleIcon } from 'lucide-react';
import LoginPromptDialog from '../LoginPromptDialog';
import CommentEditor from './CommentEditor';
import CommentList from './CommentList';

interface CommentSectionProps {
  isCommentsEnabled: boolean;
  blogId: string;
  slug: string;
  authorUsername: string;
  totalComments: number;
}

async function CommentSection({
  isCommentsEnabled,
  blogId,
  slug,
  authorUsername,
  totalComments = 0,
}: CommentSectionProps) {
  const { isAuthenticated, user } = await verifyAuth();

  const queryClient = new QueryClient();
  let fetchError: string | null = null;

  try {
    await queryClient.infiniteQuery(commentsQueryOptions({ blogId }));
  } catch (error) {
    fetchError =
      error instanceof Error ? error.message : 'Failed to load comments';
  }

  return (
    <div className="scroll-mt-20 space-y-8" id="comments">
      <p className="text-xl font-semibold">Comments {`(${totalComments})`}</p>

      {/* Show editor only if authenticated AND comments enabled */}
      {isAuthenticated && isCommentsEnabled && (
        <CommentEditor
          blogId={blogId}
          user={{
            _id: user.userId,
            username: user.username,
            lastName: user.lastName,
            firstName: user.firstName,
            profilePicture: user.profilePicture ?? '',
          }}
        />
      )}

      {/* Show login prompt only if NOT authenticated AND comments enabled */}
      {!isAuthenticated && isCommentsEnabled && (
        <LoginPromptDialog
          trigger={
            <Button
              variant={'outline'}
              className="text-muted-foreground dark:hover:border-ring hover:text-muted-foreground hover:border-ring min-h-16 w-full items-start justify-start px-3 py-4 text-sm font-normal hover:bg-transparent active:bg-transparent"
            >
              Leave a comment...
            </Button>
          }
          hash="#comments"
          title="Add your thoughts"
          description="Sign in to comment and share your perspective."
        />
      )}

      {/* Show disabled message regardless of auth status */}
      {!isCommentsEnabled && (
        <Alert variant={'warning'}>
          <AlertTriangleIcon />
          <AlertTitle className="font-normal">
            Commenting is currently turned off for this post. You can still view
            existing comments, but new comments cannot be added.
          </AlertTitle>
        </Alert>
      )}

      {fetchError && <ErrorState resource="comments" />}

      {!fetchError && (
        <HydrationBoundary state={dehydrate(queryClient)}>
          <CommentList
            blogId={blogId}
            isAuthenticated={isAuthenticated}
            user={
              user
                ? {
                    _id: user.userId,
                    username: user.username,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    profilePicture: user.profilePicture ?? '',
                  }
                : undefined
            }
            isCommentsEnabled={isCommentsEnabled}
            slug={slug}
            authorUsername={authorUsername}
          />
        </HydrationBoundary>
      )}
    </div>
  );
}

export default CommentSection;
