const LOGO_PATHS = [
  "M46.3313 30.3054L63.4604 46.0093C64.4102 46.88 64.477 48.3588 63.6097 49.3123C63.5858 49.3385 63.5613 49.3642 63.5362 49.3894C62.6409 50.2876 61.1898 50.2872 60.2951 49.3884C60.2618 49.355 60.2295 49.3205 60.1984 49.2851L44.7249 31.6973C44.3622 31.2849 44.4011 30.6555 44.8118 30.2913C44.8155 30.288 44.8192 30.2848 44.8229 30.2816C45.2596 29.9059 45.9067 29.9162 46.3313 30.3054Z",
  "M39.5252 70.6664L60.2944 46.6909C61.1187 45.7395 62.5552 45.6389 63.503 46.4664C63.5426 46.501 63.5811 46.537 63.6182 46.5743C64.5449 47.504 64.5453 49.0118 63.6192 49.942C63.604 49.9573 63.5886 49.9724 63.5729 49.9873L40.4438 71.9878C40.1818 72.237 39.7682 72.2258 39.5199 71.9628C39.4962 71.9376 39.4744 71.9106 39.4549 71.8819C39.2001 71.5079 39.229 71.0083 39.5252 70.6664Z",
  "M22.1867 70.6282L37.1168 20.0583C37.4769 18.8387 38.7538 18.143 39.9687 18.5045C40.0132 18.5177 40.0574 18.5323 40.101 18.5483C41.366 19.0102 42.0184 20.4141 41.5583 21.6841C41.5582 21.6844 41.5581 21.6846 41.558 21.6849L23.5829 71.2347C23.4517 71.5962 23.0535 71.7825 22.6934 71.6509C22.68 71.646 22.6667 71.6406 22.6536 71.6349C22.2671 71.4657 22.0669 71.034 22.1867 70.6282Z",
  "M37.9893 47.4011L62.194 45.8858C63.4244 45.8087 64.4841 46.7477 64.5608 47.9829C64.5637 48.0294 64.5651 48.0759 64.5651 48.1224C64.5651 49.3735 63.5549 50.3877 62.3087 50.3877C62.2699 50.3877 62.2312 50.3867 62.1925 50.3847L38.0304 49.1344C37.57 49.1106 37.2056 48.7348 37.1941 48.2722C37.1828 47.8144 37.5341 47.4296 37.9893 47.4011Z",
  "M39.5496 18.2388H64.2225C64.5928 18.2388 64.8931 18.5402 64.8931 18.912C64.8931 18.9776 64.8835 19.0429 64.8647 19.1057C64.7075 19.6313 64.2525 20.0117 63.7091 20.0718L39.5353 22.7475C38.367 22.8769 37.3155 22.0309 37.1866 20.858C37.1781 20.7802 37.1738 20.7021 37.1738 20.6238C37.1738 19.3066 38.2375 18.2388 39.5496 18.2388Z",
];

export type BrandVariant = "ink" | "inverse";

export interface LogoMarkProps {
  height?: number;
  /** "ink" — follows the page text colour. "inverse" — for the dark footer (the Threads deep surface). */
  variant?: BrandVariant;
}

export function LogoMark({ height = 28, variant = "ink" }: LogoMarkProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="8 14 58 66"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      height={height}
      style={{ width: "auto", fill: "currentColor", color: variant === "inverse" ? "var(--th-on-deep)" : undefined }}
    >
      {LOGO_PATHS.map((d) => (
        <path key={d} fillRule="evenodd" clipRule="evenodd" d={d} />
      ))}
    </svg>
  );
}

export function BrandWordmark({ variant = "ink" }: { variant?: BrandVariant }) {
  const inverse = variant === "inverse";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        color: inverse ? "var(--th-on-deep)" : "var(--th-color-text-1)",
      }}
    >
      <LogoMark variant={variant} />
      <span
        style={{
          fontFamily: "var(--th-font-mono)",
          fontSize: "0.6875rem",
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: inverse ? "var(--th-on-deep-2)" : "var(--th-color-text-3)",
        }}
      >
        fhdamd
      </span>
    </span>
  );
}
