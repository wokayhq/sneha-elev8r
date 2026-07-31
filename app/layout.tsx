import "./globals.css";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Host_Grotesk, Instrument_Sans, Inter, Sora } from "next/font/google";

/* Geist for the hero/legacy titles (--font-d) and Inter for body copy
   (--font-b); Geist Mono covers the mono role. The aliases live in globals.css.
   Inter is loaded with italic so quotes render a true italic rather than a
   synthesised slant (Geist ships upright only).

   The Figma landing page adds two more roles, exposed as their own variables so
   nothing the hero depends on changes: Instrument Sans (`font-instrument`) for
   every heading, eyebrow, card title and button below the hero, and Sora
   (`font-spec`) used only for the spec VALUES inside the product cards.

   Host Grotesk (`font-host`) is the SL Series page's display face — the Figma
   frame (267:11596) uses it for the hero H1 at 800, and at 700/800 for the stats
   values, application card titles and door-option titles. Nothing else on the
   site uses it, so it only ships on that route's critical path. */
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-host",
  display: "swap",
});

export const metadata: Metadata = {
  // resolves the relative OG/Twitter image paths the product pages declare
  metadataBase: new URL("https://snehaelev8r.com"),
  title: "Sneha Elev8r — Elevators Engineered in Hyderabad | Manufacture, Install, Service",
  description:
    "We design, build, install and maintain residential, commercial, hospital and industrial elevators across Telangana, Andhra Pradesh and Karnataka — with 3,500+ live sites backed by our own in-house service network.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${inter.variable} ${instrumentSans.variable} ${sora.variable} ${hostGrotesk.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
