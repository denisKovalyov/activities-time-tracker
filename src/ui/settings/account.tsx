import { useState } from 'react';
import { CheckCircle, Trash } from '@phosphor-icons/react';

import { Button } from '@/ui/common/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from '@/ui/common/card';
import { DeleteAccountDialog } from '@/ui/settings/delete-account-dialog';
import { NameForm } from '@/ui/settings/name-form';
import { type Day, formatReadableDate } from '@/lib/utils/day';
import type { User } from '@/lib/types';

export type AccountDetails = Pick<User, 'name' | 'email' | 'email_verified'> & {
  hasPassword: boolean;
  createdDay: Day;
  updatedDay: Day;
};

const SUB_TITLE = 'Make changes to your account';
const paramNameStyle = 'min-w-28 text-muted-foreground';

// Both formats are rendered and CSS shows one, so the server and the client
// render the same HTML
const ReadableDay = ({ day }: { day: Day }) => (
  <>
    <span className="sm:hidden">{formatReadableDate(day)}</span>
    <span className="hidden sm:inline">{formatReadableDate(day, 'long')}</span>
  </>
);

export const Account = ({ account }: { account?: AccountDetails }) => {
  const [showDeletionDialog, setShowDeletionDialog] = useState(false);

  const handleDialogOpenClose = () => setShowDeletionDialog((state) => !state);

  return (
    <>
      <Card>
        <CardHeader>
          <CardDescription>{SUB_TITLE}</CardDescription>
        </CardHeader>
        <CardContent className="text-sm sm:text-base">
          {account && (
            <div className="mb-6 max-w-sm">
              <NameForm name={account.name} />
            </div>
          )}

          <div className="mb-4 flex">
            <span className={`flex items-center ${paramNameStyle}`}>
              <span>Email</span>
              {account?.email_verified ? (
                <CheckCircle
                  className="ml-1 h-4 w-4 text-success"
                  weight="bold"
                />
              ) : null}
            </span>
            <span className="truncate px-4">{account?.email}</span>
          </div>

          <div className="mb-4 flex">
            <span className={paramNameStyle}>Created At</span>
            <span className="truncate px-4">
              {account && <ReadableDay day={account.createdDay} />}
            </span>
          </div>

          <div className="flex">
            <span className={paramNameStyle}>Updated At</span>
            <span className="truncate px-4">
              {account && <ReadableDay day={account.updatedDay} />}
            </span>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            size="sm"
            variant="destructive"
            onClick={handleDialogOpenClose}
          >
            <span className="mr-1.5">Delete Account</span>
            <Trash size="14" />
          </Button>
        </CardFooter>
      </Card>

      <DeleteAccountDialog
        show={showDeletionDialog}
        onOpenChange={handleDialogOpenClose}
      />
    </>
  );
};
