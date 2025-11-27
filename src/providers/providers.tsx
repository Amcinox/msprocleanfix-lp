'use client';
import React from 'react';
import ThemeProvider from '../layout/ThemeToggle/theme-provider';
import { ActiveThemeProvider } from '@/components/active-theme';
import { QueryProvider } from '@/providers/query-provider';
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';

export default function Providers({
  activeThemeValue,
  children
}: {
  activeThemeValue: string;
  children: React.ReactNode;
}) {
  // Create a query client and hydrate website config if available
  const queryClient = new QueryClient();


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
