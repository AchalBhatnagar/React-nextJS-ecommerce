'use client';

import { ThemeName } from "@/themes/types";
import { useTransition } from "react";
import { setThemeCookie } from "./action";



export function ThemeToggle() {
    const [isPending, startTransition] = useTransition();
    
    const changeTheme = (newTheme: ThemeName) => {
      // Optimistic UI update
      document.documentElement.setAttribute('data-theme', newTheme);
      document.documentElement.className = `theme-${newTheme}`;
      
      // Server action to persist
      startTransition(async () => {
        await setThemeCookie(newTheme);
      });
    };
    return (
        <div className="theme-toggle">
          <button 
            onClick={() => changeTheme('light')}
            disabled={isPending}
            aria-label="Light theme"
          >
            ☀️
          </button>
          <button 
            onClick={() => changeTheme('dark')}
            disabled={isPending}
            aria-label="Dark theme"
          >
            🌙
          </button>
          <button 
            onClick={() => changeTheme('luxury')}
            disabled={isPending}
            aria-label="Luxury theme"
          >
            ✨
          </button>
        </div>
      );
}