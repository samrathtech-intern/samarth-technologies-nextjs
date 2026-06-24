import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";
import services from "@/data/services";
import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata("/consultancy-services");

export default function ServicesIndexPage() {
  return (
    <>
      <section className="bg-ink px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-brass">
            Consultancy Services
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold text-paper sm:text-5xl">
            Every certification under one roof
          </h1>
          <p className="mt-5 font-body text-lg text-paper/75">
            Quality, food safety, environment & safety, lab accreditation, turnkey projects and
            training — pick the standard relevant to your business below.
          </p>
        </div>
      </section>

      <section className="bg-paper px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow={`${services.length} Services`} title="Browse by certification" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Not sure which certification you need?" description="Send us a brief description of your business and we'll recommend a starting point." />
    </>
  );
}
