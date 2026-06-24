"use client";

import { useState } from "react";
import siteConfig from "@/config/site.config";
import services from "@/data/services";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", message: "" });

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Enquiry: ${form.service || "General"} — ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="font-body text-sm font-medium text-slate-ink">
          Your name
        </label>
        <input
          id="name"
          name="name"
          required
          value={form.name}
          onChange={handleChange}
          className="mt-1.5 w-full rounded-xl border border-slate-line bg-white px-4 py-3 font-body text-sm text-slate-ink outline-none focus:border-teal"
          placeholder="Enter your full name"
        />
      </div>
      <div>
        <label htmlFor="phone" className="font-body text-sm font-medium text-slate-ink">
          Phone number
        </label>
        <input
          id="phone"
          name="phone"
          required
          type="tel"
          value={form.phone}
          onChange={handleChange}
          className="mt-1.5 w-full rounded-xl border border-slate-line bg-white px-4 py-3 font-body text-sm text-slate-ink outline-none focus:border-teal"
          placeholder="+91 98765 43210"
        />
      </div>
      <div>
        <label htmlFor="service" className="font-body text-sm font-medium text-slate-ink">
          Service you need
        </label>
        <select
          id="service"
          name="service"
          required
          value={form.service}
          onChange={handleChange}
          className="mt-1.5 w-full rounded-xl border border-slate-line bg-white px-4 py-3 font-body text-sm text-slate-ink outline-none focus:border-teal"
        >
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message" className="font-body text-sm font-medium text-slate-ink">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          className="mt-1.5 w-full rounded-xl border border-slate-line bg-white px-4 py-3 font-body text-sm text-slate-ink outline-none focus:border-teal"
          placeholder="Tell us briefly about your business and what you need certified."
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-full bg-teal px-6 py-3.5 font-body text-sm font-semibold text-paper transition-colors hover:bg-teal-deep"
      >
        Send Enquiry
      </button>
      <p className="font-body text-xs text-slate-mid">
        Submitting opens your email app with the enquiry pre-filled to{" "}
        {siteConfig.contact.email}. Prefer a faster route? Call or WhatsApp us directly.
      </p>
    </form>
  );
}
