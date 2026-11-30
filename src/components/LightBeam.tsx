/**
 * Light falling through a gap (window / curtain slit): two pale, soft-edged diagonal
 * streaks with a dark band between them, mottled density, fading toward the bottom.
 * Colour is a pale warm WHITE (not yellow). Drawn in a 1600x900 viewBox so it stays
 * locked to the hero layout at any screen size.
 */
export default function LightBeam() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1600 900"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        {/* Streak: soft edges + organic mottling so it reads as light in haze, not a flat shape */}
        <filter id="streak" x="-40%" y="-30%" width="180%" height="160%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.007 0.0035" numOctaves="4" seed="21" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 2.2 -0.45" result="m" />
          <feComposite in="SourceGraphic" in2="m" operator="in" result="mottled" />
          <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="2" seed="8" result="w" />
          <feDisplacementMap in="mottled" in2="w" scale="26" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation="10" />
        </filter>
        <filter id="haze" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="46" />
        </filter>
        <filter id="grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="5" />
          <feColorMatrix type="saturate" values="0" />
        </filter>

        {/* pale warm white: bright at the top, fading out toward where it lands */}
        <linearGradient id="beamGrad" gradientUnits="userSpaceOnUse" x1="720" y1="-40" x2="1000" y2="520">
          <stop offset="0" stopColor="#F6F1E8" stopOpacity="0.92" />
          <stop offset="0.38" stopColor="#E4DCCD" stopOpacity="0.66" />
          <stop offset="0.75" stopColor="#C9C0B0" stopOpacity="0.26" />
          <stop offset="1" stopColor="#B5AC9C" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="wall" gradientUnits="userSpaceOnUse" cx="880" cy="250" r="300">
          <stop offset="0" stopColor="#D8D2C6" stopOpacity="0.07" />
          <stop offset="0.6" stopColor="#8E8A82" stopOpacity="0.025" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="headGlow" gradientUnits="userSpaceOnUse" cx="1060" cy="260" r="360">
          <stop offset="0" stopColor="#9C9892" stopOpacity="0.06" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="vignette" cx="50%" cy="38%" r="78%">
          <stop offset="0.35" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.88" />
        </radialGradient>
        <linearGradient id="shadeLeft" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.55" />
          <stop offset="0.8" stopColor="#000" stopOpacity="0.28" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="shadeRight" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="shadeBottom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      {/* faint pool of light where the beam lands */}
      <rect width="1600" height="900" fill="url(#wall)" />

      {/* soft haze behind the streaks (kept small) */}
      <polygon points="665,-60 850,-60 990,420 850,420" fill="url(#beamGrad)" opacity="0.14" filter="url(#haze)" />

      <g className="beam-breathe" opacity="0.62">
        {/* streak A — main */}
        <polygon points="690,-60 770,-60 905,400 830,400" fill="url(#beamGrad)" filter="url(#streak)" />
        {/* streak B — shorter, dimmer; dark gap between A and B */}
        <polygon points="800,-60 850,-60 965,300 920,300" fill="url(#beamGrad)" opacity="0.7" filter="url(#streak)" />
      </g>

      {/* ---- shadows: frame the light by darkening everything away from it ---- */}
      {/* dark mass left of the beam (behind the headline) */}
      <rect x="0" y="0" width="760" height="900" fill="url(#shadeLeft)" />
      {/* dark mass right of the subject */}
      <rect x="1180" y="0" width="420" height="900" fill="url(#shadeRight)" />
      {/* floor of the hero sinks to black */}
      <rect x="0" y="470" width="1600" height="430" fill="url(#shadeBottom)" />
      {/* top corners */}
      <rect width="1600" height="900" fill="url(#vignette)" />

      <rect width="1600" height="900" filter="url(#grain)" opacity="0.06" style={{ mixBlendMode: 'overlay' }} />
    </svg>
  )
}
