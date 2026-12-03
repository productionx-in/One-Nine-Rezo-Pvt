import React from "react";
import { CorporatePageShell } from "@/components/public/CorporatePageShell";

export const metadata = { title: "Our Vision" };

export default function VisionPage() {
  return <CorporatePageShell slug="vision" heroBgClass="bg-[var(--onr-light-green)]" />;
}
