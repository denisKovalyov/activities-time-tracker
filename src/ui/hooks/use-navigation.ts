import { usePathname, useSearchParams } from 'next/navigation';

export const useNavigation = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // The current query with the given parameters set
  const stringifyQueryParams = (parameters: { [name: string]: string }) => {
    const params = new URLSearchParams(searchParams);
    Object.entries(parameters).forEach(([name, value]) =>
      params.set(name, value),
    );
    return params.toString();
  };

  // The native history API updates useSearchParams without a request to the
  // server (used for dialogs and the reorder mode)
  const setQueryParams = (parameters: { [name: string]: string }) =>
    window.history.pushState(
      null,
      '',
      `${pathname}?${stringifyQueryParams(parameters)}`,
    );
  const clearQueryParams = () => window.history.pushState(null, '', pathname);

  return { pathname, searchParams, setQueryParams, clearQueryParams };
};
