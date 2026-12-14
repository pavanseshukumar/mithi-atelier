/**
 * Pictures kept in Google Drive and shown by their link. Google converts and resizes them at this address;
 * it answers only for files shared as "Anyone with the link".
 */
export const driveUrl = (id: string, width = 2400) => `https://lh3.googleusercontent.com/d/${id}=w${width}`;

const ID = /^[\w-]{20,100}$/;
export const isDriveId = (id: string) => ID.test(id);

/** The file's id from any form of Drive link, or what is wrong with it. */
export function readDriveLink(link: string): { id: string } | { problem: string } {
  const s = link.trim();
  if (!s) return { problem: "Paste the picture's Google Drive link." };
  if (isDriveId(s)) return { id: s };
  let url: URL;
  try {
    url = new URL(/^https?:/i.test(s) ? s : `https://${s}`);
  } catch {
    return { problem: "That doesn't look like a link." };
  }
  if (!/(^|\.)(google|googleusercontent)\.com$/.test(url.hostname)) return { problem: "That is not a Google Drive link. In Drive: right-click the picture → Share → Copy link." };
  if (/\/folders\//.test(url.pathname)) return { problem: "That link is for a folder. Open the folder and copy the link of the picture itself." };
  const id = url.pathname.match(/\/d\/([\w-]+)/)?.[1] ?? url.searchParams.get("id") ?? "";
  return isDriveId(id) ? { id } : { problem: "No picture was found in that link. In Drive: right-click the picture → Share → Copy link." };
}
