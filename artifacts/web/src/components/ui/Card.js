import Link from "next/link";
import Icon from "./Icon";

export default function Card({
  icon,
  iconPath,
  title,
  description,
  href,
  cta = "Learn more",
  index,
}) {
  const inner = (
    <div className="group relative flex h-full flex-col rounded-xl border border-slate-100 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brandred/20 hover:shadow-card-hover">
      <div className="mb-5 flex items-center justify-between">
        <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy-50 text-navy transition-colors duration-300 group-hover:bg-brandred group-hover:text-white">
          <Icon name={icon} path={iconPath} className="h-7 w-7" />
        </span>

        {index != null && (
          <span className="text-3xl font-extrabold text-slate-100 transition-colors duration-300 group-hover:text-brandred/20">
            {String(index).padStart(2, "0")}
          </span>
        )}
      </div>

      <h3 className="text-lg font-bold text-navy">{title}</h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
        {description}
      </p>

      {href && (
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brandred">
          {cta}
          <Icon
            name="arrow"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block h-full">
        {inner}
      </Link>
    );
  }

  return inner;
}
