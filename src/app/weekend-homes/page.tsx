import React from "react";
import Link from "next/link";
import { CorporatePageShell } from "@/components/public/CorporatePageShell";

export const metadata = { title: "Weekend Homes" };

export default function WeekendHomesPage() {
  return (
    <CorporatePageShell slug="weekend-homes">
      <section className="section">
        <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link href="/projects/nandana" className="btn btn-solid">See Nandana</Link>
          <Link href="/projects/nandana#visit" className="link">Book a site preview</Link>
        </div>
      </section>
    </CorporatePageShell>
  );
}
