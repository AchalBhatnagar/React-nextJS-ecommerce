import { cookies } from 'next/headers';

export function ThemeConfig({ theme }: { theme: string }) {
  // Server component - just passes data
  return (
    <div data-theme-config={theme} style={{ display: 'none' }} />
  );
}