import Link from "next/link";

export default function NotFound() {
  return (
    <section className="frame flex min-h-[80svh] flex-col justify-center pt-24">
      <h1 className="text-head">This room is empty</h1>
      <p className="mt-6 text-body">
        The page you were looking for isn&apos;t here.{" "}
        <Link href="/" className="link">
          Back to the studio
        </Link>
      </p>
    </section>
  );
}
