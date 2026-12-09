import type { ReactNode } from "react";

/** An error above a form, announced to screen readers. */
export function FormAlert({ children }: { children: ReactNode }) {
  return (
    <div role="alert" className="rounded-lg border border-destructive/20 bg-destructive/5 p-3">
      <p className="text-[13px] text-destructive">{children}</p>
    </div>
  );
}
