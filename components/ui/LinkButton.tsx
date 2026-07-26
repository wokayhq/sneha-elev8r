import Link from "next/link";
import type { ReactNode } from "react";

// Pill CTA used across the /services pages. Distinct from ui/button.tsx (the
// shadcn <button>) because this one is always a link — internal via next/link,
// external via a plain <a> — and never takes onClick/disabled.
type Variant = "primary" | "ghost" | "light" | "outlineLight";

const styles: Record<Variant, string> = {
  primary: "bg-brand text-white border-brand hover:bg-brand-dark hover:border-brand-dark",
  ghost: "bg-white text-ink border-line hover:border-ink",
  light: "bg-white text-ink border-white hover:bg-white/90",
  outlineLight: "bg-transparent text-white border-white/35 hover:border-white",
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

  const classes = `inline-flex items-center gap-2 rounded-full border font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
    size === "sm" ? "h-11 px-5 text-[13.5px]" : "h-[52px] px-7 text-[14.5px]"
  } ${styles[variant]} ${className}`;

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
