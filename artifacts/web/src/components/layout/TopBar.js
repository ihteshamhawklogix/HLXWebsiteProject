import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import { siteData } from "@/data/siteData";

export default function TopBar() {
  return (
    <div className="hidden border-b border-slate-100 bg-white lg:block">
      <div className="container flex items-center justify-end gap-8 py-3 text-sm text-slate-600">
        <a
          href={siteData.phoneHref}
          className="flex items-center gap-2 transition-colors hover:text-brandred"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brandred text-white">
            <Icon name="phone" className="h-4 w-4" />
          </span>
          <span className="font-semibold text-navy">{siteData.phone}</span>
        </a>
        <a
          href={siteData.address.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 transition-colors hover:text-brandred"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brandred text-white">
            <Icon name="pin" className="h-4 w-4" />
          </span>
          <span className="leading-tight">
            <span className="block font-semibold text-navy">{siteData.address.line1}</span>
            <span className="block text-xs">{siteData.address.line2}</span>
          </span>
        </a>
        <div className="flex items-center gap-3">
          <Button href="/about-us" variant="outline-navy" size="sm">
            Explore More
          </Button>
          <Button href="/contact-us" variant="primary" size="sm">
            Become Our Client
          </Button>
        </div>
      </div>
    </div>
  );
}
