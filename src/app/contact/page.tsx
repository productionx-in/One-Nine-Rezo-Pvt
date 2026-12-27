import React from "react";
import { getGlobalSettings } from "@/lib/data/cms-queries";
import { CorporatePageShell } from "@/components/public/CorporatePageShell";
import { EnquiryForm } from "@/components/public/EnquiryForm";

export const metadata = { title: "Contact" };

export default async function ContactPage() {
  const settings = await getGlobalSettings();
  const c = settings.contact_details;

  return (
    <CorporatePageShell slug="contact">
      <section className="section">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <dl className="rows self-start lg:col-span-5">
            <div>
              <dt>Phone</dt>
              <dd><a href={`tel:${c.phone.replace(/[^+\d]/g, "")}`} className="link">{c.phone}</a></dd>
            </div>
            {c.whatsapp && (
              <div>
                <dt>WhatsApp</dt>
                <dd><a href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noopener noreferrer" className="link">Message us</a></dd>
              </div>
            )}
            <div>
              <dt>Email</dt>
              <dd><a href={`mailto:${c.email}`} className="link break-all">{c.email}</a></dd>
            </div>
            <div className="!flex-col">
              <dt>{c.office_label || "Head Office"}</dt>
              <dd className="!text-left">{c.office_address}</dd>
              <dd className="!text-left">
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.office_address)}`} target="_blank" rel="noopener noreferrer" className="link">
                  Open in Maps
                </a>
              </dd>
            </div>
          </dl>

          <div className="lg:col-span-7">
            <h2 className="h3 mb-5">Send a message</h2>
            <EnquiryForm category="general" sourcePage="/contact" />
          </div>
        </div>
      </section>
    </CorporatePageShell>
  );
}
