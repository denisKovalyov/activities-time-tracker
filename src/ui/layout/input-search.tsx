'use client';

import { ChangeEvent, useState } from 'react';
import { MagnifyingGlass, X } from '@phosphor-icons/react';

import { Input } from '@/ui/common/form/input';
import { useNavigation } from '@/ui/hooks/use-navigation';
import { PROTECTED_ROUTES } from '@/lib/routes';

// The search filters activities on the client side only
export const InputSearch = () => {
  const { router, searchParams, pathname } = useNavigation();
  const search = searchParams.get('search') ?? '';

  const [value, setValue] = useState(search);
  const [prevSearch, setPrevSearch] = useState(search);

  // Shows the search from the URL, e.g. after navigation
  if (search !== prevSearch) {
    setPrevSearch(search);
    setValue(search);
  }

  const updateSearch = (value: string) => {
    setValue(value);
    const isDashboard = pathname === PROTECTED_ROUTES.dashboard;
    const opensDashboard = Boolean(value) && !isDashboard;

    // Keep other params of the current page
    const params = new URLSearchParams(opensDashboard ? '' : searchParams);
    if (value) params.set('search', value);
    else params.delete('search');
    params.delete('reorder'); // Search exits the reorder mode
    const query = params.size ? `?${params}` : '';
    const url = `${opensDashboard ? PROTECTED_ROUTES.dashboard : pathname}${query}`;

    if (isDashboard) window.history.replaceState(null, '', url);
    // Also when cleared: it cancels the navigation started by the search
    else router.push(url);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) =>
    updateSearch(e.target.value);
  const handleReset = () => updateSearch('');

  return (
    <div className="relative ml-auto flex-1 md:grow-0">
      <MagnifyingGlass className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
      <Input
        type="search"
        placeholder="Search..."
        className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
        value={value}
        onChange={handleChange}
      />
      {value && (
        <button
          type="button"
          onClick={handleReset}
          className="absolute right-3.5 top-3 h-3.5 w-3.5 cursor-pointer bg-background"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
};
