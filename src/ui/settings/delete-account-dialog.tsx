import { useTransition } from 'react';

import { ConfirmDialog } from '@/ui/common/confirm-dialog';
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
    <ConfirmDialog
      open={show}
      onOpenChange={onOpenChange}
      title="Delete your account?"
      description="Your activities and all tracked time are deleted with it."
      confirmLabel="Delete account"
      onConfirm={handleConfirm}
      pending={isPending}
    />
  );
};
