/** Asks for the two emails about a stored enquiry. Nobody waits for them; keepalive lets them finish if the page is closed. */
export function requestMails(id: string | undefined) {
  if (!id) return;
  for (const kind of ["alert", "confirmation"]) {
    fetch(`/api/enquiries/notify?id=${id}&kind=${kind}`, { method: "POST", keepalive: true }).catch(() => {});
  }
}
