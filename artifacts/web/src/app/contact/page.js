import PageHeader from "@/components/PageHeader";
import Button from "@/components/Button";

export const metadata = {
  title: "Contact",
  description: "Get in touch with our sample company.",
};

const details = [
  { label: "Email", value: "hello@example.com" },
  { label: "Phone", value: "+1 (555) 000-0000" },
  { label: "Address", value: "123 Placeholder St, Sample City" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        description="This is a placeholder Contact page. The form below is for layout only and does not submit anywhere yet."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                We would love to hear from you
              </h2>
              <p className="mt-3 text-slate-600">
                Placeholder copy inviting visitors to reach out. Replace it with
                your real contact message.
              </p>
              <dl className="mt-8 space-y-6">
                {details.map((detail) => (
                  <div key={detail.label}>
                    <dt className="text-sm font-semibold uppercase tracking-wide text-brand-600">
                      {detail.label}
                    </dt>
                    <dd className="mt-1 text-slate-700">{detail.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <form className="rounded-2xl border border-slate-200 p-8">
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="How can we help?"
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>
                <Button type="submit" className="w-full" size="lg">
                  Send message
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
