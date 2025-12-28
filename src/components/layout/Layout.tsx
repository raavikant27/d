import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { useThemeStore } from '@/stores/useThemeStore';

export function Layout() {
  const { theme } = useThemeStore();

  useEffect(() => {
    // Apply theme class to HTML element
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
  }, [theme]);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors">
      <Header />
      <main className="flex-1 bg-white dark:bg-slate-900">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

