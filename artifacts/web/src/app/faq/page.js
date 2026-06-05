import PageHero from "@/components/sections/PageHero";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";

export const metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about HLX Staffing's elite global staffing solutions, quality, security, scalability, and onboarding process.",
};

export default function FAQPage() {
  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about partnering with HLX Staffing for your global talent needs."
        breadcrumb={[{ label: "FAQ" }]}
      />
      <FAQSection />
      <CTASection
        title="Still Have Questions?"
        description="Our team is ready to help you find the perfect staffing solution for your business. Reach out today."
      />
    </>
  );
}
