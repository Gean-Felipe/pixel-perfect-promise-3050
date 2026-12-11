export function ArrowSculpture() {
  return (
    <div className="sculpture" data-hero-object aria-hidden="true">
      <div className="sculpture__halo" />
      <svg className="sculpture__object" viewBox="0 0 560 560" fill="none">
        <defs>
          <linearGradient
            id="metal-orange"
            x1="90"
            y1="70"
            x2="440"
            y2="480"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="var(--gold)" />
            <stop offset="0.28" stopColor="var(--orange-luminous)" />
            <stop offset="0.62" stopColor="var(--primary)" />
            <stop offset="1" stopColor="var(--orange-dark)" />
          </linearGradient>
          <linearGradient
            id="metal-edge"
            x1="180"
            y1="100"
            x2="390"
            y2="420"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="var(--silver-light)" stopOpacity=".75" />
            <stop offset=".45" stopColor="var(--gold)" stopOpacity=".1" />
            <stop offset="1" stopColor="var(--orange-dark)" stopOpacity=".8" />
          </linearGradient>
          <filter id="sculpture-shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow
              dx="0"
              dy="28"
              stdDeviation="24"
              floodColor="var(--background)"
              floodOpacity=".8"
            />
          </filter>
        </defs>
        <g filter="url(#sculpture-shadow)">
          <path
            d="M89 411 225 275l70 70L452 158l57 57-214 214-70-70-79 79-57-57Z"
            fill="url(#metal-orange)"
          />
          <path
            d="m322 94 169 1-1 169-54-54-114 114-58-58 114-114-56-58Z"
            fill="url(#metal-orange)"
          />
          <path
            d="M89 411 225 275l70 70L452 158l18 18-175 187-70-70-79 79-57-57Z"
            fill="url(#metal-edge)"
            opacity=".7"
          />
          <path d="m322 94 169 1-1 30-139-1-29-30Z" fill="var(--silver-light)" opacity=".24" />
        </g>
      </svg>
      <span className="sculpture__orbit sculpture__orbit--one" />
      <span className="sculpture__orbit sculpture__orbit--two" />
    </div>
  );
}
