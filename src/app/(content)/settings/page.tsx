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
    email_verified: user.email_verified,
    createdDay: toDay(user.created_at, timeZone),
    updatedDay: toDay(user.updated_at, timeZone),
  };

  return (
    <>
      <PageTitle>Settings</PageTitle>
      <SettingsTabs account={account} />
    </>
  );
}
