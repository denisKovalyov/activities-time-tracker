import { SignOut } from '@phosphor-icons/react/dist/ssr';

import { buttonVariants } from '@/ui/common/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/ui/common/tooltip';
import { SignOutButton } from '@/ui/layout/sign-out-button';
import { cn } from '@/lib/utils/common';

const BLOCK_CLASSES =
  'flex items-center gap-2 rounded-[14px] border py-2.5 pl-3.5 pr-2';
const USER_CLASSES = cn(
  'flex min-w-0 flex-1 flex-col rounded-md',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
);

export const SignOutIconButton = ({
  variant = 'ghost',
}: {
  variant?: 'ghost' | 'outline';
}) => (
  <SignOutButton
    aria-label="Sign out"
    title="Sign out"
    className={buttonVariants({ variant, size: 'icon' })}
  >
    <SignOut size={18} />
  </SignOutButton>
);

// A long email doesn't fit the sidebar, so the tooltip shows it in full
export const UserBlock = ({ name, email }: { name: string; email: string }) => (
  <div className={BLOCK_CLASSES}>
    <TooltipProvider delayDuration={300}>
      <Tooltip>
        <TooltipTrigger asChild>
          <span tabIndex={0} className={USER_CLASSES}>
            <span className="truncate text-[15px] font-bold">{name}</span>
            <span className="truncate text-[13px] text-muted-foreground">
              {email}
            </span>
          </span>
        </TooltipTrigger>
        <TooltipContent side="top" align="start" className="max-w-72 break-all">
          {email}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
    <SignOutIconButton />
  </div>
);
