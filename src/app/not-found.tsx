import React from "react";
import Link from "next/link";
import { getGlobalSettings } from "@/lib/data/cms-queries";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";

export default async function NotFound() {
  const settings = await getGlobalSettings();
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar settings={settings} />
      <main id="main" className="wrap flex-1 py-20">
        <h1 className="h1">Page not found</h1>
        <p className="lead mt-4 max-w-xl">The address may have changed. These will take you where you were going.</p>
        <ul className="mt-6 space-y-3">
          <li><Link href="/" className="link">Home</Link></li>
          <li><Link href="/projects/nandana" className="link">Nandana</Link></li>
          <li><Link href="/projects" className="link">All developments</Link></li>
          <li><Link href="/contact" className="link">Contact us</Link></li>
        </ul>
      </main>
      <Footer settings={settings} />
    </div>
  );
}
