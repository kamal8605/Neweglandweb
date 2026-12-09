import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PRIVATE_PAGE_ROBOTS } from "@/lib/site";

// Account page: keep it out of search results.
export const metadata: Metadata = { title: "Forgot password", robots: PRIVATE_PAGE_ROBOTS };

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
