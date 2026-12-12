import { fetchComments, fetchReplies } from '@/lib/api/comments.api';
import { infiniteQueryOptions } from '@tanstack/react-query';

export function commentsQueryOptions({
  blogId,
  commentId,
}: {
  blogId: string;
  commentId?: string;
}) {
  return infiniteQueryOptions({
    queryKey: commentId ? ['replies', blogId, commentId] : ['comments', blogId],
    queryFn: ({ pageParam }) =>
      commentId
        ? fetchReplies({ blogId, commentId, cursor: pageParam })
        : fetchComments({ blogId, cursor: pageParam }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.pageInfo.nextCursor,
  });
}
