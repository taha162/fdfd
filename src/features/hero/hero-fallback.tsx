/**
 * Static schematic shown while the 3D scene loads, and permanently for
 * users with reduced motion or without JavaScript. Mirrors the scene's
 * composition so the swap is seamless.
 */
export function HeroFallback() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
      <g fill="none" stroke="#a9b0b8" strokeOpacity="0.35" strokeWidth="1">
        <ellipse cx="200" cy="200" rx="150" ry="52" />
        <ellipse
          cx="200"
          cy="200"
          rx="150"
          ry="52"
          transform="rotate(60 200 200)"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="150"
          ry="52"
          transform="rotate(-60 200 200)"
        />
      </g>
      <g fill="none" stroke="#8b5cf6" strokeOpacity="0.55" strokeWidth="1.25">
        <polygon points="200,110 278,155 278,245 200,290 122,245 122,155" />
        <path d="M200 110v180M122 155l156 90M278 155l-156 90" />
      </g>
      <g fill="#a9b0b8" fillOpacity="0.5">
        <circle cx="80" cy="140" r="1.5" />
        <circle cx="330" cy="120" r="1.5" />
        <circle cx="350" cy="250" r="1.5" />
        <circle cx="70" cy="270" r="1.5" />
        <circle cx="160" cy="60" r="1.5" />
        <circle cx="250" cy="345" r="1.5" />
      </g>
    </svg>
  );
}
