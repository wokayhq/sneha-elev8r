"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Reveals its children on scroll-into-view via a self-contained
 * IntersectionObserver — no `document.querySelectorAll` or manual class
 * toggling. The entrance (opacity + transform, 0.7s, delayed by `--d`) is kept
 * separate from the faster hover transitions (shadow/border, 0.2s ease-out) so
 * a card can fade in slowly yet respond crisply to hover.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  id,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      id={id}
      style={{ "--d": `${delay}ms` } as CSSProperties}
      className={cn(
        "[transition:opacity_0.7s_var(--ease-out)_var(--d),transform_0.7s_var(--ease-out)_var(--d),box-shadow_0.2s_var(--ease-out),border-color_0.2s_var(--ease-out)]",
        shown ? "opacity-100 [transform:none]" : "opacity-0 [transform:translateY(28px)]",
        className
      )}
    >
      {children}
    </div>
  );
}
