// Primary navigation. Headless-ready: maps to a future "Menus" API.
// Header/Footer menus are kept separate from page section content.

import { services } from "./services";
import { industries } from "./industries";

export const mainNav = [
  {
    label: "Company",
    href: "/about-us",
    children: [
      { label: "About Us", href: "/about-us" },
      { label: "Why Choose Us", href: "/about-us#why-choose" },
      { label: "Our Leadership", href: "/about-us#leadership" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    label: "Our Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      ...services.map((service) => ({
        label: service.title,
        href: `/services/${service.slug}`,
      })),
    ],
  },
  {
    label: "Business with us",
    href: "/industries",
    children: [
      { label: "Industries We Serve", href: "/industries" },
      ...industries.map((industry) => ({
        label: industry.title,
        href: `/industries/${industry.slug}`,
      })),
      { label: "Become Our Client", href: "/contact-us" },
    ],
  },
  {
    label: "Build your career",
    href: "/careers",
    children: [
      { label: "Careers at HLX", href: "/careers" },
      { label: "Why Work With Us", href: "/careers#why-work" },
      { label: "Apply Now", href: "/careers#apply" },
    ],
  },
];

export const footerNav = {
  company: {
    title: "Company",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "FAQ", href: "/faq" },
      { label: "Careers", href: "/careers" },
      { label: "Contact Us", href: "/contact-us" },
      { label: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
  services: {
    title: "Our Services",
    links: services
      .slice(0, 6)
      .map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
  },
  industries: {
    title: "Industries",
    links: industries.map((i) => ({
      label: i.title,
      href: `/industries/${i.slug}`,
    })),
  },
};
