'use server';

import { signOut as signOutFn } from '@/auth';
import {
  DEFAULT_ERROR_MESSAGE,
  NEXT_REDIRECT_ERROR,
} from '@/lib/actions/constants';
import { PUBLIC_ROUTES } from '@/lib/routes';

export async function signOut() {
  try {
    await signOutFn({ redirectTo: PUBLIC_ROUTES.home });
  } catch (error) {
    if ((error as Error).message === NEXT_REDIRECT_ERROR) {
      throw error;
    }
    console.error(error);
    return { message: DEFAULT_ERROR_MESSAGE };
  }
}
