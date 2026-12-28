'use client';

import * as React from 'react';

type Theme = 'light' | 'dark' | 'system';
type ResolvedTheme = 'light' | 'dark';

interface ThemeContextValue {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
}

const STORAGE_KEY = 'theme';
const MEDIA_QUERY = '(prefers-color-scheme: dark)';
const ThemeContext = React.createContext<ThemeContextValue | undefined>(
  undefined,
);

const themeListeners = new Set<() => void>();

function isValidTheme(value: string | null): value is Theme {
  return value === 'light' || value === 'dark' || value === 'system';
}

function getSystemTheme(): ResolvedTheme {
  return window.matchMedia(MEDIA_QUERY).matches ? 'dark' : 'light';
}

function getStoredTheme(defaultTheme: Theme): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return isValidTheme(stored) ? stored : defaultTheme;
  } catch {
    return defaultTheme;
  }
}

function applyThemeToDom(
  resolved: ResolvedTheme,
  attribute: 'class' | 'data-theme',
  disableTransitionOnChange: boolean,
) {
  const root = document.documentElement;
  let styleEl: HTMLStyleElement | null = null;

  if (disableTransitionOnChange) {
    styleEl = document.createElement('style');
    styleEl.appendChild(
      document.createTextNode(
        '*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}',
      ),
    );
    document.head.appendChild(styleEl);
  }

  if (attribute === 'class') {
    root.classList.remove('light', 'dark');
    root.classList.add(resolved);
  } else {
    root.setAttribute(attribute, resolved);
  }
  root.style.colorScheme = resolved;

  if (styleEl) {
    window.getComputedStyle(document.body);
    setTimeout(() => {
      styleEl?.remove();
    }, 1);
  }
}

function subscribeTheme(callback: () => void) {
  themeListeners.add(callback);
  const mql = window.matchMedia(MEDIA_QUERY);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) callback();
  };
  mql.addEventListener('change', callback);
  window.addEventListener('storage', onStorage);
  return () => {
    themeListeners.delete(callback);
    mql.removeEventListener('change', callback);
    window.removeEventListener('storage', onStorage);
  };
}

function emitThemeChange() {
  themeListeners.forEach((listener) => listener());
}

export interface ThemeProviderProps {
  children: React.ReactNode;
  attribute?: 'class' | 'data-theme';
  defaultTheme?: Theme;
  enableSystem?: boolean;
  disableTransitionOnChange?: boolean;
}

export function ThemeProvider({
  children,
  attribute = 'class',
  defaultTheme = 'system',
  enableSystem = true,
  disableTransitionOnChange = false,
}: ThemeProviderProps) {
  const theme = React.useSyncExternalStore<Theme>(
    subscribeTheme,
    () => getStoredTheme(defaultTheme),
    () => defaultTheme,
  );

  const systemTheme = React.useSyncExternalStore<ResolvedTheme>(
    subscribeTheme,
    getSystemTheme,
    () => 'light',
  );

  const resolvedTheme: ResolvedTheme =
    theme === 'system' && enableSystem
      ? systemTheme
      : theme === 'dark'
        ? 'dark'
        : 'light';

  React.useEffect(() => {
    applyThemeToDom(resolvedTheme, attribute, disableTransitionOnChange);
  }, [resolvedTheme, attribute, disableTransitionOnChange]);

  const setTheme = React.useCallback((nextTheme: Theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage errors (e.g. private mode quota)
    }
    emitThemeChange();
  }, []);

  const value = React.useMemo(
    () => ({ theme, resolvedTheme, setTheme }),
    [theme, resolvedTheme, setTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = React.useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
