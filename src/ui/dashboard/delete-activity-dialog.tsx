'use client';

import { useTransition } from 'react';

import { ConfirmDialog } from '@/ui/common/confirm-dialog';
import { deleteActivity } from '@/lib/actions/activities';
import { useNavigation } from '@/ui/hooks/use-navigation';
import { toast } from '@/ui/hooks/use-toast';
import type { Activity } from '@/lib/types';

export const DeleteActivityDialog = ({
  activities,
}: {
  activities: Activity[];
}) => {
  // Pending until the dialog is closed
  const [isPending, startTransition] = useTransition();
  const { searchParams, clearQueryParams } = useNavigation();

  const activityId = searchParams.get('deleteActivity');
  const activity = activities.find(({ id }) => id === activityId);
  const isOpen = Boolean(activityId);

  const handleConfirm = () =>
    startTransition(async () => {
      const result = await deleteActivity(activityId!);

      toast({
        title: result.ok
          ? 'Activity was successfully deleted!'
          : result.message,
        variant: result.ok ? 'success' : 'destructive',
      });

      clearQueryParams(); // Closes the dialog
    });

  if (!activity) return;

  return (
    <ConfirmDialog
      open={isOpen}
      onOpenChange={clearQueryParams}
      title={`Delete “${activity.name}”?`}
      description="All time tracked for it is deleted too."
      confirmLabel="Delete activity"
      onConfirm={handleConfirm}
      pending={isPending}
    />
  );
};
