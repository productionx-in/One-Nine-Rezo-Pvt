"use client";

import { InquiryButton } from "@/components/public/InquiryProvider";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { GlobalSettings } from "@/types/cms";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  settings: GlobalSettings;
}

export function Navbar({ settings }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const cta = settings.header_ctas?.primary;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors ${
        scrolled ? "border-[var(--onr-hairline)] bg-[var(--onr-white)]/95" : "border-transparent bg-[var(--onr-white)]/80"
      }`}
    >
      <div className="mx-auto flex max-w-[84rem] items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-12">
        <Link href="/" className="shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--onr-deep-blue)]" aria-label={`${settings.company_name} home`}>
          <BrandLogo src={settings.logo_light_url} alt={settings.company_name} />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {settings.navigation.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              className="text-[14px] font-medium text-[var(--onr-dark-text)]/80 transition-colors hover:text-[var(--onr-deep-blue)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 lg:block">
          {cta?.label && (
            <InquiryButton type="nandana" className="btn btn-solid !py-2.5 !text-[13.5px]">
              {cta.label}
            </InquiryButton>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((p) => !p)}
          className="inline-flex items-center justify-center p-2 text-[var(--onr-dark-text)] lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" strokeWidth={1.4} /> : <Menu className="h-6 w-6" strokeWidth={1.4} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--onr-hairline)] bg-[var(--onr-white)] px-5 pb-7 pt-4 lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {settings.navigation.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-heading border-b border-[var(--onr-hairline)] py-3.5 text-2xl text-[var(--onr-dark-text)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          {cta?.label && (
            <InquiryButton type="nandana" onClick={() => setMobileOpen(false)} className="btn btn-solid mt-6 w-full">
              {cta.label}
            </InquiryButton>
          )}
        </div>
      )}
    </header>
  );
}
