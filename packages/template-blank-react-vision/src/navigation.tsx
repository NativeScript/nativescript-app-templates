import { reconciler } from '@nativescript-community/react';
import type { Frame, NavigatedData, Page } from '@nativescript/core';
import { document } from 'dominative';
import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

export interface Navigation {
  /** Pushes `screen` onto the stack in a new Page. */
  navigate(screen: ReactNode): void;
  /** Pops the current screen. */
  goBack(): void;
}

const NavigationContext = createContext<Navigation | null>(null);

export function useNavigation(): Navigation {
  const navigation = useContext(NavigationContext);
  if (!navigation) {
    throw new Error('useNavigation() must be called inside a <StackNavigator>.');
  }
  return navigation;
}

type StackEntry = { key: string; page: Page; screen: ReactNode };

/**
 * A native Frame whose pages are rendered by React. Each pushed screen renders
 * into its own Page through a portal, so it keeps this tree's context.
 */
export function StackNavigator({ initialScreen }: { initialScreen: ReactNode }) {
  const frame = useRef<Frame>(null);
  const shown = useRef(new Set<Page>());
  const [stack, setStack] = useState<StackEntry[]>([]);

  const navigation = useMemo<Navigation>(() => {
    let nextKey = 0;
    return {
      navigate(screen) {
        const page = document.createElement('page') as unknown as Page;
        page.on('navigatedFrom', (args: NavigatedData) => {
          if (!args.isBackNavigation) return;
          shown.current.delete(page);
          setStack((entries) => entries.filter((entry) => entry.page !== page));
        });
        setStack((entries) => [...entries, { key: String(nextKey++), page, screen }]);
      },
      goBack() {
        frame.current?.goBack();
      },
    };
  }, []);

  // Navigate only once the portal has committed, so a pushed page is never shown empty.
  useEffect(() => {
    for (const { page } of stack) {
      if (shown.current.has(page)) continue;
      shown.current.add(page);
      frame.current?.navigate({ create: () => page });
    }
  }, [stack]);

  return (
    <NavigationContext.Provider value={navigation}>
      <frame ref={frame}>
        <page>{initialScreen}</page>
      </frame>
      {stack.map(({ key, page, screen }) => reconciler.createPortal(screen, page, null, key))}
    </NavigationContext.Provider>
  );
}
