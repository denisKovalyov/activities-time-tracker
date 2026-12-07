import { auth } from '@/auth';
import { dbGetUser } from '@/lib/db/users';
import { toDay } from '@/lib/utils/day';
import { SettingsTabs } from '@/ui/settings/tabs';
import { getUserTimeZone } from '@/app/(content)/next-api-helpers';

export default async function Settings() {
  const [session, timeZone] = await Promise.all([auth(), getUserTimeZone()]);

  const email = session?.user?.email;
  const user = email ? await dbGetUser(email) : undefined;

  // Days are rendered the same on the server and the client, unlike dates
  // formatted in the time zone of whichever of them renders
  const account = user && {
    name: user.name,
    email: user.email,
    hasPassword: user.password !== '',
    email_verified: user.email_verified,
    createdDay: toDay(user.created_at, timeZone),
    updatedDay: toDay(user.updated_at, timeZone),
  };

  return <SettingsTabs account={account} />;
}
