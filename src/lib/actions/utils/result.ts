import {
  DEFAULT_ERROR_MESSAGE,
  INVALID_DATA_MESSAGE,
} from '@/lib/actions/constants';

// What every server action returns. `message` is shown in a toast,
// `fieldErrors` are validation errors for the fields of a form.
export type ActionResult<T = void> =
  | { ok: true; data: T }
  | {
      ok: false;
      message: string;
      fieldErrors?: Record<string, string[] | undefined>;
    };

export const success = <T>(data: T): ActionResult<T> => ({ ok: true, data });

export const failure = (
  error: unknown,
  fieldErrors?: Record<string, string[] | undefined>,
): ActionResult<never> => ({
  ok: false,
  message: error instanceof Error ? error.message : DEFAULT_ERROR_MESSAGE,
  fieldErrors,
});

export const invalidData = (
  fieldErrors?: Record<string, string[] | undefined>,
): ActionResult<never> => failure(new Error(INVALID_DATA_MESSAGE), fieldErrors);

// For the client: an action call that failed before returning a result, e.g.
// when the network is down
export const requestFailed = (
  message = DEFAULT_ERROR_MESSAGE,
): ActionResult<never> => ({ ok: false, message });
