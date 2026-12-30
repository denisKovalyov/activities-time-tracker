'use client';

import { ReactNode } from 'react';
import { Trash } from '@phosphor-icons/react';

import { Button } from '@/ui/common/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/ui/common/dialog';
import { cn } from '@/lib/utils/common';

const ICON_TILE_CLASSES = cn(
  'flex h-12 w-12 items-center justify-center rounded-[14px] bg-destructive/15',
  'text-destructive',
);

export const ConfirmDialog = ({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  onConfirm,
  pending = false,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description: ReactNode;
  confirmLabel: string;
  onConfirm: () => void;
  pending?: boolean;
}) => (
  <Dialog
    open={open}
    onOpenChange={(value) => {
      if (!pending) onOpenChange(value);
    }}
  >
    <DialogContent
      role="alertdialog"
      fullScreenMobile={false}
      showClose={false}
      className="gap-[18px] sm:max-w-[420px]"
    >
      <span className={ICON_TILE_CLASSES}>
        <Trash size={26} />
      </span>
      <DialogHeader className="gap-2 pr-0">
        <DialogTitle className="break-words">{title}</DialogTitle>
        <DialogDescription className="text-base leading-relaxed">
          {description} This can’t be undone.
        </DialogDescription>
      </DialogHeader>
      <DialogFooter className="pt-1">
        <DialogClose asChild>
          <Button variant="outline" disabled={pending}>
            Cancel
          </Button>
        </DialogClose>
        <Button variant="destructive" loading={pending} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);
