import Link from "next/link";
import SealMark from "./SealMark";
import siteConfig from "@/config/site.config";
import services from "@/data/services";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper/90">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <SealMark className="h-10 w-10 text-brass" />
            <span className="font-display text-xl font-semibold">{siteConfig.shortName}</span>
          </div>
          <p className="mt-4 max-w-sm font-body text-sm leading-relaxed text-paper/70">
            {siteConfig.description}
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-3 font-mono text-xs text-paper/60">
            <div>
              <dt className="uppercase tracking-wide text-paper/40">GST</dt>
              <dd>{siteConfig.credentials.gstNumber}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-wide text-paper/40">PAN</dt>
              <dd>{siteConfig.credentials.panNumber}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-wide text-paper/40">Udyog Aadhar</dt>
              <dd>{siteConfig.credentials.udyogAadhar}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-wide text-paper/40">QCI Membership</dt>
              <dd>{siteConfig.credentials.qciMembership}</dd>
            </div>
          </dl>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-brass">
            Company
          </h3>
          <ul className="mt-4 space-y-2.5 font-body text-sm text-paper/75">
            <li><Link href="/about-us" className="hover:text-paper">About Us</Link></li>
            <li><Link href="/our-team" className="hover:text-paper">Our Team</Link></li>
            <li><Link href="/food-safety" className="hover:text-paper">Food Safety</Link></li>
            <li><Link href="/careers" className="hover:text-paper">Careers</Link></li>
            <li><Link href="/contact-us" className="hover:text-paper">Contact Us</Link></li>
            <li><Link href="/sitemap.xml" className="hover:text-paper">Site Map</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-brass">
            Services
          </h3>
          <ul className="mt-4 space-y-2.5 font-body text-sm text-paper/75">
            {services.slice(0, 7).map((s) => (
              <li key={s.slug}>
                <Link href={`/consultancy-services/${s.slug}`} className="hover:text-paper">
                  {s.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/consultancy-services" className="text-brass hover:text-brass-light">
                View all services →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-brass">
            Reach Us
          </h3>
          <address className="mt-4 space-y-1 font-body text-sm not-italic text-paper/75">
            {siteConfig.contact.addressLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </address>
          <p className="mt-4 font-mono text-sm">
            <a href={`tel:${siteConfig.contact.phoneHref}`} className="hover:text-brass">
              {siteConfig.contact.phoneDisplay}
            </a>
          </p>
          <p className="font-mono text-sm">
            <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-brass">
              {siteConfig.contact.email}
            </a>
          </p>
          <a
            href={siteConfig.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-brass/40 px-4 py-2 font-body text-sm text-brass transition-colors hover:bg-brass hover:text-ink"
          >
            WhatsApp Us
          </a>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-center font-body text-xs text-paper/50 sm:flex-row sm:px-8 sm:text-left">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          {siteConfig.builtWith && <p>Built by {siteConfig.builtWith}</p>}
        </div>
      </div>
    </footer>
  );
}
