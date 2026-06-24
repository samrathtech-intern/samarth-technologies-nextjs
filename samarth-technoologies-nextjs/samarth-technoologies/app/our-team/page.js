import SectionHeading from "@/components/SectionHeading";
import SealMark from "@/components/SealMark";
import CTASection from "@/components/CTASection";
import siteConfig from "@/config/site.config";
import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata("/our-team");

export default function TeamPage() {
  return (
    <>
      <section className="bg-ink px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-brass">Our Team</p>
          <h1 className="mt-4 font-display text-4xl font-semibold text-paper sm:text-5xl">
            The people behind every certificate
          </h1>
        </div>
      </section>

      <section className="bg-paper px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-2xl border border-slate-line bg-white p-8 sm:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal">
                  Founder & Director
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
                  {siteConfig.founder.name}
                </h2>
                <p className="mt-1 font-body text-sm text-slate-mid">
                  Food Technology Consultant · ISO 9001 & ISO 22000 Lead Auditor
                </p>
              </div>
              <SealMark className="h-14 w-14 flex-none text-brass" />
            </div>
            <p className="mt-6 font-body text-sm leading-relaxed text-slate-ink/85">
              {siteConfig.founder.bio}
            </p>
            <h3 className="mt-8 font-display text-base font-semibold text-ink">Credentials</h3>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {siteConfig.founder.credentials.map((c) => (
                <li key={c} className="flex gap-3 font-body text-sm leading-relaxed text-slate-ink/80">
                  <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-brass" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {siteConfig.team
              .filter((member) => member.name !== siteConfig.founder.name)
              .map((member) => (
                <div key={member.name} className="rounded-2xl border border-slate-line bg-white p-7">
                  <SealMark className="h-10 w-10 text-teal" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">{member.name}</h3>
                  <p className="mt-1 font-body text-sm text-slate-mid">{member.role}</p>
                </div>
              ))}
            <div className="rounded-2xl border border-dashed border-slate-line bg-white/60 p-7">
              <SealMark className="h-10 w-10 text-slate-line" />
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                {siteConfig.credentials.numberOfConsultants}+ Consultants
              </h3>
              <p className="mt-1 font-body text-sm text-slate-mid">
                A wider bench of subject-matter consultants supports every engagement across our
                certification domains.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
