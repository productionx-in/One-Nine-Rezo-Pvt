import React from "react";
import Link from "next/link";
import type { GlobalSettings } from "@/types/cms";

interface FooterProps {
  settings: GlobalSettings;
}

export function Footer({ settings }: FooterProps) {
  const { contact_details: contact, social_links: social } = settings;

  return (
    <footer className="border-t border-slate-200 bg-[var(--onr-soft-bg)] text-[var(--onr-dark-text)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={settings.logo_light_url || "/images/logo-onr-light.svg"}
              alt={settings.company_name}
              className="h-10 w-auto object-contain"
            />
            <p className="text-sm leading-relaxed text-[var(--onr-secondary-text)]">
              {settings.footer_config?.description}
            </p>
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--onr-deep-blue)]">
              {settings.brand_motto}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {settings.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[var(--onr-secondary-text)] transition-colors hover:text-[var(--onr-deep-blue)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Developments & Partnerships */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)]">
              Focus Areas
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--onr-secondary-text)]">
              <li>
                <Link href="/projects?category=Residential+Developments" className="hover:text-[var(--onr-deep-blue)]">
                  Residential Developments
                </Link>
              </li>
              <li>
                <Link href="/weekend-homes" className="hover:text-[var(--onr-deep-blue)]">
                  Weekend Homes Concept
                </Link>
              </li>
              <li>
                <Link href="/projects?category=Farmland+Communities" className="hover:text-[var(--onr-deep-blue)]">
                  Farmland Communities
                </Link>
              </li>
              <li>
                <Link href="/investors" className="hover:text-[var(--onr-deep-blue)]">
                  Investor Enquiries
                </Link>
              </li>
              <li>
                <Link href="/landowners" className="hover:text-[var(--onr-deep-blue)]">
                  Landowner Partnerships
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)]">
              Contact
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[var(--onr-secondary-text)]">
              <p>{contact.office_address}</p>
              <p>Phone: {contact.phone}</p>
              <p>Email: {contact.email}</p>
              {contact.investor_email && <p>Investors: {contact.investor_email}</p>}
              {contact.landowner_email && <p>Partnerships: {contact.landowner_email}</p>}
            </div>
            {(social.linkedin || social.instagram || social.youtube) && (
              <div className="mt-4 flex items-center gap-4 text-sm font-medium text-[var(--onr-deep-blue)]">
                {social.linkedin && (
                  <a href={social.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                )}
                {social.instagram && (
                  <a href={social.instagram} target="_blank" rel="noopener noreferrer">
                    Instagram
                  </a>
                )}
                {social.youtube && (
                  <a href={social.youtube} target="_blank" rel="noopener noreferrer">
                    YouTube
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-[var(--onr-secondary-text)] sm:flex-row sm:items-center">
          <p>{settings.footer_config?.copyright}</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[var(--onr-deep-blue)]">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[var(--onr-deep-blue)]">
              Terms and Conditions
            </Link>
            <Link href="/disclaimer" className="hover:text-[var(--onr-deep-blue)]">
              Disclaimer
            </Link>
            <Link href="/admin" className="text-slate-400 hover:text-[var(--onr-deep-blue)]">
              CMS Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
