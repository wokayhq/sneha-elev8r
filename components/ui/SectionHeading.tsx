import type { ReactNode } from "react";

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
      className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] ${
        tone === "brand" ? "text-brand" : "text-white/70"
      } ${align === "center" ? "justify-center" : ""}`}
    >
      <span className={`h-px w-6 ${tone === "brand" ? "bg-brand" : "bg-white/40"}`} />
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
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      <Eyebrow tone={tone === "light" ? "light" : "brand"} align={align}>
        {eyebrow}
      </Eyebrow>
      <h2
        className={`mt-5 font-display text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.08] tracking-[-0.03em] [text-wrap:balance] ${
          tone === "light" ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {body ? (
        <p
          className={`mt-4 text-[16.5px] leading-relaxed ${
            tone === "light" ? "text-white/65" : "text-ink-70"
          }`}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}
