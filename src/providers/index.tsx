'use client';

import * as React from 'react';
import type { ThemeProviderProps } from 'next-themes';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import AntdProvider from './AntdProvider';

export interface ProvidersProps {
  children: React.ReactNode;
  themeProps?: ThemeProviderProps;
}

export function Providers({ children, themeProps }: ProvidersProps) {
  return (
    <AntdRegistry>
      <NextThemesProvider {...themeProps}>
        <AntdProvider>{children}</AntdProvider>
      </NextThemesProvider>
    </AntdRegistry>
  );
}
