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

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection limit={6} />
      <StatsSection />
      <WhyChooseSection />
      <IndustriesSection />
      <CertificationsSection />
      <FAQSection limit={6} />
      <CTASection />
    </>
  );
}
