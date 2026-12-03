import React from "react";
import { CorporatePageShell } from "@/components/public/CorporatePageShell";
import { EnquiryForm } from "@/components/public/EnquiryForm";

export const metadata = { title: "Weekend Homes" };

export default function WeekendHomesPage() {
  return (
    <CorporatePageShell slug="weekend-homes" heroBgClass="bg-[var(--onr-soft-bg)]">
      <section id="register-interest" className="border-t border-slate-100 bg-[var(--onr-soft-bg)] py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-white p-8 sm:p-10">
            <span className="inline-block rounded-xl bg-[var(--onr-light-green)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--onr-nature-green)]">
              Nature-First Living
            </span>
            <h2 className="font-heading mt-3 text-2xl font-semibold text-[var(--onr-dark-text)] sm:text-3xl">
              Register Your Interest
            </h2>
            <p className="mt-2 mb-6 text-sm text-[var(--onr-secondary-text)]">
              Share your details to hear about Nandana and One Nine Rezo&apos;s next nature-first estates.
            </p>
            <EnquiryForm
              category="weekend_homes"
              sourcePage="/weekend-homes"
              accentColor="#5A6B4B"
              submitLabel="Register Interest"
              disclaimerText="Details of upcoming estates are published once formally ready. This is not an offer or contract."
            />
          </div>
        </div>
      </section>
    </CorporatePageShell>
  );
}
