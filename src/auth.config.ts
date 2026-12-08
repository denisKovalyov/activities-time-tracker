import type { NextAuthConfig } from 'next-auth';
import { NextResponse } from 'next/server';
import { AdapterUser } from '@auth/core/adapters';

import { PROTECTED_ROUTES, PUBLIC_ROUTES } from '@/lib/routes';

export const authConfig = {
  pages: {
    signIn: PUBLIC_ROUTES.signIn,
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnProtectedPage = Object.values(PROTECTED_ROUTES).some((path) =>
        nextUrl.pathname.startsWith(path),
      );
      if (isOnProtectedPage) {
        if (isLoggedIn) return true;
        return false; // Redirect unauthenticated users to login page
      } else if (isLoggedIn) {
        if (
          nextUrl.pathname === PUBLIC_ROUTES.home ||
          nextUrl.pathname === PUBLIC_ROUTES.signIn ||
          nextUrl.pathname === PUBLIC_ROUTES.signUp
        ) {
          return NextResponse.redirect(
            new URL(PROTECTED_ROUTES.dashboard, nextUrl),
          );
        }
      }
      return true;
    },
    async session({ session, token }) {
      session.user = token.user as AdapterUser;
      return session;
    },
    async jwt({ token, user, account }) {
      // The user is set only on sign-in. Session updates are not handled on
      // purpose: their payload comes from the client, so it can't be trusted.
      if (user) {
        token.user = {
          ...user,
          id: account?.providerAccountId || user.id,
        };
      }
      return token;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
