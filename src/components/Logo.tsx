/** Cravebae mark: a map pin with a bite taken out. Placeholder until the real logo is designed. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id="cb-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff4d2e" />
          <stop offset="1" stopColor="#ffa41b" />
        </linearGradient>
        <mask id="cb-bite">
          <rect width="64" height="64" fill="#fff" />
          <circle cx="47" cy="13" r="7" fill="#000" />
          <circle cx="53" cy="22" r="5.5" fill="#000" />
        </mask>
      </defs>
      <g mask="url(#cb-bite)">
        <path d="M32 4C19.3 4 9 14 9 26.6 9 43 32 60 32 60s23-17 23-33.4C55 14 44.7 4 32 4z" fill="url(#cb-g)" />
      </g>
      <circle cx="32" cy="26" r="8.5" fill="#0d0a09" />
    </svg>
  );
}
