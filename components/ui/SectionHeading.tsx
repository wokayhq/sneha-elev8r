import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  tone = "brand",
  align = "left",
}: {
  children: ReactNode;
  tone?: "brand" | "light";
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 text-eyebrow font-semibold uppercase",
        tone === "brand" ? "text-brand" : "text-white/70",
        align === "center" && "justify-center",
      )}
    >
      <span className={cn("h-px w-6", tone === "brand" ? "bg-brand" : "bg-white/40")} />
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  tone = "dark",
  className = "",
}: {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-2xl", className)}>
      <Eyebrow tone={tone === "light" ? "light" : "brand"} align={align}>
        {eyebrow}
      </Eyebrow>
      <h2
        className={cn(
          "mt-5 font-display text-h2 font-bold [text-wrap:balance]",
          tone === "light" ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {body ? (
        <p className={cn("mt-4 text-body-lg", tone === "light" ? "text-white/65" : "text-ink-70")}>
          {body}
        </p>
      ) : null}
    </div>
  );
}
