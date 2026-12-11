import { EmailLayout } from '@/ui/email-templates/email-layout';
import { PUBLIC_ROUTES } from '@/lib/routes';
import { PASSWORD_RESET_TTL } from '@/lib/constants';

export const ResetPasswordTemplate = ({
  email,
  token,
  origin,
}: {
  email: string;
  token: string;
  origin: string;
}) => (
  <EmailLayout
    origin={origin}
    preview="Choose a new password for your account."
    title="Reset your password"
    action={{
      label: 'Choose a new password',
      href: `${origin}${PUBLIC_ROUTES.resetPassword}?email=${encodeURIComponent(email)}&token=${token}`,
    }}
    note={`The link works for ${PASSWORD_RESET_TTL}. If you didn't ask for this, ignore this email: your password stays the same.`}
  >
    Someone asked to reset the password for {email}. If it was you, choose a new
    one with the button below.
  </EmailLayout>
);
