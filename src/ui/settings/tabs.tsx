'use client';

import { useSearchParams } from 'next/navigation';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/ui/common/tabs';
import { Account, type AccountDetails } from '@/ui/settings/account';
import type { Support } from '@/ui/settings/help-card';
import { PasswordForm } from '@/ui/settings/password-form';

const TABS = [
  {
    key: 'account',
    name: 'Account',
    render: (account: AccountDetails, support: Support) => (
      <Account account={account} support={support} />
    ),
  },
  {
    key: 'password',
    name: 'Password',
    render: (account: AccountDetails) => (
      <PasswordForm email={account.email} hasPassword={account.hasPassword} />
    ),
  },
];

export function SettingsTabs({
  account,
  support,
}: {
  account: AccountDetails;
  support: Support;
}) {
  const activeTab = useSearchParams().get('tab') || TABS[0].key;

  // Switching tabs needs nothing from the server
  const handleTabChange = (tabId: string) =>
    window.history.replaceState(null, '', `?tab=${tabId}`);

  return (
    <Tabs
      value={activeTab}
      onValueChange={handleTabChange}
      className="max-w-[860px]"
    >
      <TabsList>
        {TABS.map(({ key, name }) => (
          <TabsTrigger key={key} value={key}>
            {name}
          </TabsTrigger>
        ))}
      </TabsList>
      {TABS.map(({ key, render }) => (
        <TabsContent key={key} value={key}>
          {render(account, support)}
        </TabsContent>
      ))}
    </Tabs>
  );
}
