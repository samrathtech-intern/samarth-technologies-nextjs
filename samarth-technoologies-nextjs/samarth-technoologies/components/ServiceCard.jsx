import Link from "next/link";
import SealMark from "./SealMark";

export default function ServiceCard({ service }) {
  return (
    <Link
      href={`/consultancy-services/${service.slug}`}
      className="group flex flex-col rounded-2xl border border-slate-line bg-white/70 p-6 transition-all hover:-translate-y-1 hover:border-teal/40 hover:shadow-seal"
    >
      <div className="flex items-center justify-between">
        <SealMark className="h-9 w-9 text-teal/80 transition-colors group-hover:text-brass" />
        <span className="font-mono text-[11px] uppercase tracking-wide text-slate-mid/70">
          {service.category}
        </span>
      </div>
      <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-ink">
        {service.name}
      </h3>
      <p className="mt-2 font-body text-sm leading-relaxed text-slate-mid">{service.tagline}</p>
      <span className="mt-5 font-body text-sm font-medium text-teal group-hover:text-brass">
        View details →
      </span>
    </Link>
  );
}
