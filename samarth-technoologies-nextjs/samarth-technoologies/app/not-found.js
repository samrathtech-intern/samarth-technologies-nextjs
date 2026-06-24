import Link from "next/link";
import SealMark from "@/components/SealMark";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center bg-paper px-5 text-center">
      <SealMark className="h-16 w-16 text-slate-line" />
      <h1 className="mt-6 font-display text-3xl font-semibold text-ink">Page not found</h1>
      <p className="mt-2 max-w-md font-body text-sm text-slate-mid">
        The page you&apos;re looking for doesn&apos;t exist or may have moved. Try one of the links below.
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="rounded-full bg-teal px-5 py-2.5 font-body text-sm font-semibold text-paper">
          Go Home
        </Link>
        <Link
          href="/consultancy-services"
          className="rounded-full border border-slate-line px-5 py-2.5 font-body text-sm font-semibold text-slate-ink"
        >
          View Services
        </Link>
      </div>
    </section>
  );
}
