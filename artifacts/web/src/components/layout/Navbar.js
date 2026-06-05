"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/ui/Logo";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import TopBar from "./TopBar";
import { mainNav } from "@/data/navigation";

function Chevron({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function DesktopItem({ item, pathname }) {
  const active =
    pathname === item.href ||
    (item.href !== "/" && pathname.startsWith(item.href));

  if (!item.children) {
    return (
      <Link
        href={item.href}
        className={`px-3 py-2 text-sm font-semibold transition-colors hover:text-gold ${
          active ? "text-gold" : "text-white"
        }`}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className="group relative">
      <Link
        href={item.href}
        className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold transition-colors hover:text-gold ${
          active ? "text-gold" : "text-white"
        }`}
      >
        {item.label}
        <Chevron className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
      </Link>
      <div className="invisible absolute left-0 top-full z-50 w-64 translate-y-2 rounded-xl border border-slate-100 bg-white p-2 opacity-0 shadow-card-hover transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        {item.children.map((child) => (
          <Link
            key={child.href}
            href={child.href}
            className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-navy transition-colors hover:bg-navy-50 hover:text-brandred"
          >
            {child.label}
            <Icon name="arrow" className="h-3.5 w-3.5 opacity-0 transition-opacity hover:opacity-100" />
          </Link>
        ))}
      </div>
    </div>
  );
}

function MobileItem({ item, onNavigate }) {
  const [open, setOpen] = useState(false);

  if (!item.children) {
    return (
      <Link
        href={item.href}
        onClick={onNavigate}
        className="block border-b border-navy-700 py-3 font-semibold text-white"
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className="border-b border-navy-700">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-3 font-semibold text-white"
        aria-expanded={open}
      >
        {item.label}
        <Chevron className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="pb-2 pl-3">
          {item.children.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              onClick={onNavigate}
              className="block py-2 text-sm text-navy-100 transition-colors hover:text-gold"
            >
              {child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 shadow-sm">
      <TopBar />

      {/* Mobile logo bar */}
      <div className="flex items-center justify-between bg-white px-4 py-3 lg:hidden">
        <Logo />
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-navy"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Desktop nav bar */}
      <nav className="bg-navy-gradient">
        <div className="container hidden items-center justify-between lg:flex">
          <div className="flex items-center">
            {mainNav.map((item) => (
              <DesktopItem key={item.label} item={item} pathname={pathname} />
            ))}
          </div>
          <Button href="/contact-us" variant="gold" size="sm">
            Get a Free Consultation
          </Button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      {mobileOpen && (
        <div className="bg-navy-gradient px-4 pb-6 lg:hidden">
          <div className="divide-y divide-navy-700">
            {mainNav.map((item) => (
              <MobileItem
                key={item.label}
                item={item}
                onNavigate={() => setMobileOpen(false)}
              />
            ))}
          </div>
          <div className="mt-5 flex flex-col gap-3">
            <Button href="/about-us" variant="outline" size="sm" onClick={() => setMobileOpen(false)}>
              Explore More
            </Button>
            <Button href="/contact-us" variant="primary" size="sm" onClick={() => setMobileOpen(false)}>
              Become Our Client
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
