import { dbGetUserById } from '@/lib/db/users';
import { toDay } from '@/lib/utils/day';
import { SettingsTabs } from '@/ui/settings/tabs';
import { PageTitle } from '@/ui/layout/page-title';
import { getUserId } from '@/lib/actions/utils/get-user-id';
import { getUserTimeZone } from '@/app/(content)/next-api-helpers';

export default async function Settings() {
  const [userId, timeZone] = await Promise.all([
    getUserId(),
    getUserTimeZone(),
  ]);

  const user = await dbGetUserById(userId);
  if (!user) throw new Error('User not found.');

  // Days are rendered the same on the server and the client, unlike dates
  // formatted in the time zone of whichever of them renders
  const account = {
    name: user.name,
    email: user.email,
    hasPassword: user.password !== '',
    verifiedDay: user.email_verified
      ? toDay(user.email_verified, timeZone)
      : null,
    createdDay: toDay(user.created_at, timeZone),
  };
  const supportEmail = process.env.APP_SUPPORT_EMAIL || '';
  const support = {
    email: supportEmail,
    href: `mailto:${supportEmail}?subject=${encodeURIComponent(`${process.env.APP_SHORT_NAME}: Support Request`)}`,
  };

  return (
    <>
      <PageTitle>Settings</PageTitle>
      <SettingsTabs account={account} support={support} />
    </>
  );
}
