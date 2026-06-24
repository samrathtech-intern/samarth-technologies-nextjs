import Link from "next/link";
import SealMark from "@/components/SealMark";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";
import services from "@/data/services";
import siteConfig from "@/config/site.config";
import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata("/");

const standards = [
  "ISO 9001",
  "ISO 22000",
  "HACCP",
  "GMP",
  "BRC",
  "FSSC 22000",
  "ISO 45001",
  "ISO 17025",
];

const processSteps = [
  {
    step: "01",
    title: "Gap analysis",
    description: "We audit your current practice against the standard you need and tell you exactly what's missing.",
  },
  {
    step: "02",
    title: "Documentation",
    description: "Manuals, procedures, work instructions and formats — written for how your plant actually operates.",
  },
  {
    step: "03",
    title: "Implementation & training",
    description: "We train your team, run internal audits, and fix what surfaces before the real audit does.",
  },
  {
    step: "04",
    title: "Certification support",
    description: "We coordinate with the certification body and stay on the call through to the certificate.",
  },
];

const whyUs = [
  "Crystal-clear, ethical dealings at every stage of the engagement.",
  "Assigned work completed within the promised time frame — no open-ended timelines.",
  "Complete insight into the certificate you need, before you commit to it.",
  "We negotiate with the certification body on your behalf, saving you time and cost.",
];

const industries = [
  "Food Processing",
  "Dairy",
  "Bakery",
  "Cold Chain",
  "Retail & Super Stockists",
  "Exporters",
  "Testing Laboratories",
  "Catering & Cloud Kitchens",
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink">
        <div className="bg-noise absolute inset-0 opacity-20" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-28">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-brass">
              Est. {siteConfig.credentials.establishedYear} · QCI Member · Pune, Maharashtra
            </p>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-paper text-balance sm:text-5xl lg:text-6xl">
              Certification consultancy, built the way an auditor would build it.
            </h1>
            <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-paper/75">
              We take food businesses and manufacturers through ISO, HACCP, GMP, BRC and
              FSSAI-linked certifications — with documentation your team can actually keep using
              after the audit ends.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact-us"
                className="rounded-full bg-brass px-6 py-3 font-body text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                Send Enquiry
              </Link>
              <Link
                href="/consultancy-services"
                className="rounded-full border border-paper/30 px-6 py-3 font-body text-sm font-semibold text-paper transition-colors hover:bg-paper/10"
              >
                View All Services
              </Link>
            </div>

            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-paper/15 pt-6">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wide text-paper/45">Since</dt>
                <dd className="mt-1 font-display text-2xl text-paper">2015</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wide text-paper/45">Consultants</dt>
                <dd className="mt-1 font-display text-2xl text-paper">
                  {siteConfig.credentials.numberOfConsultants}+
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wide text-paper/45">Certifications</dt>
                <dd className="mt-1 font-display text-2xl text-paper">{services.length}</dd>
              </div>
            </dl>
          </div>

          {/* Signature seal motif with orbiting standards */}
          <div className="relative mx-auto flex h-[340px] w-[340px] items-center justify-center sm:h-[420px] sm:w-[420px]">
            <div className="animate-orbit absolute inset-0">
              {standards.map((label, i) => {
                const angle = (i * 360) / standards.length;
                return (
                  <span
                    key={label}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-[11px] uppercase tracking-wide text-brass/90"
                    style={{
                      transform: `rotate(${angle}deg) translate(0, -180px)`,
                    }}
                  >
                    <span className="animate-orbit-counter inline-block">{label}</span>
                  </span>
                );
              })}
            </div>
            <SealMark
              title="Samarth Technoologies certification seal"
              className="animate-stamp-in h-44 w-44 text-brass drop-shadow-[0_0_40px_rgba(194,143,61,0.25)] sm:h-56 sm:w-56"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-paper px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Consultancy Services"
            title="Fourteen certifications. One point of contact."
            description="From quality and food safety to lab accreditation and turnkey plant projects — pick the standard you need below."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/consultancy-services"
              className="inline-flex items-center gap-2 rounded-full border border-teal/30 px-6 py-3 font-body text-sm font-semibold text-teal transition-colors hover:bg-teal hover:text-paper"
            >
              View all {services.length} services →
            </Link>
          </div>
        </div>
      </section>

      {/* About / Director */}
      <section className="bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="rounded-2xl border border-slate-line bg-paper p-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal">Founder & Director</p>
            <h3 className="mt-3 font-display text-2xl font-semibold text-ink">
              {siteConfig.founder.name}
            </h3>
            <p className="mt-4 font-body text-sm leading-relaxed text-slate-mid">
              {siteConfig.founder.bio}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {siteConfig.founder.qualifications.slice(0, 4).map((q) => (
                <li
                  key={q}
                  className="rounded-full border border-slate-line bg-white px-3 py-1 font-mono text-[11px] text-slate-mid"
                >
                  {q}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading
              eyebrow="Why Samarth Technoologies"
              title="We're hired for the audits that come after the certificate."
              description="Our consultants build systems your team keeps using, not paperwork built only to pass one inspection."
            />
            <ul className="mt-8 space-y-4">
              {whyUs.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <SealMark className="mt-0.5 h-5 w-5 flex-none text-brass" title="" />
                  <span className="font-body text-sm leading-relaxed text-slate-ink/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-paper px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="How We Work"
            title="A fixed, four-step path to certification"
            align="center"
            description="Every engagement follows the same disciplined sequence, regardless of which standard you're working toward."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s, idx) => (
              <div key={s.step} className="relative rounded-2xl border border-slate-line bg-white p-6">
                <span className="font-mono text-3xl font-semibold text-slate-line">{s.step}</span>
                <h4 className="mt-3 font-display text-lg font-semibold text-ink">{s.title}</h4>
                <p className="mt-2 font-body text-sm leading-relaxed text-slate-mid">
                  {s.description}
                </p>
                {idx < processSteps.length - 1 && (
                  <span className="absolute -right-3 top-1/2 hidden -translate-y-1/2 font-mono text-slate-line lg:block">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-slate-mid">
            Industries we work with
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {industries.map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-slate-line px-4 py-2 font-body text-sm text-slate-ink/85"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
