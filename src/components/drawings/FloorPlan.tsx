/**
 * An original apartment plan, drawn as an architect would: solid walls, one
 * considered piece per room and labels set in clear floor space. Every stroke
 * carries the class "ln" so the blueprint animations can draw it in order;
 * annotation sits in ".txt" groups that fade in after the lines.
 */
export function FloorPlan({ className, title = "Floor plan of a two-bedroom apartment" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 600 440" className={`drawing ${className ?? ""}`} role="img" aria-label={title}>
      {/* dimension lines, with architectural ticks */}
      <path className="ln ln-dim" d="M40 18 H560 M36 22 L44 14 M296 22 L304 14 M556 22 L564 14" />
      <path className="ln ln-dim" d="M18 40 V380 M14 44 L22 36 M14 174 L22 166 M14 384 L22 376" />

      {/* outer walls, open at the entrance and the windows */}
      <path
        className="ln ln-solid"
        d="M40 40 H195 M275 40 H560 V80 M560 190 V300 M560 350 V380 H420 M340 380 H290 M250 380 H40 V330 M40 230 V40"
      />
      {/* windows: a pane drawn across each opening */}
      <path
        className="ln ln-fine"
        d="M195 38 H275 M195 42 H275 M558 80 V190 M562 80 V190 M558 300 V350 M562 300 V350 M340 378 H420 M340 382 H420 M38 230 V330 M42 230 V330"
      />

      {/* interior walls */}
      <path className="ln ln-part" d="M300 40 V186 M300 222 V300 M300 336 V380 M300 230 H476 M510 230 H560 M460 230 V380" />

      {/* doors: leaf and swing */}
      <path className="ln" d="M250 380 V340 M300 222 H336 M300 336 H336 M476 230 V264" />
      <path
        className="ln ln-fine"
        d="M250 340 A40 40 0 0 1 290 380 M336 222 A36 36 0 0 0 300 186 M336 336 A36 36 0 0 0 300 300 M476 264 A34 34 0 0 0 510 230"
      />

      {/* kitchen: an L of counters, a sink, a hob and an island */}
      <path className="ln ln-fine" d="M44 66 H170 M66 66 V150 H44" />
      <rect className="ln ln-fine" x="84" y="49" width="30" height="12" rx="3" />
      <circle className="ln ln-fine" cx="138" cy="55" r="4.5" />
      <circle className="ln ln-fine" cx="154" cy="55" r="4.5" />
      <rect className="ln" x="96" y="112" width="58" height="24" />

      {/* dining: a round table for four */}
      <circle className="ln" cx="235" cy="105" r="24" />
      <rect className="ln ln-fine" x="227" y="66" width="16" height="9" rx="3" />
      <rect className="ln ln-fine" x="227" y="135" width="16" height="9" rx="3" />
      <rect className="ln ln-fine" x="196" y="97" width="9" height="16" rx="3" />
      <rect className="ln ln-fine" x="265" y="97" width="9" height="16" rx="3" />

      {/* living: sofa, low table and an armchair on a rug */}
      <rect className="ln ln-dim" x="78" y="218" width="176" height="104" />
      <rect className="ln" x="70" y="336" width="150" height="36" rx="4" />
      <path className="ln ln-fine" d="M74 362 H216 M120 336 V362 M170 336 V362" />
      <rect className="ln" x="112" y="262" width="84" height="34" rx="17" />
      <rect className="ln" x="214" y="232" width="30" height="30" rx="8" />

      {/* master bedroom: bed, side tables and a wardrobe */}
      <rect className="ln" x="390" y="44" width="90" height="116" rx="3" />
      <rect className="ln ln-fine" x="397" y="51" width="35" height="16" rx="5" />
      <rect className="ln ln-fine" x="438" y="51" width="35" height="16" rx="5" />
      <path className="ln ln-fine" d="M390 86 H480" />
      <rect className="ln ln-fine" x="364" y="46" width="22" height="22" />
      <rect className="ln ln-fine" x="484" y="46" width="22" height="22" />
      <rect className="ln ln-fine" x="350" y="204" width="106" height="22" />
      <path className="ln ln-dim" d="M354 215 H452" />

      {/* study: a desk under the window and a bookcase */}
      <rect className="ln" x="350" y="350" width="80" height="26" />
      <circle className="ln ln-fine" cx="390" cy="334" r="9" />
      <rect className="ln ln-fine" x="436" y="244" width="20" height="76" />

      {/* bath: shower, vanity and WC */}
      <rect className="ln ln-fine" x="515" y="234" width="41" height="50" />
      <circle className="ln ln-dim" cx="535.5" cy="259" r="3" />
      <rect className="ln ln-fine" x="466" y="356" width="50" height="20" />
      <ellipse className="ln ln-fine" cx="491" cy="366" rx="14" ry="6" />
      <rect className="ln ln-fine" x="529" y="362" width="24" height="14" rx="2" />
      <ellipse className="ln ln-fine" cx="541" cy="348" rx="9" ry="12" />

      {/* annotation */}
      <g className="txt">
        <text x="170" y="12" textAnchor="middle">5 200</text>
        <text x="430" y="12" textAnchor="middle">5 200</text>
        <text x="80" y="96">Kitchen</text>
        <text x="235" y="166" textAnchor="middle">Dining</text>
        <text x="166" y="206" textAnchor="middle">Living</text>
        <text x="520" y="196" textAnchor="middle">Master</text>
        <text x="368" y="272" textAnchor="middle">Study</text>
        <text x="488" y="318" textAnchor="middle">Bath</text>
        <text x="40" y="414">Plan · 1:100</text>
      </g>
      <g className="txt">
        <circle className="ln ln-fine" cx="548" cy="410" r="11" />
        <path className="ln ln-fine" d="M548 402 L553 416 L548 413 L543 416 Z" />
      </g>
    </svg>
  );
}
