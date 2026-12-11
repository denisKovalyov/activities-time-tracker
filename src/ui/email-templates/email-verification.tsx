import { EmailLayout } from '@/ui/email-templates/email-layout';
import { PUBLIC_ROUTES } from '@/lib/routes';
import { EMAIL_VERIFICATION_TTL } from '@/lib/constants';

export const EmailVerificationTemplate = ({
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
    preview="Confirm your email to finish setting up your account."
    title="Confirm your email"
    action={{
      label: 'Confirm email',
      href: `${origin}${PUBLIC_ROUTES.verifyEmail}?email=${encodeURIComponent(email)}&token=${token}`,
    }}
    note={`The link works for ${EMAIL_VERIFICATION_TTL}. If you didn't create an account, you can ignore this email.`}
  >
    Welcome to {process.env.APP_SHORT_NAME}!
    <br />
    Confirm this address to finish setting up your account and start tracking
    your time.
  </EmailLayout>
);
