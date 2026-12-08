export const PROTECTED_ROUTES = {
  dashboard: '/dashboard',
  statistics: '/statistics',
  settings: '/settings',
} as const;

export const PUBLIC_ROUTES = {
  home: '/',
  signIn: '/sign-in',
  signUp: '/sign-up',
  resetPassword: '/reset-password',
  resetPasswordRequest: '/reset-password/request',
  resetPasswordSent: '/reset-password/sent',
  verifyEmail: '/email/verify',
  verifyEmailSend: '/email/verify/send',
  privacyPolicy: '/privacy-policy',
} as const;
