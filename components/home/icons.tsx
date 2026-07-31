/* Line icons exported from the Figma landing-page file (node 193:9), inlined
   verbatim — same path data, stroke colours and stroke widths as the export, so
   they stay crisp at any DPR and cost no extra requests. Each one keeps the
   artboard size it was drawn at; the caller sizes the tile around it, never the
   glyph. Do not recolour these: the hexes are part of the design. */

type IconProps = { className?: string };

/* 8×8 — the red triangle that opens every floor-tag chip */
export function TriangleGlyph({ className }: IconProps) {
  return (
    <svg viewBox="0 0 8 8" fill="none" width={8} height={8} className={className} aria-hidden="true">
      <path
        d="M3.99935 1.66666L6.33268 5.66666H1.66602L3.99935 1.66666Z"
        stroke="#EE3035"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* 14×14 — bullet tick in the services bands */
export function CheckGlyph({ className }: IconProps) {
  return (
    <svg viewBox="0 0 14 14" fill="none" width={14} height={14} className={className} aria-hidden="true">
      <path
        d="M11.6662 3.5L5.25017 9.9162L2.3338 6.99975"
        stroke="#D93A2B"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ── product-card spec icons · 19×19, #17181A ─────────────────────────────── */

const spec = {
  fill: "none",
  stroke: "#17181A",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function DriveIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 19 19" fill="none" width={19} height={19} className={className} aria-hidden="true">
      <path
        d="M9.5 11.375C10.8117 11.375 11.875 10.3117 11.875 9C11.875 7.68832 10.8117 6.625 9.5 6.625C8.18832 6.625 7.125 7.68832 7.125 9C7.125 10.3117 8.18832 11.375 9.5 11.375Z"
        {...spec}
      />
      <path
        d="M9.50065 1.08337V3.45837M9.50065 14.5417V16.9167M3.95898 3.45837L5.54232 5.04171M13.459 12.9584L15.0423 14.5417M1.58398 9.00004H3.95898M15.0423 9.00004H17.4173M3.95898 14.5417L5.54232 12.9584M13.459 5.04171L15.0423 3.45837"
        {...spec}
      />
    </svg>
  );
}

export function CapacityIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 19 19" fill="none" width={19} height={19} className={className} aria-hidden="true">
      <path
        d="M9.50065 5.43746C10.5937 5.43746 11.4798 4.55136 11.4798 3.45829C11.4798 2.36523 10.5937 1.47913 9.50065 1.47913C8.40759 1.47913 7.52148 2.36523 7.52148 3.45829C7.52148 4.55136 8.40759 5.43746 9.50065 5.43746Z"
        {...spec}
      />
      <path
        d="M5.14648 5.83337H13.8548L15.0423 15.3334C15.0423 15.5433 14.9589 15.7447 14.8104 15.8932C14.662 16.0416 14.4606 16.125 14.2507 16.125H4.75065C4.54069 16.125 4.33932 16.0416 4.19086 15.8932C4.04239 15.7447 3.95898 15.5433 3.95898 15.3334L5.14648 5.83337Z"
        {...spec}
      />
    </svg>
  );
}

export function BestForIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 19 19" fill="none" width={19} height={19} className={className} aria-hidden="true">
      <path
        d="M3.16602 16.9167V2.66671C3.16602 2.24678 3.33283 1.84405 3.62976 1.54712C3.9267 1.25019 4.32942 1.08337 4.74935 1.08337H11.0827C11.5026 1.08337 11.9053 1.25019 12.2023 1.54712C12.4992 1.84405 12.666 2.24678 12.666 2.66671V16.9167M6.33268 4.25004H6.3406M9.49935 4.25004H9.50727M6.33268 7.41671H6.3406M9.49935 7.41671H9.50727M6.33268 10.5834H6.3406M9.49935 10.5834H9.50727"
        {...spec}
      />
    </svg>
  );
}

/* 21×21 white glyph inside the navy chip on each product card */
export function HomeChipIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 21 21" fill="none" width={21} height={21} className={className} aria-hidden="true">
      <path
        d="M2.625 7.875L10.5 1.75L18.375 7.875V17.5C18.375 17.9641 18.1906 18.4092 17.8624 18.7374C17.5342 19.0656 17.0891 19.25 16.625 19.25H4.375C3.91087 19.25 3.46575 19.0656 3.13756 18.7374C2.80937 18.4092 2.625 17.9641 2.625 17.5V7.875Z"
        stroke="white"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.875 19.25V10.5H13.125V19.25"
        stroke="white"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ── "why" card icons · 20×20, #EB4246 ────────────────────────────────────── */

const why = {
  fill: "none",
  stroke: "#EB4246",
  strokeWidth: 1.9,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function WhySvg({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" width={20} height={20} className={className} aria-hidden="true">
      {children}
    </svg>
  );
}

export function IsoIcon({ className }: IconProps) {
  return (
    <WhySvg className={className}>
      <path
        d="M10 11.6667C12.7614 11.6667 15 9.42809 15 6.66667C15 3.90524 12.7614 1.66667 10 1.66667C7.23858 1.66667 5 3.90524 5 6.66667C5 9.42809 7.23858 11.6667 10 11.6667Z"
        {...why}
      />
      <path d="M12.8975 10.7417L14.1667 18.3333L10 15.8333L5.83333 18.3333L7.1025 10.7417" {...why} />
    </WhySvg>
  );
}

export function TeamIcon({ className }: IconProps) {
  return (
    <WhySvg className={className}>
      <path
        d="M13.3333 17.5V15.8333C13.3333 14.9493 12.9821 14.1014 12.357 13.4763C11.7319 12.8512 10.8841 12.5 10 12.5H5C4.11595 12.5 3.2681 12.8512 2.64298 13.4763C2.01786 14.1014 1.66667 14.9493 1.66667 15.8333V17.5"
        {...why}
      />
      <path
        d="M7.5 9.16667C9.34095 9.16667 10.8333 7.67428 10.8333 5.83333C10.8333 3.99238 9.34095 2.5 7.5 2.5C5.65905 2.5 4.16667 3.99238 4.16667 5.83333C4.16667 7.67428 5.65905 9.16667 7.5 9.16667Z"
        {...why}
      />
      <path
        d="M18.3333 17.5V15.8333C18.3328 15.0948 18.087 14.3773 17.6345 13.7936C17.182 13.2099 16.5484 12.793 15.8333 12.6083M13.3333 2.60833C14.0503 2.79192 14.6859 3.20892 15.1397 3.79359C15.5935 4.37827 15.8399 5.09736 15.8399 5.8375C15.8399 6.57764 15.5935 7.29673 15.1397 7.88141C14.6859 8.46608 14.0503 8.88308 13.3333 9.06667"
        {...why}
      />
    </WhySvg>
  );
}

export function SitesIcon({ className }: IconProps) {
  return (
    <WhySvg className={className}>
      <path
        d="M16.6667 8.33333C16.6667 13.3333 10 18.3333 10 18.3333C10 18.3333 3.33333 13.3333 3.33333 8.33333C3.33333 6.56522 4.03571 4.86953 5.28595 3.61929C6.5362 2.36905 8.23189 1.66667 10 1.66667C11.7681 1.66667 13.4638 2.36905 14.714 3.61929C15.9643 4.86953 16.6667 6.56522 16.6667 8.33333Z"
        {...why}
      />
      <path
        d="M10 10.8333C11.3807 10.8333 12.5 9.71405 12.5 8.33333C12.5 6.95262 11.3807 5.83333 10 5.83333C8.61929 5.83333 7.5 6.95262 7.5 8.33333C7.5 9.71405 8.61929 10.8333 10 10.8333Z"
        {...why}
      />
    </WhySvg>
  );
}

export function EmergencyIcon({ className }: IconProps) {
  return (
    <WhySvg className={className}>
      <path
        d="M18.3333 14.1V16.6C18.3343 16.8321 18.2867 17.0618 18.1938 17.2745C18.1008 17.4871 17.9644 17.678 17.7934 17.8349C17.6224 17.9918 17.4205 18.1112 17.2006 18.1856C16.9808 18.2599 16.7478 18.2876 16.5167 18.2667C13.9524 17.988 11.4892 17.1118 9.325 15.7083C7.31152 14.4289 5.60445 12.7218 4.325 10.7083C2.91665 8.53434 2.0402 6.05916 1.76667 3.48333C1.74584 3.25289 1.77323 3.02063 1.84708 2.80135C1.92094 2.58207 2.03964 2.38057 2.19564 2.20968C2.35163 2.03879 2.5415 1.90226 2.75316 1.80877C2.96481 1.71528 3.19362 1.66688 3.425 1.66667H5.925C6.32942 1.66269 6.72149 1.8059 7.02813 2.06961C7.33478 2.33332 7.53506 2.69954 7.59167 3.1C7.69719 3.90006 7.89287 4.68561 8.175 5.44167C8.28712 5.73994 8.31139 6.0641 8.24492 6.37573C8.17846 6.68737 8.02405 6.97343 7.8 7.2L6.74167 8.25833C7.92796 10.3446 9.65538 12.072 11.7417 13.2583L12.8 12.2C13.0266 11.9759 13.3126 11.8215 13.6243 11.7551C13.9359 11.6886 14.2601 11.7129 14.5583 11.825C15.3144 12.1071 16.0999 12.3028 16.9 12.4083C17.3048 12.4654 17.6745 12.6693 17.9388 12.9812C18.2031 13.2932 18.3435 13.6913 18.3333 14.1Z"
        {...why}
      />
    </WhySvg>
  );
}

export function GroupIcon({ className }: IconProps) {
  return (
    <WhySvg className={className}>
      <path d="M2.5 18.3333H17.5" {...why} />
      <path d="M5 15V9.16667" {...why} />
      <path d="M8.33333 15V9.16667" {...why} />
      <path d="M11.6667 15V9.16667" {...why} />
      <path d="M15 15V9.16667" {...why} />
      <path d="M10 1.66667L16.6667 5.83333H3.33333L10 1.66667Z" {...why} />
    </WhySvg>
  );
}

export function FactoryIcon({ className }: IconProps) {
  return (
    <WhySvg className={className}>
      <path
        d="M1.66667 16.6667C1.66667 17.1087 1.84226 17.5326 2.15482 17.8452C2.46738 18.1577 2.89131 18.3333 3.33333 18.3333H16.6667C17.1087 18.3333 17.5326 18.1577 17.8452 17.8452C18.1577 17.5326 18.3333 17.1087 18.3333 16.6667V6.66667L12.5 10.8333V6.66667L6.66667 10.8333V3.33333C6.66667 2.89131 6.49107 2.46738 6.17851 2.15482C5.86595 1.84226 5.44203 1.66667 5 1.66667H3.33333C2.89131 1.66667 2.46738 1.84226 2.15482 2.15482C1.84226 2.46738 1.66667 2.89131 1.66667 3.33333V16.6667Z"
        {...why}
      />
      <path d="M14.1667 15H15M10 15H10.8333M5.83333 15H6.66667" {...why} />
    </WhySvg>
  );
}
