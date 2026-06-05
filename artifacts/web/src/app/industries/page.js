import PageHero from "@/components/sections/PageHero";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import CTASection from "@/components/sections/CTASection";
import { industries } from "@/data/industries";

export const metadata = {
  title: "Industries We Serve",
  description:
    "HLX Staffing serves Information Technology, Healthcare, Finance, E-Commerce, Customer Service, and Logistics with world-class offshore remote staffing solutions.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        title="Industries We Serve"
        subtitle="We help you discover opportunities you may never have imagined and achieve results that bridge what is with what can be."
        breadcrumb={[{ label: "Business with us" }]}
      />
      <section className="bg-white py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <Card
                key={industry.slug}
                icon={industry.icon}
                title={industry.title}
                description={industry.excerpt}
                href={`/industries/${industry.slug}`}
                cta="Explore industry"
              />
            ))}
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
