import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import { industries } from "@/data/industries";

export default function IndustriesSection() {
  return (
    <section className="bg-white py-20">
      <Container>
        <SectionHeading
          eyebrow="Sectors We Cover"
          title="Industries We Serve"
          description="We help you see the world differently, discover opportunities you may never have imagined, and achieve results that bridge what is with what can be."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
  );
}
