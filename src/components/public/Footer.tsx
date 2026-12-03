import React from "react";
import Link from "next/link";
import type { GlobalSettings } from "@/types/cms";
import { BrandLogo } from "./BrandLogo";

interface FooterProps {
  settings: GlobalSettings;
}

export function Footer({ settings }: FooterProps) {
  const { contact_details: contact, social_links: social, footer_config: fc } = settings;
  const tel = contact.phone?.replace(/[^+\d]/g, "");

  return (
    <footer className="border-t border-[var(--onr-hairline)] bg-[var(--onr-soft-bg)] text-[var(--onr-dark-text)]">
      <div className="mx-auto max-w-[84rem] px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo src={settings.logo_light_url} alt={settings.company_name} />
            <p className="font-heading mt-7 text-3xl leading-tight">{settings.brand_motto}</p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[var(--onr-secondary-text)]">{fc?.description}</p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h3 className="eyebrow">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm text-[var(--onr-dark-text)]/80">
              {settings.navigation.map((item) => (
                <li key={item.href + item.label}>
                  <Link href={item.href} className="transition-colors hover:text-[var(--onr-nature-green)]">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/approach" className="transition-colors hover:text-[var(--onr-nature-green)]">
                  Our Approach
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="eyebrow">{contact.office_label || "Head Office"}</h3>
            <address className="mt-5 space-y-3 text-sm not-italic leading-relaxed text-[var(--onr-dark-text)]/80">
              <p>{contact.office_address}</p>
              <p>
                <a href={`tel:${tel}`} className="hover:text-[var(--onr-nature-green)]">{contact.phone}</a>
              </p>
              <p>
                <a href={`mailto:${contact.email}`} className="hover:text-[var(--onr-nature-green)]">{contact.email}</a>
              </p>
            </address>
            {(social.linkedin || social.instagram || social.youtube) && (
              <div className="mt-5 flex items-center gap-5 text-xs uppercase tracking-[0.16em]">
                {social.linkedin && <a href={social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
                {social.instagram && <a href={social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>}
                {social.youtube && <a href={social.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>}
              </div>
            )}
          </div>
        </div>

        <div className="mt-14 border-t border-[var(--onr-hairline)] pt-7 text-[11.5px] leading-relaxed text-[var(--onr-secondary-text)]">
          <p className="max-w-4xl">{fc?.disclaimer}</p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p>
              {settings.company_name}
              {fc?.cin && <> · CIN: {fc.cin}</>}
              {fc?.founder_legal_name && (
                <> · Director: {fc.founder_legal_name}</>
              )}
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href="/privacy-policy" className="hover:text-[var(--onr-dark-text)]">Privacy</Link>
              <Link href="/terms-and-conditions" className="hover:text-[var(--onr-dark-text)]">Terms</Link>
              <Link href="/disclaimer" className="hover:text-[var(--onr-dark-text)]">Disclaimer</Link>
              <Link href="/admin" className="opacity-50 hover:opacity-100">CMS</Link>
            </div>
          </div>
          <p className="mt-4">{fc?.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
