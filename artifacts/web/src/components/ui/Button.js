import Link from "next/link";

const variants = {
  primary:
    "bg-brandred text-white hover:bg-brandred-600 shadow-sm focus-visible:ring-brandred",
  secondary:
    "bg-navy text-white hover:bg-navy-700 focus-visible:ring-navy",
  gold: "bg-gold text-navy hover:bg-gold-600 focus-visible:ring-gold",
  outline:
    "border-2 border-white/80 text-white hover:bg-white hover:text-navy focus-visible:ring-white",
  "outline-navy":
    "border-2 border-navy text-navy hover:bg-navy hover:text-white focus-visible:ring-navy",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export default function Button({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-md font-semibold uppercase tracking-wide transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
    variants[variant] || variants.primary
  } ${sizes[size] || sizes.md} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
