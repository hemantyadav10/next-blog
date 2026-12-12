'use client';

import { cn } from '@/lib/utils';
import { useEffect, useRef, useState } from 'react';

interface ExpandableContentProps {
  html: string;
  lines?: number;
  className?: string;
}

export default function ExpandableContent({
  html,
  lines = 4,
  className,
}: ExpandableContentProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [truncated, setTruncated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || expanded) return;

    // When clamped, scrollHeight > clientHeight means text is cut off
    const measure = () => setTruncated(el.scrollHeight > el.clientHeight + 1);

    measure();
    const observer = new ResizeObserver(measure); // resize, hidden -> visible
    observer.observe(el);
    return () => observer.disconnect();
  }, [html, lines, expanded]);

  return (
    <div>
      <div
        ref={ref}
        className={cn(!expanded && 'comment-clamped', className)}
        style={
          expanded
            ? undefined
            : {
                display: '-webkit-box',
                WebkitBoxOrient: 'vertical',
                WebkitLineClamp: lines,
                overflow: 'hidden',
              }
        }
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {(truncated || expanded) && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => {
            if (expanded) ref.current?.scrollIntoView({ block: 'nearest' });
            setExpanded((v) => !v);
          }}
          className="text-muted-foreground hover:text-foreground px-2 pt-1 text-sm font-medium hover:underline"
        >
          {expanded ? 'Show less' : 'Read more'}
        </button>
      )}
    </div>
  );
}
