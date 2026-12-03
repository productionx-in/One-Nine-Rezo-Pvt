import React from "react";

/** 1,000 sq. yd plot (100 × 90 ft) drawn to scale: ~200 house, ~800 garden. */
export function PlotDiagram({ house = 200, garden = 800 }: { house?: number; garden?: number }) {
  const total = house + garden;
  const W = 500;
  const H = 450; // 100 x 90 ft
  const houseW = Math.sqrt((house / total) * W * H * (W / H) * 0.9);
  const houseH = ((house / total) * W * H) / houseW;
  const hx = 70;
  const hy = (H - houseH) / 2;
  return (
    <figure>
      <svg viewBox={`-40 -40 ${W + 80} ${H + 80}`} role="img" aria-label={`Plot of ${total} sq. yd showing ${house} sq. yd for the house and ${garden} sq. yd of garden`} className="w-full">
        <defs>
          <pattern id="turf" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="9" stroke="var(--onr-nature-green)" strokeOpacity="0.35" strokeWidth="1" />
          </pattern>
        </defs>
        <rect x="0" y="0" width={W} height={H} fill="var(--onr-light-green)" stroke="var(--onr-deep-blue)" strokeWidth="1.4" />
        <rect x="0" y="0" width={W} height={H} fill="url(#turf)" />
        {[[190, 70], [410, 130], [360, 360], [210, 380], [440, 280]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="26" fill="var(--onr-nature-green)" fillOpacity="0.45" />
            <circle cx={x} cy={y} r="2" fill="var(--onr-deep-blue)" />
          </g>
        ))}
        <ellipse cx="330" cy="250" rx="46" ry="26" fill="#cfdcd8" stroke="var(--onr-deep-blue)" strokeWidth="1" />
        <rect x={hx} y={hy} width={houseW} height={houseH} fill="var(--onr-white)" stroke="var(--onr-deep-blue)" strokeWidth="1.6" />
        <text x={hx + houseW / 2} y={hy + houseH / 2 - 4} textAnchor="middle" fontSize="30" fill="var(--onr-deep-blue)" fontFamily="var(--font-display), Georgia, serif">
          {house}
        </text>
        <text x={hx + houseW / 2} y={hy + houseH / 2 + 16} textAnchor="middle" fontSize="10" letterSpacing="2" fill="var(--onr-secondary-text)">
          SQ. YD · HOUSE
        </text>
        <text x="300" y="90" fontSize="30" fill="var(--onr-nature-green)" fontFamily="var(--font-display), Georgia, serif" textAnchor="middle">
          {garden}
        </text>
        <text x="300" y="108" fontSize="10" letterSpacing="2" fill="var(--onr-secondary-text)" textAnchor="middle">
          SQ. YD · GARDEN
        </text>
        {/* dimensions */}
        <g stroke="var(--onr-deep-blue)" strokeWidth="0.8" fill="none">
          <line x1="0" y1={H + 22} x2={W} y2={H + 22} />
          <line x1="0" y1={H + 16} x2="0" y2={H + 28} />
          <line x1={W} y1={H + 16} x2={W} y2={H + 28} />
          <line x1={-22} y1="0" x2={-22} y2={H} />
          <line x1={-28} y1="0" x2={-16} y2="0" />
          <line x1={-28} y1={H} x2={-16} y2={H} />
        </g>
        <text x={W / 2} y={H + 38} textAnchor="middle" fontSize="11" letterSpacing="2" fill="var(--onr-secondary-text)">100 FT</text>
        <text x={-30} y={H / 2} textAnchor="middle" fontSize="11" letterSpacing="2" fill="var(--onr-secondary-text)" transform={`rotate(-90 -30 ${H / 2})`}>90 FT</text>
      </svg>
    </figure>
  );
}
