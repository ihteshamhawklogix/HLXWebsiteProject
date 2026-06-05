import PageHero from "@/components/sections/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";
import WhyChooseSection from "@/components/sections/WhyChooseSection";
import CoreValuesSection from "@/components/sections/CoreValuesSection";
import LeadershipSection from "@/components/sections/LeadershipSection";
import CTASection from "@/components/sections/CTASection";
import { aboutHero, whoWeAre, teamSection } from "@/data/about";

export const metadata = {
  title: "About Us",
  description:
    "Learn about HLX Staffing — a global provider of elite staffing solutions delivering top-quality professional services across IT, healthcare, finance, e-commerce, and customer service.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={aboutHero.title}
        subtitle={aboutHero.subtitle}
        breadcrumb={[{ label: "About Us" }]}
      />

      <section className="bg-white py-20">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow={whoWeAre.eyebrow}
              title={whoWeAre.title}
              align="left"
            />
            <div className="prose-brand mt-6">
              {whoWeAre.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="grid gap-5">
            {whoWeAre.highlights.map((item) => (
              <div key={item.value} className="flex items-center gap-5 rounded-2xl border border-slate-100 bg-slate-50/60 p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brandred text-white">
                  <Icon name="check" className="h-6 w-6" strokeWidth={2.5} />
                </span>
                <div>
                  <p className="text-lg font-bold text-navy">{item.value}</p>
                  <p className="text-sm text-slate-600">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-20">
        <Container>
          <SectionHeading
            eyebrow={teamSection.eyebrow}
            title={teamSection.title}
            description={teamSection.description}
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {teamSection.pillars.map((pillar) => (
              <div key={pillar.title} className="rounded-2xl border border-slate-100 bg-white p-8 shadow-card">
                <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy text-gold">
                  <Icon name={pillar.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{pillar.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CoreValuesSection />
      <WhyChooseSection />
      <LeadershipSection />
      <CTASection />
    </>
  );
}
