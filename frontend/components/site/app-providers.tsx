"use client";

import type { ReactNode } from "react";

import { ApiStatusBanner } from "@/components/site/api-status-banner";
import { SitePreferencesProvider } from "@/components/site/site-preferences";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <SitePreferencesProvider>
      <ApiStatusBanner />
      {children}
    </SitePreferencesProvider>
  );
}
