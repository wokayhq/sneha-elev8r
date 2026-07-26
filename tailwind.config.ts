import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  // Compiles every `hover:` variant inside `@media (hover: hover)`, so touch
  // devices stop firing sticky hover states on tap.
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        // shadcn / Radix token surface (mapped to the current light + red brand)
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        // Brand tokens (the current palette)
        brand: {
          DEFAULT: "#d93a2b",
          deep: "#b22a1e",
          dark: "#b22a1e",
          tint: "#fdf2f0",
        },
        // `ink` keeps working as a flat color via DEFAULT; -70/-45 are the
        // pre-mixed body / caption greys used across the services pages.
        ink: {
          DEFAULT: "#17181a",
          70: "#5d5d5f",
          45: "#979798",
        },
        // hairlines — `line` matches --border, `line-soft` is the lighter rule
        line: {
          DEFAULT: "#e4e5e7",
          soft: "#eff0f1",
        },
        wash: "#fef8f7",
        cream: "#f4f1e8",
        paper: "#fbfaf6",
        steel: "#8e9094",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-b)", "sans-serif"],
        // `display` aliases to the same Instrument Sans (--font-d) — headings on
        // the /services pages reach for `font-display`, so it must resolve to a
        // real family instead of silently dropping to the browser default.
        display: ["var(--font-d)", "var(--font-b)", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 0.61, 0.36, 1)",
        // matches the site's --ease-out / --ease-drawer design tokens
        smooth: "cubic-bezier(0.23, 1, 0.32, 1)",
        drawer: "cubic-bezier(0.32, 0.72, 0, 1)",
        door: "cubic-bezier(0.77, 0, 0.18, 1)",
      },
      // Complex multi-layer gradients live here as named tokens so components
      // can stay readable (`bg-lobby`) instead of carrying 300-char arbitrary
      // values. The elevator lobby / doors are intentionally decorative.
      backgroundImage: {
        // ── lobby cabin (light satin metal) ──
        lobby:
          "linear-gradient(90deg, rgba(92,82,68,0.12) 0%, transparent 13%, transparent 87%, rgba(92,82,68,0.12) 100%), repeating-linear-gradient(90deg, rgba(255,255,255,0.5) 0 1px, rgba(92,82,68,0.02) 1px 2px, transparent 2px 5px), linear-gradient(180deg, #faf6ef 0%, #efe8dd 52%, #e3dbce 100%)",
        "lobby-seams":
          "linear-gradient(90deg, transparent calc(21% - 2px), rgba(92,82,68,0.18) calc(21% - 1px), rgba(255,255,255,0.9) 21%, transparent calc(21% + 2px)), linear-gradient(90deg, transparent calc(79% - 2px), rgba(92,82,68,0.18) calc(79% - 1px), rgba(255,255,255,0.9) 79%, transparent calc(79% + 2px))",
        "ceiling-shade": "linear-gradient(180deg, rgba(92,82,68,0.18) 0%, transparent 42%)",
        "light-strip": "linear-gradient(180deg, #ffffff, #fff0d2)",
        "light-pool": "radial-gradient(ellipse closest-side, rgba(255,243,220,0.6), transparent 72%)",
        rail: "linear-gradient(180deg, #ffffff 0%, #dbd6ce 46%, #c2bcb1 64%, #efeae2 100%)",
        "floor-shade": "linear-gradient(180deg, transparent 0%, rgba(150,138,120,0.14) 44%, rgba(116,105,90,0.32) 100%)",
        "floor-pool": "radial-gradient(ellipse at 50% 100%, rgba(255,239,213,0.4), transparent 68%)",
        plaque: "linear-gradient(180deg, #f3eee5, #e3ddd2)",
        // ── call panel (COP · light satin steel) ──
        "cop-panel":
          "repeating-linear-gradient(180deg, rgba(255,255,255,0.35) 0 1px, rgba(92,82,68,0.02) 1px 2px, transparent 2px 6px), linear-gradient(158deg, #f5f2eb 0%, #e5dfd5 46%, #ece7dd 62%, #dbd4c9 100%)",
        "cop-display": "linear-gradient(180deg, #141518, #1e1f22 66%, #26282b)",
        scanlines: "repeating-linear-gradient(180deg, rgba(255,255,255,0.045) 0 1px, transparent 1px 3px)",
        sheen: "linear-gradient(180deg, rgba(255,255,255,0.12), transparent)",
        // four machined screw heads (positioned per-corner on the element)
        screws:
          "radial-gradient(circle closest-side, #ffffff 0 16%, #bbb4a7 44%, #8b8578 60%, transparent 70%), radial-gradient(circle closest-side, #ffffff 0 16%, #bbb4a7 44%, #8b8578 60%, transparent 70%), radial-gradient(circle closest-side, #ffffff 0 16%, #bbb4a7 44%, #8b8578 60%, transparent 70%), radial-gradient(circle closest-side, #ffffff 0 16%, #bbb4a7 44%, #8b8578 60%, transparent 70%)",
        "call-btn":
          "repeating-linear-gradient(180deg, rgba(255,255,255,0.3) 0 1px, transparent 1px 4px), linear-gradient(180deg, #f7f4ed, #e7e1d7)",
        "btn-ring":
          "radial-gradient(circle at 34% 26%, rgba(255,255,255,0.95), rgba(255,255,255,0) 48%), radial-gradient(circle at 50% 120%, rgba(116,105,90,0.2), rgba(0,0,0,0) 48%), radial-gradient(circle at 50% 50%, #f4f0e9 0%, #e3ddd2 56%, #cec7bb 100%)",
        braille: "radial-gradient(circle, rgba(92,82,68,0.3) 0 1px, transparent 1.6px)",
        // ── doors (light brushed steel) ──
        "door-panel":
          "linear-gradient(90deg, rgba(255,255,255,0.7) 0%, transparent 9%), repeating-linear-gradient(90deg, #d9d3c9 0px, #ebe6dd 3px, #d4cec3 6px), linear-gradient(180deg, #e9e4db, #d1cbc0)",
        // ── page sections ──
        "hero-glow": "radial-gradient(115% 85% at 60% 42%, rgba(122,78,40,0.22), transparent 58%)",
        // Cream wash over the lobby photo. Three stacked layers, each with one
        // job: (1) a thin top scrim so the translucent nav always sits on the
        // same tone, (2) a bottom fade that seats the floating stats card, and
        // (3) the horizontal wash that keeps the copy column legible. The
        // horizontal falloff clears by 74% so the cabin itself stays uncreamed —
        // washing the subject is what made the old version look muddy.
        "hero-wash":
          "linear-gradient(180deg, rgba(243,237,227,0.5) 0%, transparent 16%), linear-gradient(0deg, rgba(243,237,227,0.66) 0%, transparent 26%), linear-gradient(95deg, rgba(243,237,227,0.97) 0%, rgba(243,237,227,0.94) 30%, rgba(243,237,227,0.76) 42%, rgba(243,237,227,0.4) 54%, rgba(243,237,227,0.12) 65%, transparent 74%)",
        // Mobile has no room for a side-by-side split, so the photo becomes a
        // vertical composition instead: near-solid cream behind the copy, then
        // the cabin reads clearly through the lower third rather than being
        // smeared out everywhere at 50% opacity.
        "hero-wash-mobile":
          "linear-gradient(180deg, rgba(243,237,227,0.97) 0%, rgba(243,237,227,0.95) 38%, rgba(243,237,227,0.74) 56%, rgba(243,237,227,0.3) 72%, rgba(243,237,227,0.46) 100%)",
        "cta-glow":
          "linear-gradient(180deg, #d93a2b 0%, #d5372a 10%, #c33528 22%, #a72f26 38%, #862b23 54%, #6b2621 68%, #4a201d 84%, #17181a 100%)",
        // ── v2 dark theme ──
        grain:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E\")",
        "v2-accent": "linear-gradient(90deg, #e5443a, #ff8a75)",
        "v2-btn": "linear-gradient(180deg, #ec5748, #c33223)",
        "v2-card": "linear-gradient(165deg, #141417 60%, #1c1416 100%)",
        "v2-img-fade": "linear-gradient(180deg, transparent 40%, rgba(20,20,23,0.9))",
        "v2-hero-shade":
          "linear-gradient(180deg, #0a0a0c 0%, transparent 12%), linear-gradient(0deg, #0a0a0c 2%, transparent 16%), linear-gradient(90deg, rgba(10,10,12,0.92) 0%, rgba(10,10,12,0.66) 30%, rgba(10,10,12,0.2) 52%, rgba(10,10,12,0.05) 72%, rgba(10,10,12,0.3) 100%), radial-gradient(120% 90% at 66% 40%, transparent 50%, rgba(10,10,12,0.45) 100%)",
        "v2-cta":
          "radial-gradient(ellipse 760px 440px at 50% -4%, rgba(229,68,58,0.42), transparent 66%), radial-gradient(ellipse 1100px 360px at 50% 128%, rgba(120,25,15,0.4), transparent 70%), linear-gradient(180deg, #3d0f09 0%, #230806 44%, #0d0d0f 100%)",
      },
      boxShadow: {
        soft: "0 12px 34px rgba(23,24,26,0.09), 0 2px 8px rgba(23,24,26,0.04)",
        // lobby / COP hardware (light)
        "light-strip": "0 0 26px 8px rgba(255,240,210,0.9), 0 12px 48px 22px rgba(255,231,194,0.45)",
        rail: "0 10px 20px rgba(116,105,90,0.3), inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -2px 3px rgba(116,105,90,0.22)",
        plaque:
          "inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -2px 5px rgba(116,105,90,0.2), 0 2px 6px rgba(116,105,90,0.16)",
        cop: "0 44px 96px rgba(92,82,68,0.3), 0 10px 26px rgba(92,82,68,0.16), inset 0 1px 0 rgba(255,255,255,0.95)",
        "cop-panel": "inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -3px 10px rgba(116,105,90,0.16)",
        "cop-display":
          "inset 0 3px 12px rgba(0,0,0,0.75), inset 0 -1px 0 rgba(255,255,255,0.06), 0 1px 0 rgba(255,255,255,0.85)",
        "call-btn": "0 8px 18px rgba(116,105,90,0.2), inset 0 1px 0 rgba(255,255,255,0.9)",
        // NB: not named "ring" — that collides with the shadcn `ring` color and
        // would turn shadow-ring into a colored-shadow utility (all layers red).
        "ring-idle":
          "inset 0 2px 2px rgba(255,255,255,0.95), inset 0 -5px 9px rgba(116,105,90,0.3), 0 1px 0 rgba(255,255,255,0.7), 0 6px 13px rgba(116,105,90,0.24)",
        "ring-hover":
          "0 0 0 2px rgba(217,58,43,0.18), 0 0 16px rgba(217,58,43,0.16), inset 0 2px 2px rgba(255,255,255,0.95), inset 0 -5px 9px rgba(116,105,90,0.3), 0 6px 13px rgba(116,105,90,0.24)",
        "ring-active":
          "inset 0 4px 9px rgba(116,105,90,0.42), inset 0 -1px 1px rgba(255,255,255,0.6)",
        "ring-lit":
          "0 0 0 3px rgba(217,58,43,0.85), 0 0 26px 5px rgba(217,58,43,0.38), inset 0 2px 2px rgba(255,255,255,0.9), inset 0 -5px 9px rgba(116,105,90,0.3)",
        seam: "0 0 22px rgba(217,58,43,0.85)",
        "door-left": "inset -20px 0 38px rgba(116,105,90,0.3), 6px 0 22px rgba(116,105,90,0.12)",
        "door-right": "inset 20px 0 38px rgba(116,105,90,0.3), -6px 0 22px rgba(116,105,90,0.12)",
        // v2
        "v2-stats": "0 34px 74px rgba(0,0,0,0.5), 0 6px 16px rgba(0,0,0,0.3)",
        "v2-card": "0 30px 60px rgba(0,0,0,0.5)",
        "v2-card-sm": "0 26px 52px rgba(0,0,0,0.5)",
        "v2-quote": "0 24px 50px rgba(0,0,0,0.45)",
        "v2-btn": "0 10px 26px rgba(217,58,43,0.32), inset 0 1px 0 rgba(255,255,255,0.22)",
        "v2-btn-hover": "0 16px 34px rgba(217,58,43,0.42), inset 0 1px 0 rgba(255,255,255,0.22)",
        "v2-avatar": "0 0 0 2px #141417, 0 0 0 3.5px rgba(229,68,58,0.3)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "hero-rise": {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "none" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "pd-blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.45" },
        },
        // auto-open progress bar depletes left→right over the countdown
        countdown: {
          from: { transform: "scaleX(1)" },
          to: { transform: "scaleX(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        // 620ms, not 800ms — an entrance the user waits on should resolve fast
        "hero-rise": "hero-rise 0.62s cubic-bezier(0.23,1,0.32,1) both",
        marquee: "marquee 42s linear infinite",
        "marquee-slow": "marquee 46s linear infinite",
        "pd-blink": "pd-blink 0.9s ease-in-out infinite",
        float: "float 7s ease-in-out infinite",
        "spin-slow": "spin-slow 18s linear infinite",
        "pulse-soft": "pulse-soft 2.4s ease-in-out infinite",
        // default duration is overridden per-instance via inline animationDuration
        countdown: "countdown 8000ms linear forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
