import React from "react";

interface BrandLogoProps {
  /**
   * Final logo file (SVG/PNG). Leave empty to render the typographic placeholder.
   * To swap in the finalised logo: set `logo_light_url` / `logo_dark_url` in
   * /admin → Settings, or edit the defaults in `src/lib/default-data.ts`.
   */
  src?: string;
  alt?: string;
  /** "ink" for light backgrounds, "paper" for dark backgrounds. */
  tone?: "ink" | "paper";
  className?: string;
}

/**
 * Isolated brand mark. Everything about the logo lives here, so replacing the
 * placeholder never touches the header, footer or any page.
 */
export function BrandLogo({ src, alt = "One Nine Rezo", tone = "ink", className = "" }: BrandLogoProps) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} className={`h-9 w-auto object-contain sm:h-10 ${className}`} />;
  }

  const color = tone === "ink" ? "var(--onr-deep-blue)" : "var(--onr-white)";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`} style={{ color }} aria-label={alt} role="img">
      <span
        aria-hidden
        className="flex h-9 w-9 items-center justify-center border text-[15px] leading-none"
        style={{ borderColor: color, fontFamily: "var(--font-display), Georgia, serif", fontWeight: 600 }}
      >
        19
      </span>
      <span aria-hidden className="flex flex-col leading-none">
        <span
          className="text-[19px] tracking-[0.08em]"
          style={{ fontFamily: "var(--font-display), Georgia, serif", fontWeight: 600 }}
        >
          ONE NINE REZO
        </span>
        <span className="mt-1 text-[8.5px] font-medium uppercase tracking-[0.34em] opacity-70">
          Private Limited
        </span>
      </span>
    </span>
  );
}
