/**
 * The atelier's jaali: one square tile of a carved stone screen, an eight-
 * pointed star at its centre and a diamond at each corner (the corners of four
 * tiles meet into a whole diamond). Used as a CSS mask, the stone is opaque and
 * the star and diamonds are open, so whatever lies behind shows through.
 */
const round = (n: number) => Math.round(n * 100) / 100;

function star(cx: number, cy: number, outer: number, inner: number, points = 8) {
  const d: string[] = [];
  for (let k = 0; k < points * 2; k++) {
    const a = (Math.PI / points) * k - Math.PI / 2;
    const r = k % 2 === 0 ? outer : inner;
    d.push(`${k === 0 ? "M" : "L"}${round(cx + r * Math.cos(a))} ${round(cy + r * Math.sin(a))}`);
  }
  return d.join(" ") + "Z";
}

const diamond = (cx: number, cy: number, r: number) => `M${cx} ${cy - r} L${cx + r} ${cy} L${cx} ${cy + r} L${cx - r} ${cy}Z`;

/** Star outline for drawings and decoration (viewBox 0 0 100 100). */
export const jaaliStar = star(50, 50, 41, 31);
export const jaaliCorners = [diamond(0, 0, 13), diamond(100, 0, 13), diamond(0, 100, 13), diamond(100, 100, 13)];

const tile = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><path fill-rule='evenodd' fill='black' d='M0 0H100V100H0Z ${jaaliStar} ${jaaliCorners.join(" ")}'/></svg>`;

/** A CSS url() for mask-image: stone opaque, openings transparent. */
export const jaaliMask = `url("data:image/svg+xml,${encodeURIComponent(tile)}")`;
