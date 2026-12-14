import Image from "next/image";

/**
 * The atelier's logo: public/logo-mark.png, trimmed from the original public/logo.png. Give it a height;
 * the width follows. Its browns are lost on a dark ground, so there it needs something light behind it.
 */
export function Logo({ className, eager }: { className?: string; eager?: boolean }) {
  return <Image src="/logo-mark.png" alt="" width={531} height={720} sizes="96px" loading={eager ? "eager" : "lazy"} className={className} />;
}
