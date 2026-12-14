export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "March 2027" for a stored "2027-03"; anything else is shown as it is. */
export function monthName(v: string): string {
  const m = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(v);
  return m ? `${MONTHS[Number(m[2]) - 1]} ${m[1]}` : v;
}
