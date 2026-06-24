import SectionHeading from "@/components/SectionHeading";
import siteConfig from "@/config/site.config";
import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata("/careers");

export default function CareersPage() {
  return (
    <section className="bg-paper px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Careers"
          title="Current openings"
          description="We don't have any open positions listed right now, but we're always glad to hear from food-safety and quality consultants who'd like to work with us."
        />
        <div className="mt-10 rounded-2xl border border-dashed border-slate-line bg-white p-8 text-center">
          <p className="font-body text-sm text-slate-mid">
            Send your CV and a short note about your experience to
          </p>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="mt-2 inline-block font-mono text-base text-teal"
          >
            {siteConfig.contact.email}
          </a>
          <p className="mt-1 font-body text-xs text-slate-mid">
            We&apos;ll reach out when a role matching your background opens up.
          </p>
        </div>
      </div>
    </section>
  );
}
