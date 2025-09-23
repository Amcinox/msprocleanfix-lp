'use client';
import React from 'react';
import ThemeProvider from '../layout/ThemeToggle/theme-provider';
import { ActiveThemeProvider } from '@/components/active-theme';
import { QueryProvider } from '@/providers/query-provider';
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { websiteKeys } from '@/features/website/hooks';
import type { WebsiteConfig } from '@/features/website/schemas';

export default function Providers({
  activeThemeValue,
  websiteConfig,
  children
}: {
  activeThemeValue: string;
  websiteConfig: WebsiteConfig | null;
  children: React.ReactNode;
}) {
  // Create a query client and hydrate website config if available
  const queryClient = new QueryClient();

  if (websiteConfig) {
    queryClient.setQueryData(websiteKeys.config(), websiteConfig);
  }

  const dehydratedState = dehydrate(queryClient);

  return (
    <>
      <ThemeProvider
        attribute='class'
        defaultTheme='system'
        enableSystem
        disableTransitionOnChange
        enableColorScheme
      >
        <ActiveThemeProvider initialTheme={activeThemeValue}>
          <QueryProvider>
            <HydrationBoundary state={dehydratedState}>
              {children}
            </HydrationBoundary>
          </QueryProvider>
        </ActiveThemeProvider>
      </ThemeProvider>
    </>
  );
}
