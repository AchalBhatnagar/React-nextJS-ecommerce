export interface Theme {
    name: ThemeName;
    colors: {
      primary: string;
      secondary: string;
      background: string;
      surface: string;
      text: string;
      textMuted: string;
      border: string;
      // ... more colors
    };
  }

  export type ThemeName = 'light' | 'dark' | 'luxury';

  export interface ThemeContextType {
    theme: ThemeName;
    setTheme: (theme: ThemeName) => void;
    themes: ThemeName[];
  }
