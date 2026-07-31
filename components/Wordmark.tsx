import Image from "next/image";

/* The official Sneha Elev8r lockup — the red/grey chevron mark plus the
   SNEHA / ELEV8R wordmark and its ® — exported from the Figma file and trimmed
   to its ink bounds (197×68). Use this anywhere the brand signs the page.

   Note: components/Logo.tsx is only the standalone chevron mark, drawn by hand;
   it is not the brand lockup and should not be paired with typed-out wordmark
   text to fake one. */

const RATIO = 197 / 68;

export default function Wordmark({ height = 34, className }: { height?: number; className?: string }) {
  return (
    <Image
      src="/figma/logo-lockup.png"
      alt="Sneha Elev8r"
      width={Math.round(height * RATIO)}
      height={height}
      priority
      className={className}
      style={{ height, width: "auto" }}
    />
  );
}
