/**
 * An original wall elevation of a modular kitchen: a tall pantry unit, upper cabinets,
 * a chimney hood over the hob, open shelving, a tiled backsplash, the sink run and
 * drawer bases, with dimensions. Drawn in the same line system as the other sheets.
 */
export function KitchenElevation({ className, title = "Elevation drawing of a modular kitchen wall" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 640 430" className={`drawing ${className ?? ""}`} role="img" aria-label={title}>
      {/* structure: ceiling, floor, skirting */}
      <path className="ln ln-wall" d="M20 40 H620" />
      <path className="ln ln-fine" d="M20 50 H620" />
      <path className="ln ln-wall" d="M20 380 H620" />
      <path className="ln ln-fine" d="M130 370 H600" />

      {/* tall pantry unit */}
      <rect className="ln" x="40" y="62" width="90" height="306" />
      <path className="ln ln-fine" d="M85 62 V368 M40 300 H130" />
      <path className="ln ln-dim" d="M79 170 V200 M91 170 V200 M60 334 H110" />

      {/* upper cabinets, three doors */}
      <rect className="ln" x="150" y="80" width="150" height="100" />
      <path className="ln ln-fine" d="M200 80 V180 M250 80 V180" />
      <path className="ln ln-dim" d="M194 160 V172 M206 160 V172 M244 160 V172" />

      {/* chimney hood over the hob */}
      <path className="ln" d="M356 50 V118 H384 V50" />
      <path className="ln" d="M330 156 L352 118 H388 L410 156 Z" />
      <path className="ln ln-fine" d="M330 162 H410" />

      {/* open shelving with jars, a bowl and a trailing plant */}
      <path className="ln" d="M440 112 H600 M440 166 H600" />
      <path className="ln ln-fine" d="M452 112 V94 Q452 88 458 88 H466 Q472 88 472 94 V112 M480 112 V98 H496 V112" />
      <path className="ln ln-fine" d="M520 112 Q530 98 540 112" />
      <path className="ln ln-fine" d="M556 166 L560 148 H580 L584 166" />
      <path className="ln ln-dim" d="M570 148 C566 134 556 128 548 126 M570 148 C578 132 590 130 598 132 M574 148 C580 170 584 188 582 204" />
      <path className="ln ln-dim" d="M456 166 V146 H476 V166 M462 146 V140 H470 V146" />

      {/* backsplash tiles */}
      <path className="ln ln-dim" d="M130 196 H600 M130 214 H600 M130 232 H600" />
      <path className="ln ln-dim" d="M160 180 V196 M220 180 V196 M280 180 V196 M190 196 V214 M250 196 V214 M310 196 V214 M160 214 V232 M220 214 V232 M280 214 V232 M190 232 V250 M250 232 V250 M310 232 V250 M430 196 V214 M490 196 V214 M550 196 V214 M460 214 V232 M520 214 V232 M580 214 V232 M430 232 V250 M490 232 V250 M550 232 V250" />

      {/* worktop */}
      <path className="ln ln-wall" d="M130 250 H600" />
      <path className="ln ln-fine" d="M130 260 H600" />

      {/* sink and tap */}
      <path className="ln ln-fine" d="M196 250 V256 H264 V250" />
      <path className="ln" d="M230 250 V222 Q230 210 242 210 Q252 210 252 220" />
      <path className="ln ln-dim" d="M222 250 V242 H238 V250" />

      {/* hob */}
      <path className="ln ln-fine" d="M340 250 V244 H400 V250" />
      <ellipse className="ln ln-dim" cx="356" cy="241" rx="9" ry="2.5" />
      <ellipse className="ln ln-dim" cx="384" cy="241" rx="9" ry="2.5" />

      {/* base units: doors under the sink, drawers elsewhere */}
      <path className="ln" d="M130 262 V368 H600 V262" />
      <path className="ln ln-fine" d="M180 262 V368 M280 262 V368 M330 262 V368 M420 262 V368 M510 262 V368" />
      <path className="ln ln-fine" d="M330 296 H420 M330 332 H420 M510 296 H600 M510 332 H600" />
      <path className="ln ln-dim" d="M226 280 V300 M234 280 V300 M360 279 H390 M360 314 H390 M360 350 H390 M540 279 H570 M540 314 H570 M540 350 H570 M145 280 V300 M455 280 V300" />

      {/* dimensions & annotation */}
      <path className="ln ln-dim" d="M628 40 V380 M622 40 H634 M622 380 H634" />
      <path className="ln ln-dim" d="M130 400 H600 M130 394 V406 M600 394 V406" />
      <path className="ln ln-dim" d="M22 250 V380 M16 250 H28" />
      <g className="txt">
        <text x="365" y="420" textAnchor="middle">3 600</text>
        <text x="20" y="420">Elevation B · Kitchen</text>
        <text x="636" y="214" textAnchor="middle" transform="rotate(90 636 214)">3 000</text>
        <text x="14" y="315" textAnchor="middle" transform="rotate(-90 14 315)">900</text>
      </g>
    </svg>
  );
}
