import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { hero as fallbackHero } from "@/data/home";

function safeJsonParse(value, fallback = []) {
  if (!value) return fallback;

  try {
    if (Array.isArray(value) || typeof value === "object") {
      return value;
    }

    return JSON.parse(value);
  } catch (error) {
    return fallback;
  }
}

export default function HeroSection({ section }) {
  const fields = section?.fields || {};

  const hero = {
    eyebrow: fields.eyebrow || fallbackHero.eyebrow,
    titleTop: fields.title_top || fallbackHero.titleTop,
    titleHighlight: fields.title_highlight || fallbackHero.titleHighlight,
    description: fields.description || fallbackHero.description,

    highlights: safeJsonParse(fields.highlights_json, fallbackHero.highlights),

    primaryCta: {
      label: fields.primary_cta_label || fallbackHero.primaryCta.label,
      href: fields.primary_cta_url || fallbackHero.primaryCta.href,
    },

    secondaryCta: {
      label: fields.secondary_cta_label || fallbackHero.secondaryCta.label,
      href: fields.secondary_cta_url || fallbackHero.secondaryCta.href,
    },

    stats: safeJsonParse(fields.stats_json, fallbackHero.stats),
  };

  return (
    <section className="relative overflow-hidden bg-navy-gradient">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 top-0 h-[28rem] w-[28rem] rounded-full bg-brandred/25 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-[28rem] w-[28rem] rounded-full bg-gold/20 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <Container className="relative grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold">
            {hero.eyebrow}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            {hero.titleTop}
            <span className="block text-gold">{hero.titleHighlight}</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-100">
            {hero.description}
          </p>

          {hero.highlights?.length > 0 && (
            <ul className="mt-8 space-y-3">
              {hero.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm text-white"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brandred">
                    <Icon
                      name="check"
                      className="h-3.5 w-3.5"
                      strokeWidth={2.5}
                    />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-9 flex flex-wrap gap-4">
            <Button href={hero.primaryCta.href} variant="primary" size="lg">
              {hero.primaryCta.label}
            </Button>

            <Button href={hero.secondaryCta.href} variant="outline" size="lg">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        {hero.stats?.length > 0 && (
          <div className="relative animate-fade-up lg:justify-self-end">
            <div className="grid grid-cols-2 gap-4">
              {hero.stats.map((stat, i) => (
                <div
                  key={`${stat.value}-${stat.label}`}
                  className={`rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm ${
                    i % 2 === 1 ? "translate-y-6" : ""
                  }`}
                >
                  <p className="text-3xl font-extrabold text-gold">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-navy-100">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
