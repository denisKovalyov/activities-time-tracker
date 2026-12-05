import 'server-only';
import { revalidatePath } from 'next/cache';

// The same user data is shown on several pages (dashboard, statistics), so
// every change revalidates all of them.
export const revalidateUserData = () => revalidatePath('/', 'layout');
