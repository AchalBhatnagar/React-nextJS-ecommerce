import React from 'react';
import { Moon, Sun, Leaf } from 'lucide-react';
import { useTheme, Theme } from '@/contexts/ThemeContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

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

export const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();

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
};