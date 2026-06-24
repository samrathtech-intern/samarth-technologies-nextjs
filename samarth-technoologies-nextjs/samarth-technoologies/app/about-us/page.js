import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import siteConfig from "@/config/site.config";
import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata("/about-us");

const stats = [
  { label: "Established", value: String(siteConfig.credentials.establishedYear) },
  { label: "Consultants", value: `${siteConfig.credentials.numberOfConsultants}+` },
  { label: "Nature of Business", value: "Service Provider" },
  { label: "QCI Membership", value: siteConfig.credentials.qciMembership },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-brass">About Us</p>
          <h1 className="mt-4 font-display text-4xl font-semibold text-paper sm:text-5xl">
            One consulting firm. Fourteen certifications.
          </h1>
          <p className="mt-5 font-body text-lg text-paper/75">{siteConfig.description}</p>
        </div>
      </section>

      <section className="bg-paper px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-slate-line bg-white p-6 text-center">
              <p className="font-mono text-xs uppercase tracking-wide text-slate-mid">{s.label}</p>
              <p className="mt-2 font-display text-xl font-semibold text-ink">{s.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Our Story"
            title={`Founded by ${siteConfig.founder.name}`}
          />
          <div className="mt-6 space-y-5 font-body text-base leading-relaxed text-slate-ink/85">
            <p>
              {siteConfig.name} is a well-known consulting firm based in Dattawadi, Pune,
              Maharashtra. The company is a member of the Quality Council of India (QCI), under
              membership number {siteConfig.credentials.qciMembership}.
            </p>
            <p>{siteConfig.founder.bio}</p>
          </div>

          <h3 className="mt-10 font-display text-lg font-semibold text-ink">Qualifications</h3>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {siteConfig.founder.qualifications.map((q) => (
              <li
                key={q}
                className="rounded-xl border border-slate-line bg-paper px-4 py-3 font-body text-sm text-slate-ink/85"
              >
                {q}
              </li>
            ))}
          </ul>

          <h3 className="mt-10 font-display text-lg font-semibold text-ink">
            Professional Credentials
          </h3>
          <ul className="mt-4 space-y-2.5">
            {siteConfig.founder.credentials.map((c) => (
              <li key={c} className="flex gap-3 font-body text-sm leading-relaxed text-slate-ink/85">
                <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-brass" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection
        title="Want to verify our credentials?"
        description="Our GST, PAN and Udyog Aadhar details are listed in the footer of every page — reach out any time for documentation."
      />
    </>
  );
}
