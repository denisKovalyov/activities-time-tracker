import { useFormStatus } from 'react-dom';
import { GoogleLogo } from '@/ui/common/google-logo';
import { Button } from '@/ui/common/button';

export function GoogleSignInButton() {
  const { pending } = useFormStatus();

  return (
    <Button variant="outline" size="lg" className="w-full" loading={pending}>
      <GoogleLogo size="18" />
      <span>Continue with Google</span>
    </Button>
  );
}
