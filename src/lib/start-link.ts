import { enquiryOptions as o } from "@/content/enquiry";

/** Choices made elsewhere on the site, in the enquiry form's own wording. */
export type StartChoices = { style?: string | null; room?: string | null; home?: string | null };

/** The enquiry form's address, carrying the choices made so far. */
export function startHref({ style, room, home }: StartChoices): string {
  const q = new URLSearchParams();
  if (style) q.set("style", style);
  if (room) q.set("room", room);
  if (home) q.set("home", home);
  const s = q.toString();
  return `/start-your-project${s ? `?${s}` : ""}`;
}

/** Keeps only choices the form really offers, since an address can be typed by anyone. */
export function validChoices({ style, room, home }: StartChoices): StartChoices {
  return {
    style: style && o.styles.includes(style) ? style : null,
    room: room && o.rooms.includes(room) ? room : null,
    home: home && o.propertyTypes.includes(home) ? home : null,
  };
}
