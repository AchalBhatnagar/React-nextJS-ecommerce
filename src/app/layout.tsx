import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { Providers } from './providers';
import './globals.css';
import '../styles/theme.css';
import { headers } from 'next/headers';
import { ThemeScript } from '@/themes/theme-script';
import { ThemeToggle } from '@/components/ui/themes/ThemeToggle';
import { ThemeSync } from '@/components/ui/themes/ThemeSync';
import { ThemeName } from '@/themes/types';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'YCompany - Luxury Fashion E-Commerce',
  description: 'Discover luxury fashion at YCompany. Experience the finest in luxury fashion with premium quality materials and elegant designs.',
  keywords: ['luxury fashion', 'e-commerce', 'shopping', 'clothing', 'accessories'],
  authors: [{ name: 'YCompany' }],
  openGraph: {
    type: 'website',
    url: 'https://ycompany.com/',
    title: 'YCompany - Luxury Fashion',
    description: 'Discover luxury fashion at YCompany',
    siteName: 'YCompany',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'YCompany - Luxury Fashion',
    description: 'Discover luxury fashion at YCompany',
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headersList = await headers();
  const theme = (headersList.get('x-theme') || 'light') as ThemeName;
  console.log('selected ssr theme from layout', theme);
  return (
    <html lang="en" data-theme={theme} className={`${inter.variable} ${playfairDisplay.variable}`}>
      <head>
        {/* Prevent FOUT with inline script BEFORE any content */}
        <ThemeScript />
      </head>
      <body>
        <Providers>
          <ThemeSync serverTheme={theme} />
            <div className="min-h-screen bg-background text-foreground">
              {/* TODO: Implement Navigation component */}
              <nav className="shadow-sm border-b transition-colors duration-200 bg-card border-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex justify-between h-16">
                    <div className="flex items-center">
                      <a href="/" className="text-xl font-bold transition-colors duration-200 text-primary">
                        YCompany
                      </a>
                    </div>
                    {/* TODO: Add navigation menu items */}
                    <ThemeToggle />
                  </div>
                </div>
              </nav>

              <main>{children}</main>

              {/* TODO: Implement Footer component */}
              <footer className="py-8 transition-colors duration-200 bg-card text-foreground">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <p className="text-center">&copy; 2026 YCompany. All rights reserved.</p>
                </div>
              </footer>
            </div>
        </Providers>
      </body>
    </html>
  );
}

