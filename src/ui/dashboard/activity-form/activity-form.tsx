import {
  type TransitionStartFunction,
  useCallback,
  useId,
  useMemo,
} from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useForm, useWatch } from 'react-hook-form';

import type { Activity, ActivityFields } from '@/lib/types';
import { ActivitySchema } from '@/lib/validation';
import { Button } from '@/ui/common/button';
import { Form, FormFieldInput } from '@/ui/common/form';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/ui/common/form/form';
import { IconPicker } from '@/ui/dashboard/activity-form/icon-picker';
import {
  ColorPicker,
  getRandomColor,
} from '@/ui/dashboard/activity-form/color-picker';
import { ActivityPreview } from '@/ui/dashboard/activity-form/activity-preview';
import { createActivity, updateActivity } from '@/lib/actions/activities';
import { requestFailed } from '@/lib/actions/utils/result';
import { toast } from '@/ui/hooks/use-toast';
import { matchFieldErrors } from '@/lib/utils/ui';
import {
  isDuplicate,
  retrieveUpdatedValues,
} from '@/ui/dashboard/activity-form/utils';
import { cn } from '@/lib/utils/common';
import { PendingFieldset } from '@/ui/common/form/pending-fieldset';

const BUTTONS_CLASSES = cn(
  'mt-auto flex flex-col-reverse gap-2.5 pt-1',
  'xs:flex-row xs:justify-end',
);

const ACTIVITY_ADD_SUCCESS = 'Activity was successfully added!';
const ACTIVITY_EDIT_SUCCESS = 'Activity was successfully saved!';

export function ActivityForm({
  onSubmit,
  onCancel,
  activities,
  activityId,
  pending,
  startTransition,
}: {
  onSubmit: () => void;
  onCancel: () => void;
  activities: Activity[];
  activityId: string | null;
  pending: boolean;
  startTransition: TransitionStartFunction;
}) {
  const colourLabelId = useId();

  const editable = activityId
    ? activities.find(({ id }) => id === activityId)
    : null;

  const form = useForm<z.infer<typeof ActivitySchema>>({
    resolver: zodResolver(ActivitySchema),
    defaultValues: {
      name: editable?.name || '',
      color: editable?.color || getRandomColor(),
      icon: editable?.icon || '',
    },
  });

  const { control, setValue, trigger, setError } = form;

  const [name, color, icon] = useWatch({
    control,
    name: ['name', 'color', 'icon'],
  });

  const changedValues = useMemo(
    () =>
      editable ? retrieveUpdatedValues(editable, { name, color, icon }) : null,
    [editable, name, color, icon],
  );

  const handleColorChange = useCallback(
    (value: string) => {
      setValue('color', value);
      void trigger('color');
    },
    [setValue, trigger],
  );

  const handleIconChange = useCallback(
    (iconName: string) => {
      setValue('icon', iconName);
      void trigger('icon');
    },
    [setValue, trigger],
  );

  const handleSubmit = (values: z.infer<typeof ActivitySchema>) => {
    if (isDuplicate(values, activities)) {
      toast({
        title: 'Activity already exists!',
        variant: 'destructive',
      });
      return;
    }

    startTransition(async () => {
      const result = await (
        activityId && changedValues
          ? updateActivity(activityId, changedValues)
          : createActivity(values)
      ).catch(() => requestFailed());

      if (!result.ok) {
        if (result.fieldErrors) {
          matchFieldErrors<ActivityFields>(result.fieldErrors, setError);
        } else {
          toast({ title: result.message, variant: 'destructive' });
        }
        return;
      }

      onSubmit();

      toast({
        title: activityId ? ACTIVITY_EDIT_SUCCESS : ACTIVITY_ADD_SUCCESS,
        variant: 'success',
      });
    });
  };

  const disableSubmit = changedValues
    ? !Object.keys(changedValues).length
    : false;

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="flex flex-col"
      >
        <PendingFieldset
          pending={pending}
          className="flex flex-1 flex-col gap-[22px]"
        >
          <ActivityPreview
            activityId={activityId}
            name={name}
            icon={icon}
            color={color}
          />

          <FormFieldInput name="name" label="Name" autoComplete="off" />

          <FormField
            control={control}
            name="icon"
            render={() => (
              <FormItem>
                <FormLabel>Icon</FormLabel>
                <FormControl>
                  <IconPicker selected={icon} onSelect={handleIconChange} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="color"
            render={() => (
              <FormItem>
                <FormLabel id={colourLabelId}>Colour</FormLabel>
                <FormControl>
                  <ColorPicker
                    aria-labelledby={colourLabelId}
                    value={color}
                    onChange={handleColorChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className={BUTTONS_CLASSES}>
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit" loading={pending} disabled={disableSubmit}>
              {activityId ? 'Save changes' : 'Create activity'}
            </Button>
          </div>
        </PendingFieldset>
      </form>
    </Form>
  );
}
