import { useFormStatus } from 'react-dom';
import { Button } from '@/ui/common/button';

export function ResendButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      variant="outline"
      size="lg"
      className="w-full"
      loading={pending}
    >
      Send the link again
    </Button>
  );
}
