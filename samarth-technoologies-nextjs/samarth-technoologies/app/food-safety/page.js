import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import services from "@/data/services";
import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata("/food-safety");

const pillars = [
  {
    title: "Hazard control",
    description: "Hazard analysis and critical control points mapped to your actual process flow, not a generic template.",
  },
  {
    title: "Hygiene & prerequisites",
    description: "GHP and GMP form the prerequisite layer beneath HACCP and ISO 22000 — premises, water, pest control and personal hygiene.",
  },
  {
    title: "FSSAI alignment",
    description: "Compliance support aligned with FSSAI Schedule 4, Eat Right Campus, Hygiene Rating and BHOG requirements.",
  },
  {
    title: "Training that sticks",
    description: "FoSTaC-aligned training for catering, bakery, street food, water-based beverages and advanced manufacturing teams.",
  },
];

const relevantServices = services.filter((s) =>
  ["Food Safety", "Quality Management"].includes(s.category)
);

export default function FoodSafetyPage() {
  return (
    <>
      <section className="bg-ink px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-brass">Food Safety</p>
          <h1 className="mt-4 font-display text-4xl font-semibold text-paper sm:text-5xl">
            Safety that survives the audit and the shift change
          </h1>
          <p className="mt-5 font-body text-lg text-paper/75">
            We build food safety systems around how your plant actually runs — hazard control,
            hygiene, documentation and the training to keep it all alive after we leave.
          </p>
        </div>
      </section>

      <section className="bg-paper px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => (
              <div key={p.title} className="rounded-2xl border border-slate-line bg-white p-6">
                <h3 className="font-display text-lg font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-slate-mid">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Related Certifications"
            title="Food safety certifications we support"
          />
          <div className="mt-8 flex flex-wrap gap-3">
            {relevantServices.map((s) => (
              <Link
                key={s.slug}
                href={`/consultancy-services/${s.slug}`}
                className="rounded-full border border-slate-line px-5 py-2.5 font-body text-sm text-slate-ink/85 transition-colors hover:border-teal hover:text-teal"
              >
                {s.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Get a free food-safety compliance check"
        description="Tell us about your facility and we'll point out the highest-priority gaps first."
      />
    </>
  );
}
