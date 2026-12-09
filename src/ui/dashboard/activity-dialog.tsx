'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/ui/common/dialog';
import { ActivityForm } from '@/ui/dashboard/activity-form/activity-form';
import { useNavigation } from '@/ui/hooks/use-navigation';
import type { Activity } from '@/lib/types';

export const ActivityDialog = ({ activities }: { activities: Activity[] }) => {
  const { router, pathname, searchParams } = useNavigation();

  const addActivity = searchParams.get('addActivity');
  const editActivityId = searchParams.get('editActivity');
  const close = () => router.push(pathname);

  const editable = activities.find(({ id }) => id === editActivityId);
  const open = Boolean(addActivity || editable);

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="grid-rows-[auto_1fr] sm:max-w-[540px]">
        <DialogHeader>
          <DialogTitle>
            {addActivity ? 'New activity' : 'Edit activity'}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Name, icon and colour of the activity
          </DialogDescription>
        </DialogHeader>
        <ActivityForm
          activityId={editable ? editable.id : null}
          activities={activities}
          onSubmit={close}
          onCancel={close}
        />
      </DialogContent>
    </Dialog>
  );
};
