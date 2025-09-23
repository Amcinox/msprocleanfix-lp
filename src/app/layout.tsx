import Providers from '@/providers/providers';
import { Toaster } from '@/components/ui/sonner';
import type { Metadata, Viewport } from 'next';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import NextTopLoader from 'nextjs-toploader';
import { cookies } from 'next/headers';
import { cn } from '@/lib/utils';
import { fontVariables } from '@/lib/font';
import { getWebsiteConfig } from '@/features/website/actions';
import { generateHomeSEO } from '@/lib/seo';
import './globals.css';
import './theme.css';
import LandingLayout from '@/layout/landing/LandingLayout';

export const runtime = 'edge'

const META_THEME_COLORS = {
  light: '#ffffff',
  dark: '#09090b'
};

export async function generateMetadata(): Promise<Metadata> {
  try {
    return await generateHomeSEO()
  } catch (error) {
    // Fallback metadata if website config fails
    return {
      title: 'Next Template',
      description: 'Build amazing applications with our platform. Powerful tools, easy integration, and exceptional performance.',
    }
  }
}

export const viewport: Viewport = {
  themeColor: META_THEME_COLORS.light
};

export default async function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const activeThemeValue = cookieStore.get('active_theme')?.value;
  const isScaled = activeThemeValue?.endsWith('-scaled');

  // Fetch website configuration for hydration
  let websiteConfig = null;
  try {
    websiteConfig = await getWebsiteConfig();
  } catch (error) {
    // Website config will be fetched on client-side if server fetch fails
  }

  return (
    <html lang='en' suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || ((!('theme' in localStorage) || localStorage.theme === 'system') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.querySelector('meta[name="theme-color"]').setAttribute('content', '${META_THEME_COLORS.dark}')
                }
              } catch (_) {}
            `
          }}
        />
      </head>
      <body
        className={cn(
          'bg-background font-sans antialiased',
          activeThemeValue ? `theme-${activeThemeValue}` : '',
          isScaled ? 'theme-scaled' : '',
          fontVariables
        )}
      >
        <NextTopLoader showSpinner={false} />
        <NuqsAdapter>
          <Providers activeThemeValue={activeThemeValue as string} websiteConfig={websiteConfig}>

            <main className="min-h-screen bg-background text-foreground overflow-hidden">
              <LandingLayout>
                <Toaster />
                {children}
              </LandingLayout>
            </main>

          </Providers>
        </NuqsAdapter>
      </body>
    </html>
  );
}
