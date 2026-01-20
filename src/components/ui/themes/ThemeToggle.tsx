'use client';

import { ThemeName } from "@/themes/types";
import { useTransition } from "react";
import { setThemeCookie } from "./action";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/Dropdown-menu';
import { Theme, useTheme } from "@/contexts/ThemeContext";
import { Button } from '@/components/ui/Button';
import { Sun, Moon, Leaf } from "lucide-react";


const themeIcons: Record<Theme, React.ReactNode> = {
  light: <Sun className="h-4 w-4" />,
  dark: <Moon className="h-4 w-4" />,
  ocean: <Leaf className="h-4 w-4" />,
};

const themeLabels: Record<Theme, string> = {
  light: 'Light Heritage',
  dark: 'Evening',
  ocean: 'Countryside',
};



export function ThemeToggle() {
    const [isPending, startTransition] = useTransition();
    const { theme, setTheme } = useTheme();
    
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
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="icon" size="icon">
            {themeIcons[theme]}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-[160px]">
          {(Object.keys(themeIcons) as Theme[]).map((t) => (
            <DropdownMenuItem
              key={t}
              onClick={() => setTheme(t)}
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