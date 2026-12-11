import 'server-only';

import { getAppUrl } from '@/lib/actions/auth/utils/get-app-url';
import { emailApiProvider } from '@/lib/email-api';
import { EmailVerificationTemplate } from '@/ui/email-templates/email-verification';
import { ResetPasswordTemplate } from '@/ui/email-templates/reset-password';

// Not server actions (public endpoints), to prevent sending emails to
// arbitrary addresses

export const sendVerificationEmail = async (email: string, token: string) =>
  emailApiProvider.sendEmail({
    email,
    subject: 'Confirm your email',
    body: EmailVerificationTemplate({ email, token, origin: getAppUrl() }),
  });

export const sendResetPasswordEmail = async (email: string, token: string) =>
  emailApiProvider.sendEmail({
    email,
    subject: 'Reset your password',
    body: ResetPasswordTemplate({ email, token, origin: getAppUrl() }),
  });
