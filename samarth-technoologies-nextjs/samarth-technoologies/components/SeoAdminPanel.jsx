"use client";

import { useState } from "react";

export default function SeoAdminPanel({ pages, organizationJsonLd }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(JSON.stringify({ pages, organizationJsonLd }, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  function handleDownload() {
    const blob = new Blob([JSON.stringify({ pages, organizationJsonLd }, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "seo-export.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wide text-teal">Internal · Dev Only</p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-ink">SEO Control Panel</h1>
          <p className="mt-1 max-w-xl font-body text-sm text-slate-mid">
            Read-only view of <code>config/seo.config.js</code>. Edit values directly in that file —
            this page exists to review everything at a glance and export it as JSON.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="rounded-full border border-slate-line px-4 py-2 font-body text-sm text-slate-ink hover:bg-paper"
          >
            {copied ? "Copied!" : "Copy JSON"}
          </button>
          <button
            onClick={handleDownload}
            className="rounded-full bg-teal px-4 py-2 font-body text-sm text-paper hover:bg-teal-deep"
          >
            Download JSON
          </button>
        </div>
      </div>

      <div className="mt-8 space-y-4">
        {pages.map((page) => (
          <div key={page.slug} className="rounded-2xl border border-slate-line bg-white p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-mono text-sm font-semibold text-teal">{page.slug}</h2>
              <span className="font-mono text-xs text-slate-mid">{page.canonical}</span>
            </div>
            <dl className="mt-3 grid gap-2 font-body text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs uppercase tracking-wide text-slate-mid/70">Title</dt>
                <dd className="text-slate-ink">{page.title}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-slate-mid/70">OG Title</dt>
                <dd className="text-slate-ink">{page.ogTitle}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs uppercase tracking-wide text-slate-mid/70">Description</dt>
                <dd className="text-slate-ink">{page.description}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs uppercase tracking-wide text-slate-mid/70">Keywords</dt>
                <dd className="text-slate-mid">{page.keywords}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
