'use client';

import { useEffect, useState, useTransition } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/Dropdown-menu';
import { Button } from '@/components/ui/Button';
import { Sun, Moon, Leaf } from "lucide-react";
import { setThemeCookie } from "./action";
import { Theme, ThemeName } from "@/themes/types";


const themeIcons: Record<ThemeName, React.ReactNode> = {
  light: <Sun className="h-4 w-4" />,
  dark: <Moon className="h-4 w-4" />,
  ocean: <Leaf className="h-4 w-4" />,
};

const themeLabels: Record<ThemeName, string> = {
  light: 'Light Heritage',
  dark: 'Evening',
  ocean: 'Countryside',
};



export function ThemeToggle() {
    // const [mounted, setMounted] = useState(false);
    const [isPending, startTransition] = useTransition();
    const { theme, setTheme } = useTheme();
    console.log("useTheme invoked", theme);

    const changeTheme = (theme: ThemeName)=>{
      console.log("changeTheme invoked", theme);
      setTheme(theme);
      console.log("setTheme called", theme);
      startTransition(() => {
        console.log("startTransition called", theme);
        setThemeCookie(theme);
      });
    }
    
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="icon" size="icon">
            {themeIcons[theme]}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-[160px]">
          {(Object.keys(themeIcons) as ThemeName[]).map((t) => (
            <DropdownMenuItem
              key={t}
              onClick={() => changeTheme(t)}
              className={`flex items-center gap-3 text-xs tracking-wide ${theme === t ? 'bg-accent' : ''}`}
            >
              {themeIcons[t]}
              <span>{themeLabels[t]}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
}

export const useTheme = () => {
  const [theme, setThemeState] = useState<ThemeName>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Read initial theme from DOM (set by server via ThemeSync)
    const domTheme = document.documentElement.getAttribute('data-theme') as ThemeName;
    const validThemes: ThemeName[] = ['light', 'dark', 'ocean'];
    
    // Use DOM theme for initial state (server-provided)
    const initialTheme = validThemes.includes(domTheme) ? domTheme : 'light';
    // setThemeState(initialTheme);
  }, []);

  const setTheme = (newTheme: ThemeName) => {
    console.log("setTheme called", newTheme);
    
    // Update DOM immediately for optimistic UI
    document.documentElement.setAttribute('data-theme', newTheme);
    document.documentElement.className = newTheme === 'light' ? '' : newTheme;
    
    // Force a reflow to ensure CSS variables are updated
    document.documentElement.offsetHeight;
    
    // Update React state
    // setThemeState(newTheme);
    
    // Persist via server action (already called in ThemeToggle)
  };

  return { theme, setTheme };
};