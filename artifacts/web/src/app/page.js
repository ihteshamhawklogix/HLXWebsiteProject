import Button from "@/components/Button";
import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";

const features = [
  {
    title: "Fast by default",
    description:
      "Placeholder copy describing a key benefit your customers care about.",
  },
  {
    title: "Built to scale",
    description:
      "Placeholder copy describing how the product grows with your needs.",
  },
  {
    title: "Simple to use",
    description:
      "Placeholder copy describing how easy it is to get up and running.",
  },
];

const stats = [
  { value: "10k+", label: "Happy customers" },
  { value: "99.9%", label: "Uptime" },
  { value: "24/7", label: "Support" },
  { value: "50+", label: "Countries" },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center md:py-28">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
            Welcome to Acme
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
            The modern way to build your business online
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            This is placeholder hero copy for a sample company website. Swap it
            out with your real message whenever you are ready.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/contact" size="lg">
              Get started
            </Button>
            <Button href="/services" variant="outline" size="lg">
              Learn more
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionHeader
            eyebrow="Why us"
            title="Everything you need to get going"
            description="Placeholder section describing the main features of your product or service."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200 p-8 transition-shadow hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-brand-600 md:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-slate-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
