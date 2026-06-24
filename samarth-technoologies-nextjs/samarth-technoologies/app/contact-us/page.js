import ContactForm from "@/components/ContactForm";
import siteConfig from "@/config/site.config";
import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata("/contact-us");

export default function ContactPage() {
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    siteConfig.contact.mapQuery
  )}`;

  return (
    <section className="bg-paper px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-teal">Contact Us</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
          Tell us what you need certified
        </h1>
        <p className="mt-4 max-w-xl font-body text-base text-slate-mid">
          We typically respond within one business day with a clear scope, timeline and quote.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-8">
            <div className="rounded-2xl border border-slate-line bg-white p-7">
              <h2 className="font-display text-lg font-semibold text-ink">{siteConfig.name}</h2>
              <address className="mt-3 space-y-1 font-body text-sm not-italic text-slate-mid">
                {siteConfig.contact.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>
              <a
                href={mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-body text-sm font-medium text-teal hover:text-brass"
              >
                Open in Google Maps →
              </a>

              <div className="mt-6 space-y-2 border-t border-slate-line pt-5">
                <p className="font-body text-sm text-slate-mid">
                  Call:{" "}
                  <a href={`tel:${siteConfig.contact.phoneHref}`} className="font-mono text-slate-ink">
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </p>
                <p className="font-body text-sm text-slate-mid">
                  Email:{" "}
                  <a href={`mailto:${siteConfig.contact.email}`} className="font-mono text-slate-ink">
                    {siteConfig.contact.email}
                  </a>
                </p>
                <p className="font-body text-sm text-slate-mid">
                  Alt. Email:{" "}
                  <a href={`mailto:${siteConfig.contact.emailAlt}`} className="font-mono text-slate-ink">
                    {siteConfig.contact.emailAlt}
                  </a>
                </p>
              </div>

              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1FA855] px-5 py-2.5 font-body text-sm font-semibold text-white"
              >
                Chat on WhatsApp
              </a>
            </div>

            <div className="rounded-2xl border border-slate-line bg-white p-7">
              <h3 className="font-display text-base font-semibold text-ink">Registered Details</h3>
              <dl className="mt-4 grid grid-cols-2 gap-4 font-mono text-xs text-slate-mid">
                <div>
                  <dt className="uppercase tracking-wide text-slate-mid/70">GST</dt>
                  <dd className="mt-1 text-slate-ink">{siteConfig.credentials.gstNumber}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wide text-slate-mid/70">PAN</dt>
                  <dd className="mt-1 text-slate-ink">{siteConfig.credentials.panNumber}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wide text-slate-mid/70">Udyog Aadhar</dt>
                  <dd className="mt-1 text-slate-ink">{siteConfig.credentials.udyogAadhar}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wide text-slate-mid/70">QCI Membership</dt>
                  <dd className="mt-1 text-slate-ink">{siteConfig.credentials.qciMembership}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-line bg-white p-7 sm:p-9">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
