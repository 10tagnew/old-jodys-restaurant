import type { ReactNode } from 'react';

/** Single-weight line drawings. Decorative, so hidden from assistive tech. */
function Art({ children, className = 'line-art' }: { children: ReactNode; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export const SkilletArt = () => (
  <Art>
    <circle cx="20" cy="27" r="15" />
    <circle cx="20" cy="27" r="11" />
    <path d="M31 17 43 6M33 19 45 8M43 6c1-1 3 1 2 2" />
    <path d="M14 27c1-5 8-7 11-3s0 9-5 8-7-1-6-5Z" />
  </Art>
);

export const BurgerArt = () => (
  <Art>
    <path d="M7 21c0-8 8-12 17-12s17 4 17 12Z" />
    <path d="M7 26c3-3 5 3 9 0s5 3 8 0 5 3 9 0 5 2 8 0" />
    <rect x="7" y="30" width="34" height="4" rx="2" />
    <path d="M8 38h32c0 2-2 3-4 3H12c-2 0-4-1-4-3Z" />
    <path d="M18 15h.1M25 13h.1M31 16h.1" />
  </Art>
);

export const OnionArt = () => (
  <Art>
    <path d="M24 42C12 42 6 35 6 28c0-6 4-9 7-9-1 5 1 8 3 9-2-7 0-14 4-17 0 6 1 10 4 12 3-2 4-6 4-12 4 3 6 10 4 17 2-1 4-4 3-9 3 0 7 3 7 9 0 7-6 14-18 14Z" />
    <path d="M24 42c-5-2-8-6-8-10M24 42c5-2 8-6 8-10M24 42V30" />
  </Art>
);

export const FishArt = () => (
  <Art>
    <path d="M5 24c6-10 20-13 30-4l8-6v20l-8-6C25 37 11 34 5 24Z" />
    <path d="M15 18c3 4 3 8 0 12M11 22h.1" />
  </Art>
);

export const CobblerArt = () => (
  <Art>
    <path d="M6 26h36l-4 12H10Z" />
    <path d="M4 26h40" />
    <path d="M9 26c2-7 8-10 15-10s13 3 15 10" />
    <path d="m15 19 9 7M24 16l11 10M33 19l-9 7M24 16 13 26" />
    <path d="M19 11c-2-2 2-3 0-6M29 11c-2-2 2-3 0-6" />
  </Art>
);

/** Plate between two rules, used where one part of the page hands to the next. */
export function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span />
      <Art className="divider-art">
        <circle cx="24" cy="24" r="12" />
        <circle cx="24" cy="24" r="7.5" />
        <path d="M5 11v9c0 2 1 3 3 3v15M8 11v9M11 11v9c0 2-1 3-3 3M41 38V11c-3 3-4 8-4 15h4" />
      </Art>
      <span />
    </div>
  );
}
