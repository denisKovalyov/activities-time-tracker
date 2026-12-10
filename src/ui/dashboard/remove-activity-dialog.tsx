'use client';

import { useTransition } from 'react';

import { ConfirmDialog } from '@/ui/common/confirm-dialog';
import { deleteActivity } from '@/lib/actions/activities';
import { useNavigation } from '@/ui/hooks/use-navigation';
import { useUrlDialog } from '@/ui/hooks/use-url-dialog';
import { toast } from '@/ui/hooks/use-toast';
import type { Activity } from '@/lib/types';

export const RemoveActivityDialog = ({
  activities,
}: {
  activities: Activity[];
}) => {
  // Pending until the dialog is closed
  const [isPending, startTransition] = useTransition();
  const { searchParams } = useNavigation();

  const activityId = searchParams.get('removeActivity');
  const activity = activities.find(({ id }) => id === activityId);
  const { isOpen, close } = useUrlDialog(activityId);

  const handleConfirm = () =>
    startTransition(async () => {
      const result = await deleteActivity(activityId!);

      toast({
        title: result.ok
          ? 'Activity was successfully deleted!'
          : result.message,
        variant: result.ok ? 'success' : 'destructive',
      });

      close();
    });

  if (!activity) return;

  return (
    <ConfirmDialog
      open={isOpen}
      onOpenChange={close}
      title={`Delete “${activity.name}”?`}
      description="All time tracked for it is deleted too."
      confirmLabel="Delete activity"
      onConfirm={handleConfirm}
      pending={isPending}
    />
  );
};
