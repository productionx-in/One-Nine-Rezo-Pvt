import React from "react";
import Link from "next/link";
import type { GlobalSettings } from "@/types/cms";
import { BrandLogo } from "./BrandLogo";

export function Footer({ settings }: { settings: GlobalSettings }) {
  const { contact_details: contact, social_links: social, footer_config: fc } = settings;
  const tel = contact.phone?.replace(/[^+\d]/g, "");
  const socials = [
    ["LinkedIn", social.linkedin],
    ["Instagram", social.instagram],
    ["YouTube", social.youtube],
  ].filter(([, url]) => url);

  return (
    <footer className="mt-auto border-t-2 border-[var(--onr-deep-blue)] bg-[var(--onr-soft-bg)]">
      <div className="wrap py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo src={settings.logo_light_url} alt={settings.company_name} />
            <p className="mt-4 font-semibold">{settings.brand_motto}</p>
            <p className="mt-1 max-w-sm text-[0.9375rem] text-[var(--onr-secondary-text)]">{fc?.description}</p>
          </div>

          <ul className="space-y-2 md:col-span-3 md:col-start-7">
            {[...settings.navigation, { label: "Our approach", href: "/approach" }].map((item) => (
              <li key={item.href + item.label}>
                <Link href={item.href} className="underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <address className="space-y-2 not-italic md:col-span-3">
            <p className="font-semibold">{contact.office_label || "Head Office"}</p>
            <p className="text-[0.9375rem]">{contact.office_address}</p>
            <p>
              <a href={`tel:${tel}`} className="link">{contact.phone}</a>
            </p>
            <p>
              <a href={`mailto:${contact.email}`} className="link break-all">{contact.email}</a>
            </p>
            {socials.length > 0 && (
              <p className="flex gap-4">
                {socials.map(([label, url]) => (
                  <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="link">
                    {label}
                  </a>
                ))}
              </p>
            )}
          </address>
        </div>

        <div className="mt-10 border-t border-[var(--onr-hairline)] pt-6 text-[0.8125rem] leading-relaxed text-[var(--onr-secondary-text)]">
          <p className="max-w-3xl">{fc?.disclaimer}</p>
          <p className="mt-3">
            {settings.company_name}
            {fc?.cin && <> · CIN: {fc.cin}</>}
            {fc?.founder_legal_name && <> · Director: {fc.founder_legal_name}</>}
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p>{fc?.copyright}</p>
            <p className="flex gap-5">
              <Link href="/privacy-policy" className="hover:underline">Privacy</Link>
              <Link href="/terms-and-conditions" className="hover:underline">Terms</Link>
              <Link href="/disclaimer" className="hover:underline">Disclaimer</Link>
            </p>
          </div>
        </div>
      </div>
      {/* room for the phone contact bar */}
      <div className="h-14 lg:hidden" aria-hidden />
    </footer>
  );
}
