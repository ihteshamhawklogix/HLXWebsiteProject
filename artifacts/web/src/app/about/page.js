import PageHeader from "@/components/PageHeader";
import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "About",
  description: "Learn more about our sample company.",
};

const values = [
  {
    title: "Our mission",
    description:
      "Placeholder text describing what the company aims to achieve for its customers.",
  },
  {
    title: "Our vision",
    description:
      "Placeholder text describing where the company is headed in the long term.",
  },
  {
    title: "Our values",
    description:
      "Placeholder text describing the principles that guide the team every day.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A little bit about Acme"
        description="This is a placeholder About page for a sample company website. Replace the content with your real story."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <SectionHeader
                align="left"
                eyebrow="Who we are"
                title="Built by a small team that cares"
                description="Placeholder paragraph introducing the company. Talk about how it started, who it serves, and what makes it different."
              />
              <p className="mt-6 text-slate-600">
                More placeholder copy goes here. You can describe your history,
                your team, or your approach. Keep it short and easy to scan.
              </p>
            </div>
            <div className="aspect-video rounded-2xl bg-gradient-to-br from-brand-100 to-brand-300" />
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-8 md:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-slate-200 bg-white p-8"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {value.title}
                </h3>
                <p className="mt-2 text-slate-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want to work with us?"
        description="Replace this placeholder copy with a message inviting people to reach out."
      />
    </>
  );
}
