import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Link-only CTA used across the /services pages. Kept separate from
// ui/button.tsx (the shadcn <button>) because this one is always a link, but it
// now mirrors that component's shape exactly — same radius, gradient, shadows
// and heights — so every call-to-action on the site reads as one control.
type Variant = "primary" | "ghost" | "light" | "outlineLight";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold transition-[transform,box-shadow,background-color,border-color,filter,color] duration-200 [transition-timing-function:cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&_svg]:size-4 [&_svg]:shrink-0";

const styles: Record<Variant, string> = {
  primary:
    "text-primary-foreground bg-gradient-to-b from-[#e2503f] to-[#c33223] shadow-[0_10px_26px_rgba(217,58,43,0.32),inset_0_1px_0_rgba(255,255,255,0.22)] hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_16px_36px_rgba(217,58,43,0.42),inset_0_1px_0_rgba(255,255,255,0.22)] active:translate-y-0",
  ghost:
    "border border-border bg-background text-foreground shadow-soft hover:-translate-y-0.5 hover:border-foreground/25 active:translate-y-0",
  light: "bg-white text-ink shadow-soft hover:-translate-y-0.5 active:translate-y-0",
  outlineLight: "border border-white/40 bg-transparent text-white hover:bg-white/10 hover:border-white",
};

export function LinkButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "sm" | "md";
  className?: string;
}) {
  const external = href.startsWith("http");
  const classes = cn(
    base,
    size === "sm" ? "h-11 px-5 text-body-sm" : "h-12 px-7 text-body",
    styles[variant],
    className,
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
