'use client';

import { useSearchParams } from 'next/navigation';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/ui/common/tabs';
import { Account, type AccountDetails } from '@/ui/settings/account';

const TABS = [
  {
    key: 'account',
    name: 'Account',
    render: (account?: AccountDetails) => <Account account={account} />,
  },
  {
    key: 'password',
    name: 'Password',
    render: () => (
      <div className="p-4">
        Section is under construction. Please contact support for more details
        if needed.
      </div>
    ),
  },
];

export function SettingsTabs({ account }: { account?: AccountDetails }) {
  const activeTab = useSearchParams().get('tab') ?? TABS[0].key;

  // Switching tabs needs nothing from the server
  const handleTabChange = (tabId: string) =>
    window.history.replaceState(null, '', `?tab=${tabId}`);

  return (
    <div>
      <Tabs value={activeTab} onValueChange={handleTabChange}>
        <TabsList>
          {TABS.map(({ key, name }) => (
            <TabsTrigger key={key} value={key} className="font-semibold">
              {name}
            </TabsTrigger>
          ))}
        </TabsList>
        {TABS.map(({ key, render }) => (
          <TabsContent key={key} value={key}>
            {render(account)}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
