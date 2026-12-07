import { useTransition } from 'react';
import { User } from '@phosphor-icons/react';

import { DialogWrapper } from '@/ui/common/dialog';
import { Button } from '@/ui/common/button';
import { deleteUserData } from '@/lib/actions/auth/delete-user-data';
import { signOut } from '@/lib/actions/auth/sign-out';
import { requestFailed } from '@/lib/actions/utils/result';
import { toast } from '@/ui/hooks/use-toast';

export const DeleteAccountDialog = ({
  show,
  onOpenChange,
}: {
  show: boolean;
  onOpenChange: () => void;
}) => {
  // Pending until the user is signed out
  const [isPending, startTransition] = useTransition();

  const handleConfirm = () =>
    startTransition(async () => {
      const result = await deleteUserData().catch(() => requestFailed());

      toast({
        title: result.ok ? 'Account was successfully deleted!' : result.message,
        variant: result.ok ? 'success' : 'destructive',
      });

      if (result.ok) {
        const result = await signOut();

        if (result?.message) {
          toast({
            title: result.message,
            variant: 'destructive',
          });
        }
      }
    });

  return (
    <DialogWrapper
      show={show}
      onOpenChange={onOpenChange}
      header={
        <span className="prose-xl flex items-center justify-center text-primary">
          Delete Account
          <User size={18} weight="bold" className="ml-2" />
        </span>
      }
      fullScreenMobile={false}
      content={
        <div className="text-center">
          Are you sure you want to delete your account and all its data?
        </div>
      }
      footer={
        <div className="flex w-full justify-end">
          <Button variant="outline" onClick={onOpenChange}>
            Cancel
          </Button>
          <Button className="ml-2" loading={isPending} onClick={handleConfirm}>
            Ok
          </Button>
        </div>
      }
    />
  );
};
