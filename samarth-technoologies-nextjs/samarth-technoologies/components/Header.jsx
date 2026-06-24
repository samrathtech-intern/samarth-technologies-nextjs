"use client";

import { useState } from "react";
import Link from "next/link";
import SealMark from "./SealMark";
import siteConfig from "@/config/site.config";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/consultancy-services", label: "Services" },
  { href: "/food-safety", label: "Food Safety" },
  { href: "/our-team", label: "Our Team" },
  { href: "/careers", label: "Careers" },
  { href: "/contact-us", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-line/70 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <SealMark className="h-9 w-9 text-teal" />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-semibold tracking-tight text-ink">
              {siteConfig.shortName}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-mid">
              Est. {siteConfig.credentials.establishedYear} · Pune
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-[15px] text-slate-ink/85 transition-colors hover:text-teal"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${siteConfig.contact.phoneHref}`}
            className="font-mono text-sm text-slate-ink/80 hover:text-teal"
          >
            {siteConfig.contact.phoneDisplay}
          </a>
          <Link
            href="/contact-us"
            className="rounded-full bg-teal px-5 py-2.5 font-body text-sm font-medium text-paper shadow-seal transition-transform hover:-translate-y-0.5 hover:bg-teal-deep"
          >
            Send Enquiry
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-line lg:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation menu"
        >
          <span className="sr-only">Menu</span>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M3 5h14M3 10h14M3 15h14" stroke="#27312F" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-line/70 bg-paper px-5 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-1.5 font-body text-base text-slate-ink"
              >
                {link.label}
              </Link>
            ))}
            <a href={`tel:${siteConfig.contact.phoneHref}`} className="py-1.5 font-mono text-sm text-teal">
              {siteConfig.contact.phoneDisplay}
            </a>
            <Link
              href="/contact-us"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-full bg-teal px-5 py-2.5 text-center font-body text-sm font-medium text-paper"
            >
              Send Enquiry
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
