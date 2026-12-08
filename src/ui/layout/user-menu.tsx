import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/ui/common/dropdown-menu';
import { Avatar } from '@/ui/layout/avatar';
import { SignOutButton } from '@/ui/layout/sign-out-button';

export const UserMenu = ({ name, email }: { name: string; email: string }) => (
  <DropdownMenu>
    <DropdownMenuTrigger
      aria-label="Account menu"
      className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Avatar name={name} email={email} />
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" className="max-w-64">
      <DropdownMenuLabel className="flex flex-col font-normal">
        <span className="truncate font-bold">{name}</span>
        <span className="truncate text-[13px] text-muted-foreground">
          {email}
        </span>
      </DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuItem asChild className="cursor-pointer">
        <a
          href={`mailto:${process.env.APP_SUPPORT_EMAIL}?subject=${encodeURIComponent(`${process.env.APP_SHORT_NAME}: Support Request`)}`}
        >
          Support
        </a>
      </DropdownMenuItem>
      <DropdownMenuItem asChild className="cursor-pointer">
        <SignOutButton className="w-full text-left">Sign out</SignOutButton>
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
);
