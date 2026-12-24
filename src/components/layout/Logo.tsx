/* The mark: one lap of a track with the finish line across the home straight. */
export function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 40 28" width="40" height="28" aria-hidden="true" focusable="false">
        <rect
          x="2.5"
          y="2.5"
          width="35"
          height="23"
          rx="11.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
        />
        <path d="M26 23v5" stroke="var(--logo-line)" strokeWidth="4.5" />
      </svg>
      <span>EzPace</span>
    </span>
  );
}
