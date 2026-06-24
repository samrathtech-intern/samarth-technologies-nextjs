import { notFound } from "next/navigation";
import Link from "next/link";
import SealMark from "@/components/SealMark";
import CTASection from "@/components/CTASection";
import services from "@/data/services";
import { buildServiceMetadata } from "@/utils/seo";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return {};
  return buildServiceMetadata(service);
}

export default function ServiceDetailPage({ params }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== service.slug && s.category === service.category).slice(0, 3);

  return (
    <>
      <section className="bg-ink px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <nav className="font-mono text-xs uppercase tracking-wide text-paper/50">
            <Link href="/consultancy-services" className="hover:text-brass">
              Consultancy Services
            </Link>{" "}
            / {service.category}
          </nav>
          <div className="mt-6 flex items-start gap-5">
            <SealMark className="hidden h-14 w-14 flex-none text-brass sm:block" />
            <div>
              <h1 className="font-display text-3xl font-semibold text-paper sm:text-4xl">
                {service.name}
              </h1>
              <p className="mt-3 max-w-2xl font-body text-lg text-paper/75">{service.tagline}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <article className="space-y-5 font-body text-base leading-relaxed text-slate-ink/90">
            {service.body.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </article>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-slate-line bg-white p-6">
              <p className="font-mono text-xs uppercase tracking-wide text-slate-mid">Category</p>
              <p className="mt-1 font-display text-base font-semibold text-ink">{service.category}</p>
            </div>
            <Link
              href="/contact-us"
              className="block rounded-2xl bg-teal px-6 py-5 text-center font-body text-sm font-semibold text-paper transition-colors hover:bg-teal-deep"
            >
              Enquire about this service
            </Link>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-white px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-mid">
              Related services
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/consultancy-services/${r.slug}`}
                  className="rounded-2xl border border-slate-line p-5 transition-colors hover:border-teal/40"
                >
                  <h3 className="font-display text-base font-semibold text-ink">{r.name}</h3>
                  <p className="mt-2 font-body text-sm text-slate-mid">{r.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}
