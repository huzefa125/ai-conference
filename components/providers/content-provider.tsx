"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { SiteContent } from "@/lib/content-local";

const ContentContext = createContext<Partial<SiteContent>>({});

/** Nested providers add to the outer one: the layout gives every page the shared content, pages add their own. */
export function ContentProvider({ value, children }: { value: Partial<SiteContent>; children: ReactNode }) {
  const outer = useContext(ContentContext);
  const merged = useMemo(() => ({ ...outer, ...value }), [outer, value]);
  return <ContentContext.Provider value={merged}>{children}</ContentContext.Provider>;
}

/**
 * Site content for client components. A page only carries the parts listed in lib/content-client.ts:
 * when a section is added to another page, add its content there (a missing part fails the build).
 */
export function useContent() {
  return useContext(ContentContext) as SiteContent;
}
