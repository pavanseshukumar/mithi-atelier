import { sitePicture } from "@/lib/server/pictures";
import { CtaDoorway } from "./CtaDoorway";

/** The doorway that closes each page, with the owner's picture in it. */
export async function ClosingDoorway({ href }: { href?: string }) {
  return <CtaDoorway href={href} picture={await sitePicture("closing")} />;
}
