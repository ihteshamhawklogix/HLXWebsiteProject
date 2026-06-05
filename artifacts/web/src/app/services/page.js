import PageHeader from "@/components/PageHeader";
import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "Services",
  description: "Explore the services offered by our sample company.",
};

const services = [
  {
    title: "Consulting",
    description:
      "Placeholder description of a service you offer. Keep it short and clear.",
  },
  {
    title: "Development",
    description:
      "Placeholder description of a service you offer. Keep it short and clear.",
  },
  {
    title: "Design",
    description:
      "Placeholder description of a service you offer. Keep it short and clear.",
  },
  {
    title: "Support",
    description:
      "Placeholder description of a service you offer. Keep it short and clear.",
  },
  {
    title: "Strategy",
    description:
      "Placeholder description of a service you offer. Keep it short and clear.",
  },
  {
    title: "Analytics",
    description:
      "Placeholder description of a service you offer. Keep it short and clear.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="What we can do for you"
        description="This is a placeholder Services page. Replace these cards with the real services you provide."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="rounded-2xl border border-slate-200 p-8 transition-shadow hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-sm font-bold text-brand-600">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-6 text-lg font-semibold text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-slate-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionHeader
            eyebrow="How it works"
            title="A simple, three-step process"
            description="Placeholder copy describing how customers work with you from start to finish."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {["Discover", "Build", "Launch"].map((step, index) => (
              <div key={step} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-lg font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {step}
                </h3>
                <p className="mt-2 text-slate-600">
                  Placeholder description of this step in the process.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Not sure where to start?"
        description="Replace this placeholder copy with a prompt to book a call or request a quote."
      />
    </>
  );
}
