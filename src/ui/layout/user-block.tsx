import { SignOut } from '@phosphor-icons/react/dist/ssr';

import { buttonVariants } from '@/ui/common/button';
import { Avatar } from '@/ui/layout/avatar';
import { SignOutButton } from '@/ui/layout/sign-out-button';

export const SignOutIconButton = () => (
  <SignOutButton
    aria-label="Sign out"
    title="Sign out"
    className={buttonVariants({ variant: 'ghost', size: 'icon' })}
  >
    <SignOut size={18} />
  </SignOutButton>
);

export const UserBlock = ({ name, email }: { name: string; email: string }) => (
  <div className="flex items-center gap-2.5 rounded-[14px] border p-3">
    <Avatar name={name} email={email} />
    <span className="flex min-w-0 flex-1 flex-col">
      <span className="truncate text-[15px] font-bold">{name}</span>
      <span className="truncate text-[13px] text-muted-foreground">
        {email}
      </span>
    </span>
    <SignOutIconButton />
  </div>
);
