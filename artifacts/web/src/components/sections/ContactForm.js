"use client";

import { useState } from "react";

const initialState = { name: "", email: "", company: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // Static demo submit. Headless-ready: wire to a Forms / CRM API later.
    setSubmitted(true);
    setForm(initialState);
  };

  const field =
    "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-navy outline-none transition-colors placeholder:text-slate-400 focus:border-brandred focus:ring-2 focus:ring-brandred/20";

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-card">
      <h3 className="text-2xl font-bold text-navy">Get Ready To Start?</h3>
      <p className="mt-2 text-sm text-slate-600">
        Tell us about your staffing needs and our team will get back to you
        within one business day.
      </p>

      {submitted && (
        <div className="mt-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          Thank you! Your message has been received. We&apos;ll be in touch shortly.
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              maxLength={30}
              value={form.name}
              onChange={handleChange}
              placeholder="Jane Doe"
              className={field}
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              maxLength={50}
              value={form.email}
              onChange={handleChange}
              placeholder="jane@company.com"
              className={field}
            />
          </div>
        </div>
        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-navy">
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            maxLength={50}
            value={form.company}
            onChange={handleChange}
            placeholder="Company name"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy">
            How can we help?
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            maxLength={200}
            value={form.message}
            onChange={handleChange}
            placeholder="Tell us about the roles or teams you're looking to build..."
            className={field}
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-md bg-brandred px-6 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brandred-600"
        >
          Become a Client
        </button>
      </form>
    </div>
  );
}
