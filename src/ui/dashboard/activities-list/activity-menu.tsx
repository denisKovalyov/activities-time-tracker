import {
  ArrowsDownUp,
  CaretDown,
  PencilSimple,
  Trash,
} from '@phosphor-icons/react';

import { Button } from '@/ui/common/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/ui/common/dropdown-menu';
import { cn } from '@/lib/utils/common';

const TRIGGER_CLASSES = cn(
  '[&>svg]:transition-transform [&>svg]:duration-200',
  'data-[state=open]:text-foreground [&[data-state=open]>svg]:rotate-180',
);

export const ActivityMenu = ({
  name,
  className,
  onEdit,
  onReorder,
  onDelete,
}: {
  name: string;
  className?: string;
  onEdit: () => void;
  onReorder: () => void;
  onDelete: () => void;
}) => (
  // A modal menu swallows the first click outside it, so a click on another
  // card's menu would only close this one
  <DropdownMenu modal={false}>
    <DropdownMenuTrigger asChild>
      <Button
        variant="ghost"
        size="icon"
        className={cn(TRIGGER_CLASSES, className)}
        aria-label={`More actions for ${name}`}
      >
        <CaretDown weight="bold" size={18} />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuItem className="cursor-pointer" onClick={onEdit}>
        <PencilSimple size={16} />
        Edit
      </DropdownMenuItem>
      <DropdownMenuItem className="cursor-pointer" onClick={onReorder}>
        <ArrowsDownUp size={16} />
        Reorder
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem
        className="cursor-pointer text-destructive focus:text-destructive"
        onClick={onDelete}
      >
        <Trash size={16} />
        Delete
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
);
