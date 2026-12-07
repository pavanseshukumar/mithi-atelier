/**
 * An original wall elevation of a neo-classical living room: panelled walls,
 * an arched niche holding a Pichwai-style painting, a console, pendants,
 * a lounge chair and a plant.
 */
export function Elevation({ className, title = "Elevation drawing of a living-room wall" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 640 430" className={`drawing ${className ?? ""}`} role="img" aria-label={title}>
      {/* structure */}
      <path className="ln ln-wall" d="M20 40 H620" />
      <path className="ln ln-fine" d="M20 50 H620 M20 56 H620" />
      <path className="ln ln-wall" d="M20 380 H620" />
      <path className="ln ln-fine" d="M20 368 H620" />

      {/* panels */}
      <rect className="ln ln-fine" x="40" y="80" width="110" height="110" />
      <rect className="ln ln-dim" x="48" y="88" width="94" height="94" />
      <rect className="ln ln-fine" x="40" y="210" width="110" height="140" />
      <rect className="ln ln-dim" x="48" y="218" width="94" height="124" />
      <rect className="ln ln-fine" x="490" y="80" width="110" height="110" />
      <rect className="ln ln-dim" x="498" y="88" width="94" height="94" />
      <rect className="ln ln-fine" x="490" y="210" width="110" height="140" />
      <rect className="ln ln-dim" x="498" y="218" width="94" height="124" />

      {/* arched niche */}
      <path className="ln ln-wall" d="M220 368 V170 A100 100 0 0 1 420 170 V368" />
      <path className="ln ln-fine" d="M232 368 V170 A88 88 0 0 1 408 170 V368" />

      {/* Pichwai-style painting */}
      <rect className="ln" x="262" y="112" width="116" height="152" />
      <rect className="ln ln-fine" x="270" y="120" width="100" height="136" />
      <circle className="ln ln-fine" cx="320" cy="168" r="22" />
      <path className="ln ln-fine" d="M320 150 Q311 168 320 186 Q329 168 320 150" />
      <path className="ln ln-fine" d="M302 168 Q320 159 338 168 Q320 177 302 168" />
      <circle className="ln ln-dim" cx="290" cy="138" r="6" />
      <circle className="ln ln-dim" cx="350" cy="138" r="6" />
      <path className="ln ln-fine" d="M276 236 Q290 224 304 236 T332 236 T360 236" />
      <path className="ln ln-dim" d="M288 236 Q284 220 292 212 Q300 220 296 236 M340 236 Q336 220 344 212 Q352 220 348 236" />

      {/* console */}
      <path className="ln" d="M238 290 H402" />
      <path className="ln" d="M250 290 V368 M390 290 V368" />
      <path className="ln ln-fine" d="M250 330 H390" />
      <path className="ln ln-fine" d="M270 290 C262 274 262 264 272 254 H284 C294 264 294 274 286 290" />
      <path className="ln ln-dim" d="M278 254 C276 236 270 222 260 212 M279 252 C285 234 295 224 305 218" />
      <ellipse className="ln ln-fine" cx="360" cy="284" rx="20" ry="6" />

      {/* pendants */}
      <path className="ln ln-fine" d="M185 56 V118 M455 56 V118" />
      <path className="ln" d="M169 140 Q185 112 201 140 Z" />
      <path className="ln" d="M439 140 Q455 112 471 140 Z" />

      {/* lounge chair */}
      <path className="ln" d="M505 300 V252 Q505 238 520 238 H585 Q600 238 600 252 V300" />
      <path className="ln" d="M495 300 H610 V330 H495 Z" />
      <path className="ln ln-fine" d="M505 330 V368 M600 330 V368" />

      {/* plant */}
      <path className="ln" d="M70 368 L64 322 H116 L110 368" />
      <path className="ln ln-fine" d="M90 322 C80 284 62 262 50 252 M90 322 C96 276 110 254 132 244 M90 322 C88 292 92 262 93 232 M90 322 C72 304 56 302 44 304" />

      {/* dimensions & annotation */}
      <path className="ln ln-dim" d="M628 40 V380 M622 40 H634 M622 380 H634" />
      <path className="ln ln-dim" d="M220 400 H420 M220 394 V406 M420 394 V406" />
      <g className="txt">
        <text x="320" y="420" textAnchor="middle">2 000</text>
        <text x="20" y="420">Elevation A · Living</text>
        <text x="636" y="214" textAnchor="middle" transform="rotate(90 636 214)">3 000</text>
      </g>
    </svg>
  );
}
