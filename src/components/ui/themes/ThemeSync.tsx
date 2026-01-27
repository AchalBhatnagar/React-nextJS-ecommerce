'use client';
import { useEffect } from 'react';
import { ThemeName } from '@/themes/types';

interface ThemeSyncProps {
  serverTheme: ThemeName;
}

export function ThemeSync({ serverTheme }: ThemeSyncProps) {
  useEffect(() => {
    // Only sync if client theme is different from server theme
    const currentTheme = document.documentElement.getAttribute('data-theme') as ThemeName;
    
    if (!currentTheme || currentTheme !== serverTheme) {
      console.log('Syncing client theme to server theme:', serverTheme);
      document.documentElement.setAttribute('data-theme', serverTheme);
      
      // Set CSS class for legacy support
      document.documentElement.className = serverTheme === 'light' ? '' : serverTheme;
    }
  }, [serverTheme]);

  return null; // This component doesn't render anything
}
