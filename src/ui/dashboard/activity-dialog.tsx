'use client';

import { DialogWrapper } from '@/ui/common/dialog';
import { ActivityForm } from '@/ui/dashboard/activity-form/activity-form';
import { useNavigation } from '@/ui/hooks/use-navigation';
import type { Activity } from '@/lib/types';

export const ActivityDialog = ({ activities }: { activities: Activity[] }) => {
  const { router, pathname, searchParams } = useNavigation();

  const addActivity = searchParams.get('addActivity');
  const editActivityId = searchParams.get('editActivity');
  const redirect = () => router.push(pathname);

  const editable = activities.find(({ id }) => id === editActivityId);
  const showDialog = Boolean(addActivity || editable);
  const header = addActivity ? 'New activity' : 'Edit activity';

  return (
    <DialogWrapper
      show={showDialog}
      onOpenChange={redirect}
      header={header}
      content={
        <ActivityForm
          activityId={editActivityId}
          activities={activities}
          onSubmit={redirect}
        />
      }
    />
  );
};
