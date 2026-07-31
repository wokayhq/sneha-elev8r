import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Our semantic type scale (text-h1, text-body, text-eyebrow …) lives in the
// Tailwind config. tailwind-merge doesn't know these keys, so by default it
// mistakes e.g. `text-h2` for a text-COLOUR and drops it when it sits next to
// `text-ink` in a cn() call. Registering them in the font-size group keeps size
// and colour as separate concerns, so both survive a merge.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "eyebrow",
            "caption",
            "body-sm",
            "body",
            "body-lg",
            "h4",
            "h3",
            "h2",
            "h1",
            "display",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Single source of truth for horizontal page rhythm. Every top-level section
// wrapper across the site uses this so max-width and gutters stay identical on
// the home page, the services page and the footer. 1200px cap, 24px gutter on
// phones widening to 32px from the `sm` breakpoint up.
export const CONTAINER = "mx-auto w-full max-w-[1200px] px-6 sm:px-8";
