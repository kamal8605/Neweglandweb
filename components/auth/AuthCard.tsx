import type { ReactNode } from "react";
import { Logo } from "@/components/layout/Logo";

/** Input and button styles of the sign-in page, shared by the password pages. */
export const AUTH_INPUT =
  "w-full h-10 rounded-md border border-input bg-background px-3 text-[14px] text-foreground shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20";
export const AUTH_BUTTON =
  "w-full h-10 rounded-md bg-primary text-primary-foreground font-medium text-[13px] shadow-xs hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed";

/**
 * The card of the sign-in page, for the forgot / reset password pages (client report #14: the reset page in the
 * website's design instead of the admin panel's).
 */
export function AuthCard({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <div className="w-full max-w-[460px] rounded-xl border border-border bg-card px-6 py-8 text-card-foreground shadow-sm sm:px-10 sm:py-10">
      <div className="mb-8">
        <Logo loading="eager" />
      </div>
      <div className="mb-2 text-[10px] font-medium uppercase tracking-[0.1em] text-primary">{eyebrow}</div>
      <h1 className="mb-1 text-[22px] font-semibold tracking-tight text-foreground">{title}</h1>
      {intro && <p className="mb-6 text-[13px] text-muted-foreground">{intro}</p>}
      {children}
    </div>
  );
}
