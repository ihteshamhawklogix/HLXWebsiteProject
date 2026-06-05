import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import StatsSection from "@/components/sections/StatsSection";
import WhyChooseSection from "@/components/sections/WhyChooseSection";
import IndustriesSection from "@/components/sections/IndustriesSection";
import CertificationsSection from "@/components/sections/CertificationsSection";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";

export const metadata = {
  title: "Elite Global Staffing Solutions",
  description:
    "HLX Staffing connects your business with exceptional offshore remote talent across IT, healthcare, finance, e-commerce, and customer service. Global reach, local expertise.",
};

const HOME_PAGE_API =
  "https://new.preventi.ai/wp-json/wp/v2/pages?slug=home&_fields=id,slug,title,headless_sections";

async function getHomePageData() {
  try {
    const res = await fetch(HOME_PAGE_API, {
      cache: "no-store",
    });

    if (!res.ok) {
      return null;
    }

    const data = await res.json();

    return Array.isArray(data) ? data[0] : data;
  } catch (error) {
    return null;
  }
}

function getSection(pageData, sectionKey) {
  return pageData?.headless_sections?.find(
    (section) => section.section_key === sectionKey,
  );
}

export default async function HomePage() {
  const pageData = await getHomePageData();

  const heroSection = getSection(pageData, "hero_section");
  const servicesSection = getSection(pageData, "services_section");

  return (
    <>
      <HeroSection section={heroSection} />
      <ServicesSection section={servicesSection} limit={6} />

      <StatsSection />
      <WhyChooseSection />
      <IndustriesSection />
      <CertificationsSection />
      <FAQSection limit={6} />
      <CTASection />
    </>
  );
}
