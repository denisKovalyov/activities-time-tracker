import Link from 'next/link';
import { User } from '@phosphor-icons/react/dist/ssr';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/ui/common/dropdown-menu';
import { Button } from '@/ui/common/button';
import { SignOutButton } from '@/ui/layout/sign-out-button';
import { PROTECTED_ROUTES } from '@/lib/routes';

export const UserMenu = () => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button
        variant="outline"
        size="icon"
        className="overflow-hidden rounded-full border-primary"
      >
        <User size="18" className="overflow-hidden rounded-full" />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuLabel>Account</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuItem asChild className="cursor-pointer">
        <Link href={PROTECTED_ROUTES.settings}>Settings</Link>
      </DropdownMenuItem>
      <DropdownMenuItem asChild className="cursor-pointer">
        <a
          href={`mailto:${process.env.APP_SUPPORT_EMAIL}?subject=${encodeURIComponent(`${process.env.APP_SHORT_NAME}: Support Request`)}`}
        >
          Support
        </a>
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem asChild className="cursor-pointer">
        <SignOutButton className="w-full text-left">Log Out</SignOutButton>
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
);
