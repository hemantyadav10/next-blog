import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { type Editor } from '@tiptap/react';
import {
  Bold,
  ChevronLeftIcon,
  ChevronRightIcon,
  Code,
  Heading,
  Italic,
  List,
  Minus,
  Quote,
  SquareCode,
  Strikethrough,
  Underline as UnderlineIcon,
} from 'lucide-react';
import { useState } from 'react';
import AddLinkDialog from './AddLinkDialog';
import MarkdownHelp from './MarkdownHelp';

interface ToolbarAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  isActive: () => boolean;
}

const MenuBar = ({ editor }: { editor: Editor | null }) => {
  const [linkPopoverOpen, setLinkPopoverOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [showTools, setShowTools] = useState(false);

  if (!editor) return null;

  // Primary actions (always visible)
  const primaryActions: ToolbarAction[] = [
    {
      id: 'bold',
      label: 'Bold',
      icon: <Bold />,
      onClick: () => editor.chain().focus().toggleBold().run(),
      isActive: () => editor.isActive('bold'),
    },
    {
      id: 'italic',
      label: 'Italic',
      icon: <Italic />,
      onClick: () => editor.chain().focus().toggleItalic().run(),
      isActive: () => editor.isActive('italic'),
    },
    {
      id: 'heading',
      label: 'Heading',
      icon: <Heading />,
      onClick: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
      isActive: () => editor.isActive('heading', { level: 3 }),
    },
    {
      id: 'codeBlock',
      label: 'Code Block',
      icon: <SquareCode />,
      onClick: () => editor.chain().focus().toggleCodeBlock().run(),
      isActive: () => editor.isActive('codeBlock'),
    },
    {
      id: 'underline',
      label: 'Underline',
      icon: <UnderlineIcon />,
      onClick: () => editor.chain().focus().toggleUnderline().run(),
      isActive: () => editor.isActive('underline'),
    },
    {
      id: 'strikethrough',
      label: 'Strikethrough',
      icon: <Strikethrough />,
      onClick: () => editor.chain().focus().toggleStrike().run(),
      isActive: () => editor.isActive('strike'),
    },
    {
      id: 'code',
      label: 'Inline Code',
      icon: <Code />,
      onClick: () => editor.chain().focus().toggleCode().run(),
      isActive: () => editor.isActive('code'),
    },
    {
      id: 'blockquote',
      label: 'Quote',
      icon: <Quote />,
      onClick: () => editor.chain().focus().toggleBlockquote().run(),
      isActive: () => editor.isActive('blockquote'),
    },
    {
      id: 'bulletList',
      label: 'Bullet List',
      icon: <List />,
      onClick: () => editor.chain().focus().toggleBulletList().run(),
      isActive: () => editor.isActive('bulletList'),
    },
    {
      id: 'divider',
      label: 'Divider',
      icon: <Minus />,
      onClick: () => editor.chain().focus().setHorizontalRule().run(),
      isActive: () => false,
    },
  ];

  return (
    <div className="flex min-w-0 flex-1 items-center gap-0.5">
      <Button
        title="Show formatting"
        onClick={() => setShowTools((prev) => !prev)}
        variant="ghost"
        size="icon-sm"
        className="shrink-0"
      >
        {showTools ? <ChevronLeftIcon /> : <ChevronRightIcon />}
      </Button>

      <div className="scrollbar-hide relative flex min-w-0 items-center gap-0.5 overflow-x-auto">
        {showTools && (
          <>
            {/* Primary actions */}
            {primaryActions.map(renderActionButton)}
            {/* Link Dialog */}
            <AddLinkDialog
              editor={editor}
              open={linkPopoverOpen}
              setOpen={setLinkPopoverOpen}
              linkUrl={linkUrl}
              setLinkUrl={setLinkUrl}
            />
          </>
        )}
        <MarkdownHelp />
      </div>
    </div>
  );
};

const renderActionButton = (action: ToolbarAction) => {
  const active = action.isActive();
  return (
    <Tooltip key={action.id} delayDuration={300}>
      <TooltipTrigger asChild>
        <Button
          aria-label={action.label}
          variant={active ? 'secondary' : 'ghost'}
          size="icon-sm"
          className={cn('shrink-0', active && 'text-primary')}
          onClick={(e) => {
            e.preventDefault();
            action.onClick();
          }}
        >
          {action.icon}
        </Button>
      </TooltipTrigger>
      <TooltipContent side="top">{action.label}</TooltipContent>
    </Tooltip>
  );
};

export default MenuBar;
