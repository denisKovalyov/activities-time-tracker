import { useTransition } from 'react';
import { googleAuthenticate } from '@/lib/actions/auth/sign-in';
import { toast } from '@/ui/hooks/use-toast';
import { GoogleLogo } from '@/ui/common/google-logo';
import { Button } from '@/ui/common/button';

const signInWithGoogle = async () => {
  const error = await googleAuthenticate();
  if (error) toast({ title: error, variant: 'destructive' });
};

// Pending until the browser leaves for Google
export const useGoogleSignIn = () => {
  const [isPending, startTransition] = useTransition();

  return [isPending, () => startTransition(signInWithGoogle)] as const;
};

export function GoogleSignInButton({
  loading,
  onClick,
}: {
  loading: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      className="w-full"
      loading={loading}
      onClick={onClick}
    >
      <GoogleLogo size="18" />
      <span>Continue with Google</span>
    </Button>
  );
}
