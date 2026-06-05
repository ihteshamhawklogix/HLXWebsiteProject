import PageHero from "@/components/sections/PageHero";
import Container from "@/components/ui/Container";
import { siteData } from "@/data/siteData";
import { privacyHero, privacySections } from "@/data/privacy";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Read the HLX Staffing privacy policy to understand how we collect, use, and protect your personal information.",
};

function interpolate(text) {
  return text
    .replace("{email}", siteData.email)
    .replace("{phone}", siteData.phone);
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title={privacyHero.title}
        subtitle={privacyHero.subtitle}
        breadcrumb={[{ label: "Privacy Policy" }]}
      />
      <section className="bg-white py-20">
        <Container className="max-w-3xl">
          <div className="space-y-10">
            {privacySections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-xl font-bold text-navy">{section.heading}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {interpolate(section.body)}
                </p>
              </div>
            ))}
            <p className="border-t border-slate-100 pt-6 text-xs text-slate-400">
              Last updated: {new Date().getFullYear()}. This policy may be updated
              periodically; please review it regularly.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
