import Link from "next/link";
import Logo from "@/components/ui/Logo";
import Icon from "@/components/ui/Icon";
import { siteData } from "@/data/siteData";
import { footerNav } from "@/data/navigation";

function FooterColumn({ column }) {
  return (
    <div>
      <h4 className="text-sm font-bold uppercase tracking-wider text-white">
        {column.title}
      </h4>
      <ul className="mt-4 space-y-2.5">
        {column.links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-navy-100 transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-navy-gradient text-white">
      <div className="container py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-navy-100">
              {siteData.intro}
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <a href={siteData.phoneHref} className="flex items-center gap-3 text-navy-100 transition-colors hover:text-gold">
                <Icon name="phone" className="h-4 w-4 text-gold" />
                {siteData.phone}
              </a>
              <a href={siteData.emailHref} className="flex items-center gap-3 text-navy-100 transition-colors hover:text-gold">
                <Icon name="mail" className="h-4 w-4 text-gold" />
                {siteData.email}
              </a>
              <a
                href={siteData.address.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-navy-100 transition-colors hover:text-gold"
              >
                <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {siteData.address.line1}
                  <br />
                  {siteData.address.line2}
                </span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <FooterColumn column={footerNav.company} />
            <FooterColumn column={footerNav.services} />
            <FooterColumn column={footerNav.industries} />
          </div>
        </div>
      </div>

      <div className="border-t border-navy-700">
        <div className="container flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-xs text-navy-100">
            Copyright © {new Date().getFullYear()} by HLX Staffing. All Rights Reserved.
          </p>
          <div className="flex items-center gap-3">
            {siteData.social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-gold hover:text-navy"
              >
                <Icon name={s.icon} className="h-4 w-4" />
              </a>
            ))}
          </div>
          <Link href="/privacy-policy" className="text-xs text-navy-100 transition-colors hover:text-gold">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
