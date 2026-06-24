import Link from "next/link";
import siteConfig from "@/config/site.config";

export default function CTASection({
  title = "Ready to start your certification?",
  description = "Tell us which standard you need and we'll respond with a clear scope and timeline.",
}) {
  return (
    <section className="relative overflow-hidden bg-teal">
      <div className="bg-noise absolute inset-0 opacity-20" />
      <div className="relative mx-auto flex max-w-5xl flex-col items-start gap-6 px-5 py-16 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-semibold text-paper sm:text-3xl">{title}</h2>
          <p className="mt-3 font-body text-paper/80">{description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact-us"
            className="rounded-full bg-brass px-6 py-3 font-body text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            Send Enquiry
          </Link>
          <a
            href={`tel:${siteConfig.contact.phoneHref}`}
            className="rounded-full border border-paper/40 px-6 py-3 font-body text-sm font-semibold text-paper transition-colors hover:bg-paper/10"
          >
            Call {siteConfig.contact.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
