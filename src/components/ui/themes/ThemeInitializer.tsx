'use client';
import { useEffect } from 'react';
import { ThemeName } from '@/themes/types';

interface ThemeInitializerProps {
  children: React.ReactNode;
}

export function ThemeInitializer({ children }: ThemeInitializerProps) {
  useEffect(() => {
    // Read theme from cookie on client side
    const getCookie = (name: string): string | null => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) {
        return parts.pop()?.split(';').shift() || null;
      }
      return null;
    };

    const savedTheme = getCookie('theme') as ThemeName;
    const validThemes: ThemeName[] = ['light', 'dark', 'ocean'];
    const theme = validThemes.includes(savedTheme) ? savedTheme : 'light';

    // Apply theme to DOM
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.className = theme === 'light' ? '' : theme;
  }, []);

  return <>{children}</>;
}
