import type { Config } from "tailwindcss";
// ESM import rather than require(): Node's native TypeScript loader evaluates
// this config as an ES module, where `require` is not defined — the dev server
// crashes on config reload otherwise.
import tailwindcssAnimate from "tailwindcss-animate";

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
        // Body copy → Inter, headings (`font-display`) → Geist, mono → Geist
        // Mono. These are the only three families on the site; there is no
        // serif role, so `font-serif` is deliberately not defined.
        sans: ["var(--font-b)", "sans-serif"],
        display: ["var(--font-d)", "var(--font-b)", "sans-serif"],
        mono: ["var(--font-m)", "monospace"],
        // Landing-page roles from the Figma file: Instrument Sans carries every
        // heading/eyebrow/card title/button below the hero, Sora is reserved
        // for the spec values inside the product cards and nothing else.
        instrument: ["var(--font-instrument)", "var(--font-b)", "sans-serif"],
        spec: ["var(--font-sora)", "var(--font-b)", "sans-serif"],
        // Display face for the SL Series page only (Figma 267:11596): hero H1,
        // stats values, application + door card titles.
        host: ["var(--font-host)", "var(--font-instrument)", "sans-serif"],
      },
      // ── ONE typography scale for the whole site ──────────────────────────
      // Line-height + tracking are baked into each token so a heading is always
      // `text-h2` (never a bespoke clamp + leading + tracking trio). Weight is
      // applied separately (font-bold / font-semibold) to keep it flexible.
      // display → hero H1 · h1 → page H1 · h2 → section title · h3/h4 → cards
      // body-lg → intros · body → default copy · body-sm → dense copy ·
      // caption → meta · eyebrow → uppercase kicker/label.
      fontSize: {
        eyebrow: ["0.6875rem", { lineHeight: "1", letterSpacing: "0.18em" }],
        caption: ["0.8125rem", { lineHeight: "1.55" }],
        "body-sm": ["0.875rem", { lineHeight: "1.6" }],
        body: ["0.9375rem", { lineHeight: "1.65" }],
        "body-lg": ["1.0625rem", { lineHeight: "1.6" }],
        h4: ["1.0625rem", { lineHeight: "1.3", letterSpacing: "-0.01em" }],
        h3: ["1.25rem", { lineHeight: "1.25", letterSpacing: "-0.015em" }],
        h2: ["clamp(1.75rem, 3.2vw, 2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        h1: ["clamp(2.25rem, 4.4vw, 3.5rem)", { lineHeight: "1.05", letterSpacing: "-0.025em" }],
        display: ["clamp(2.5rem, 5vw, 4.125rem)", { lineHeight: "1.04", letterSpacing: "-0.025em" }],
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
        // ── lobby v2 · the car interior (one light brushed-metal material) ──
        // wall: vertical brushed satin aluminium. Light + vignette are separate
        // layers so the light reads as coming from ABOVE, not baked flat.
        cab:
          "repeating-linear-gradient(90deg, rgba(255,255,255,0.5) 0 1px, rgba(92,82,68,0.03) 1px 2px, transparent 2px 5px), linear-gradient(180deg, #f7f2ea 0%, #ece4d7 54%, #ddd3c4 100%)",
        "cab-light":
          "radial-gradient(58% 44% at 50% -6%, rgba(255,248,232,0.95) 0%, rgba(255,239,212,0.45) 36%, transparent 68%)",
        "cab-vignette":
          "radial-gradient(118% 84% at 50% 30%, transparent 42%, rgba(116,105,90,0.12) 74%, rgba(92,82,68,0.32) 100%)",
        // brushed satin-steel control-panel plate, seated in a taupe recess
        "cop-face":
          "repeating-linear-gradient(90deg, rgba(255,255,255,0.45) 0 1px, rgba(92,82,68,0.03) 1px 2px, transparent 2px 5px), linear-gradient(158deg, #f6f3ec 0%, #e6e0d6 46%, #ede8de 62%, #dcd5ca 100%)",
        "cop-recess": "linear-gradient(180deg, #d7cfc2, #c9c0b2)",
        // near-black LCD floor indicator (a real display stays dark in a lit cabin)
        lcd: "linear-gradient(180deg, #0a0c0b 0%, #0d100e 60%, #121513 100%)",
        "lcd-glass":
          "linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 32%, transparent 55%)",
        // round proud button caps — satin metal, and the red primary
        "btn-cap":
          "radial-gradient(circle at 40% 30%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 46%), radial-gradient(circle at 50% 118%, rgba(116,105,90,0.24), transparent 52%), radial-gradient(circle at 50% 46%, #f4f0e9 0%, #e2dcd0 56%, #cbc3b6 100%)",
        "btn-cap-red":
          "radial-gradient(circle at 40% 30%, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 46%), radial-gradient(circle at 50% 50%, #f2604f 0%, #d43a2a 58%, #a8291b 100%)",
        // vertical shaft streaks that rush past during the ride
        speed:
          "repeating-linear-gradient(90deg, transparent 0 38px, rgba(116,105,90,0.06) 38px 39px, transparent 39px 78px), linear-gradient(180deg, transparent, rgba(255,255,255,0.18) 50%, transparent)",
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
        // White hero wash, matching the SL Series hero (Figma 290:29). ONE layer,
        // applied to a left-anchored panel — deliberately not the cream version's
        // three full-width layers, because a top scrim and bottom fade veil the
        // photo across the whole frame and the right side has to stay clean.
        //
        // The panel is 70% of the viewport and this gradient holds fully opaque
        // for its first 70% (= 49% of the viewport, clearing by 70%), so the copy
        // column sits on solid white and the falloff happens in dead space
        // between the copy and the cabin. Holding solid and then dropping fast is
        // what makes the hero read as a white page with a photo let into it,
        // rather than a photo behind a haze.
        "hero-wash-white":
          "linear-gradient(90deg, #ffffff 0%, #ffffff 70%, rgba(255,255,255,0) 100%)",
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
        // ── lobby v2 · car panel + physical button anatomy (light) ──
        // plate mounted proud of the wall; recess = the socket it sits in
        "cop-face":
          "0 30px 60px rgba(116,105,90,0.28), 0 8px 20px rgba(116,105,90,0.16), inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -3px 8px rgba(116,105,90,0.14)",
        "cop-recess": "inset 0 2px 10px rgba(116,105,90,0.4), inset 0 -1px 0 rgba(255,255,255,0.6)",
        lcd: "inset 0 3px 14px rgba(0,0,0,0.7), inset 0 -1px 0 rgba(255,255,255,0.06), 0 1px 0 rgba(255,255,255,0.85)",
        // cap rest carries a hard bottom edge (its own thickness) + a drop; press
        // collapses that edge so the cap visibly sinks. hover lights a faint ring.
        "cap-rest":
          "0 3px 0 rgba(116,105,90,0.4), 0 7px 12px rgba(116,105,90,0.28), inset 0 1px 1px rgba(255,255,255,0.95), inset 0 -4px 7px rgba(116,105,90,0.28)",
        "cap-hover":
          "0 0 0 2px rgba(217,58,43,0.24), 0 0 18px rgba(217,58,43,0.16), 0 3px 0 rgba(116,105,90,0.4), 0 9px 16px rgba(116,105,90,0.3), inset 0 1px 1px rgba(255,255,255,0.95), inset 0 -4px 7px rgba(116,105,90,0.28)",
        "cap-press":
          "0 1px 0 rgba(116,105,90,0.4), 0 2px 5px rgba(116,105,90,0.3), inset 0 3px 7px rgba(116,105,90,0.42), inset 0 1px 1px rgba(255,255,255,0.5)",
        "cap-lit":
          "0 0 0 2px rgba(217,58,43,0.85), 0 0 26px 5px rgba(217,58,43,0.4), inset 0 2px 2px rgba(255,255,255,0.9), inset 0 -4px 7px rgba(116,105,90,0.26)",
        "cap-red-rest":
          "0 0 18px rgba(217,58,43,0.4), 0 3px 0 rgba(150,30,20,0.55), 0 9px 18px rgba(217,58,43,0.28), inset 0 1px 1px rgba(255,255,255,0.6), inset 0 -3px 6px rgba(150,30,20,0.4)",
        "cap-red-hover":
          "0 0 0 2px rgba(217,58,43,0.5), 0 0 28px rgba(217,58,43,0.5), 0 3px 0 rgba(150,30,20,0.55), 0 10px 20px rgba(217,58,43,0.36), inset 0 1px 1px rgba(255,255,255,0.6)",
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
        // LCD digit flicks to the target floor once (segmented, not a loop)
        flick: {
          "0%": { opacity: "0.2", transform: "translateY(-2px)" },
          "40%": { opacity: "1" },
          "55%": { opacity: "0.45" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        // shaft streaks rush upward once as the car launches (ease-in, gathers speed)
        shaft: {
          "0%": { opacity: "0", transform: "translateY(0)" },
          "25%": { opacity: "1" },
          "100%": { opacity: "0", transform: "translateY(-40%)" },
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
        flick: "flick 240ms cubic-bezier(0.22,0.61,0.36,1) 1",
        shaft: "shaft 760ms cubic-bezier(0.45,0,0.85,0.35) forwards",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
