"use client";

import React, { useState } from "react";
import Link from "next/link";
import { InquiryButton } from "./InquiryProvider";
import { Menu, X } from "lucide-react";
import type { GlobalSettings } from "@/types/cms";
import { BrandLogo } from "./BrandLogo";

export function Navbar({ settings }: { settings: GlobalSettings }) {
  const [open, setOpen] = useState(false);
  const cta = settings.header_ctas?.primary;
  const phone = settings.contact_details.phone;

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--onr-hairline)] bg-[var(--onr-white)]">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label={`${settings.company_name} home`}>
          <BrandLogo src={settings.logo_light_url} alt={settings.company_name} />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {settings.navigation.map((item) => (
            <Link key={item.href + item.label} href={item.href} className="underline-offset-[0.4em] hover:underline">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-5 lg:flex">
          <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="hidden font-semibold tabular-nums xl:block">
            {phone}
          </a>
          {cta?.label && (
            <InquiryButton type="general" className="btn btn-solid">
              {cta.label}
            </InquiryButton>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" strokeWidth={1.6} /> : <Menu className="h-6 w-6" strokeWidth={1.6} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[var(--onr-hairline)] pb-6 lg:hidden">
          <div className="wrap">
            <nav className="flex flex-col" aria-label="Mobile">
              {settings.navigation.map((item) => (
                <Link
                  key={item.href + item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-[var(--onr-hairline)] py-3.5 text-lg"
                >
                  {item.label}
                </Link>
              ))}
              <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="py-3.5 text-lg font-semibold">
                {phone}
              </a>
            </nav>
            {cta?.label && (
              <InquiryButton type="general" onClick={() => setOpen(false)} className="btn btn-solid mt-2 w-full">
                {cta.label}
              </InquiryButton>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
