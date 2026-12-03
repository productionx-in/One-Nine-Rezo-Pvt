"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { GlobalSettings } from "@/types/cms";

interface NavbarProps {
  settings: GlobalSettings;
}

export function Navbar({ settings }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3 focus:outline-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={settings.logo_light_url || "/images/logo-onr-light.svg"}
            alt={settings.company_name}
            className="h-9 w-auto object-contain xl:h-10"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary Navigation">
          {settings.navigation.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              className="whitespace-nowrap text-[13px] font-medium text-[var(--onr-dark-text)] transition-colors hover:text-[var(--onr-deep-blue)] xl:text-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden shrink-0 items-center gap-2.5 xl:flex">
          {settings.header_ctas?.secondary?.label && (
            <Link
              href={settings.header_ctas.secondary.href || "/projects"}
              className="whitespace-nowrap rounded-sm border border-[var(--onr-deep-blue)]/25 px-3.5 py-2 text-[13px] font-medium text-[var(--onr-deep-blue)] transition-colors hover:bg-[var(--onr-light-blue)] xl:px-4 xl:text-sm"
            >
              {settings.header_ctas.secondary.label}
            </Link>
          )}
          {settings.header_ctas?.primary?.label && (
            <Link
              href={settings.header_ctas.primary.href || "/landowners"}
              className="whitespace-nowrap rounded-sm bg-[var(--onr-deep-blue)] px-3.5 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#1c4362] xl:px-4 xl:text-sm"
            >
              {settings.header_ctas.primary.label}
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-sm p-2 text-[var(--onr-dark-text)] hover:bg-slate-100 xl:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-5 xl:hidden">
          <nav className="flex flex-col space-y-3" aria-label="Mobile Navigation">
            {settings.navigation.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-base font-medium text-[var(--onr-dark-text)] hover:text-[var(--onr-deep-blue)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-5 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
            {settings.header_ctas?.secondary?.label && (
              <Link
                href={settings.header_ctas.secondary.href || "/projects"}
                onClick={() => setMobileOpen(false)}
                className="w-full rounded-sm border border-[var(--onr-deep-blue)]/25 px-4 py-2.5 text-center text-sm font-medium text-[var(--onr-deep-blue)]"
              >
                {settings.header_ctas.secondary.label}
              </Link>
            )}
            {settings.header_ctas?.primary?.label && (
              <Link
                href={settings.header_ctas.primary.href || "/landowners"}
                onClick={() => setMobileOpen(false)}
                className="w-full rounded-sm bg-[var(--onr-deep-blue)] px-4 py-2.5 text-center text-sm font-medium text-white"
              >
                {settings.header_ctas.primary.label}
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
