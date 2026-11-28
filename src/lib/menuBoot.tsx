import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { getFullMenu } from '@/services/menuService';
import type { CategoryWithItems } from '@/types/menu';

interface MenuBootValue {
  menu: CategoryWithItems[];
  ready: boolean;
  error: boolean;
  retry: () => void;
}

const MenuBootContext = createContext<MenuBootValue | undefined>(undefined);

export function MenuBootProvider({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState<CategoryWithItems[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setReady(false);
    setError(false);
    getFullMenu()
      .then((data) => {
        if (!active) return;
        setMenu(data);
        setReady(true);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return (
    <MenuBootContext.Provider value={{ menu, ready, error, retry }}>
      {children}
    </MenuBootContext.Provider>
  );
}

export function useMenuBoot() {
  const ctx = useContext(MenuBootContext);
  if (!ctx) throw new Error('useMenuBoot must be used within MenuBootProvider');
  return ctx;
}
