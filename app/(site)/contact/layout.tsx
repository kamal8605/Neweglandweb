import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact our wholesale team: phone, email, address and business hours.",
  alternates: { canonical: "/contact" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
