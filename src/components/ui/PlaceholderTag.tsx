/** Marks a stand-in picture on a draft case study, so it is never mistaken for the project's own. */
export function PlaceholderTag() {
  return (
    <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-full bg-ivory/90 px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.14em] text-espresso uppercase">
      Placeholder
    </span>
  );
}
