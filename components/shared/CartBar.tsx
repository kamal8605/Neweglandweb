"use client";

import { useCallback, useEffect, useRef } from "react";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";

/**
 * Publishes the bar's height as --cart-bar-height on <html> while it is mounted. theme.css pads the <body> by that
 * amount (so the footer is fully visible at the end of the page, client report #2) and the back-to-top button sits
 * above it.
 */
function useReservedHeight() {
  const observer = useRef<ResizeObserver | null>(null);

  useEffect(() => () => {
    observer.current?.disconnect();
    document.documentElement.style.removeProperty("--cart-bar-height");
  }, []);

  return useCallback((node: HTMLDivElement | null) => {
    observer.current?.disconnect();
    observer.current = null;
    const root = document.documentElement;
    if (!node) {
      root.style.removeProperty("--cart-bar-height");
      return;
    }
    const apply = () => root.style.setProperty("--cart-bar-height", `${Math.ceil(node.getBoundingClientRect().height)}px`);
    apply();
    observer.current = new ResizeObserver(apply);
    observer.current.observe(node);
  }, []);
}

interface CartBarProps {
  /** Called when the user clicks "Add to cart" — undefined hides the button */
  onAddToCart?: () => void;
  cta?: string;
  /** Selection count for context-aware label, e.g. on browse pages */
  selectedCount?: number;
}

export function CartBar({ onAddToCart, cta = "ADD TO CART", selectedCount }: CartBarProps) {
  const { itemCount, subtotal } = useCart();
  const reserveHeight = useReservedHeight();

  if (itemCount === 0 && selectedCount === undefined) return null;

  // z-30: above page content, below the sticky header (z-40) and every overlay (menus, drawers, modals, z-50+),
  // so the mobile menu's last items are never hidden behind it (client report #29).
  return (
    <div ref={reserveHeight} className="fixed bottom-0 left-0 right-0 z-30 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border bg-card/95 px-4 py-3 text-[11.5px] tracking-[0.04em] text-card-foreground shadow-[0_-4px_18px_rgba(0,0,0,0.10)] backdrop-blur-md md:px-8">
      {/* Left — cart summary */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 md:gap-6">
        <span className="flex items-center gap-2">
          <ShoppingCart size={14} className="text-muted-foreground" />
          <span className="font-medium text-muted-foreground">CART</span>
          <span className="rounded-md bg-primary px-1.5 py-0.5 text-[10px] leading-none text-primary-foreground">
            {itemCount}
          </span>
        </span>
        <span className="text-muted-foreground">
          SUBTOTAL <span className="font-semibold text-foreground">${subtotal.toFixed(2)}</span>
        </span>
        {selectedCount !== undefined && selectedCount > 0 && (
          <span className="text-muted-foreground">
            {selectedCount} SELECTED
          </span>
        )}
      </div>

      {/* Right — CTA buttons */}
      <div className="flex items-center gap-2">
        {onAddToCart && (
          <button
            onClick={onAddToCart}
            className="rounded-md bg-primary px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          >
            {cta}
          </button>
        )}
        <a
          href="/cart"
          className="rounded-md border border-border bg-background px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-foreground no-underline shadow-xs transition-colors hover:border-primary/50 hover:bg-accent"
        >
          VIEW CART →
        </a>
      </div>
    </div>
  );
}
