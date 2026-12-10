import {
  ArrowsDownUp,
  DotsThreeVertical,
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
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button
        variant="ghost"
        size="icon"
        className={className}
        aria-label={`More actions for ${name}`}
      >
        <DotsThreeVertical weight="bold" size={20} />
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
