export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  as: TitleTag = "h2",
  className = "",
}) {
  const alignment = align === "left" ? "text-left" : "text-center mx-auto";
  return (
    <div
      className={`max-w-3xl ${alignment} ${className}`}
    >
      {eyebrow && (
        <span className={`eyebrow ${light ? "text-gold" : ""}`}>{eyebrow}</span>
      )}
      <TitleTag
        className={`mt-3 text-3xl sm:text-4xl ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </TitleTag>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? "text-navy-100" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
      <span
        className={`mt-5 block h-1 w-16 rounded-full bg-brandred ${
          align === "left" ? "" : "mx-auto"
        }`}
      />
    </div>
  );
}
