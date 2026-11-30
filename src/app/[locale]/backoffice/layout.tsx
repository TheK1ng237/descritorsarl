'use client';

import type { ReactNode } from 'react';
import { BackofficeLayout } from '@/features/backoffice/BackofficeLayout';

export default function BackofficeRouteLayout({ children }: { children: ReactNode }) {
  return <BackofficeLayout>{children}</BackofficeLayout>;
}
