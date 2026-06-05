import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { services as fallbackServices } from "@/data/services";

function buildServicesFromFields(fields = {}) {
  const items = [];

  for (let i = 1; i <= 12; i++) {
    const title = fields[`service_${i}_title`];

    if (!title) continue;

    const slug = fields[`service_${i}_slug`] || "";
    const href = slug ? `/services/${slug}` : "";

    items.push({
      title,
      slug,
      excerpt: fields[`service_${i}_excerpt`] || "",
      icon: fields[`service_${i}_icon_name`] || "check",
      iconPath: fields[`service_${i}_icon_svg_path`] || "",
      href,
      cta: fields[`service_${i}_cta_text`] || "Learn more",
    });
  }

  return items;
}

export default function ServicesSection({ section, limit }) {
  const fields = section?.fields || {};

  const dynamicServices = buildServicesFromFields(fields);

  const servicesList =
    dynamicServices.length > 0 ? dynamicServices : fallbackServices;

  const list = limit ? servicesList.slice(0, limit) : servicesList;

  const sectionData = {
    eyebrow: fields.eyebrow || "What We Do",
    title: fields.title || "Our Staffing Services",
    description:
      fields.description ||
      "From IT support to clinical informatics and virtual assistants, HLX delivers specialized teams tailored to your business.",
    buttonLabel: fields.button_label || "View All Services",
    buttonUrl: fields.button_url || "/services",
  };

  return (
    <section className="bg-slate-50 py-20">
      <Container>
        <SectionHeading
          eyebrow={sectionData.eyebrow}
          title={sectionData.title}
          description={sectionData.description}
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((service, i) => (
            <Card
              key={service.slug || service.title}
              icon={service.icon}
              iconPath={service.iconPath}
              title={service.title}
              description={service.excerpt}
              href={service.href || `/services/${service.slug}`}
              cta={service.cta || "Learn more"}
              index={i + 1}
            />
          ))}
        </div>

        {limit && (
          <div className="mt-12 text-center">
            <Button href={sectionData.buttonUrl} variant="secondary" size="lg">
              {sectionData.buttonLabel}
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
