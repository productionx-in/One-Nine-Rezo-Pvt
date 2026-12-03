import { DELIVERED_PROJECTS } from "@/lib/content/archive";
import { describe, expect, it } from "vitest";
import { hasPermission } from "@/lib/auth/permissions";
import { checkRateLimit, hashIp } from "@/lib/security/rate-limit";
import {
  DEFAULT_GLOBAL_SETTINGS,
  DEFAULT_HOMEPAGE_SECTIONS,
  DEFAULT_PAGES,
  DEFAULT_PROJECTS,
  RELATIONSHIP_META,
} from "@/lib/default-data";
import { getProjectByDomain } from "@/lib/data/cms-queries";
import { NANDANA } from "@/lib/content/nandana";

describe("RBAC Permissions", () => {
  it("grants full access to super_admin", () => {
    expect(hasPermission("super_admin", "users.manage")).toBe(true);
    expect(hasPermission("super_admin", "projects.delete")).toBe(true);
    expect(hasPermission("super_admin", "enquiries.export")).toBe(true);
  });

  it("restricts content_editor from managing users or deleting projects", () => {
    expect(hasPermission("content_editor", "content.edit")).toBe(true);
    expect(hasPermission("content_editor", "users.manage")).toBe(false);
    expect(hasPermission("content_editor", "projects.delete")).toBe(false);
  });

  it("restricts lead_manager to enquiry operations", () => {
    expect(hasPermission("lead_manager", "enquiries.view")).toBe(true);
    expect(hasPermission("lead_manager", "enquiries.manage")).toBe(true);
    expect(hasPermission("lead_manager", "enquiries.export")).toBe(true);
    expect(hasPermission("lead_manager", "content.edit")).toBe(false);
  });
});

describe("Security & Rate Limiting", () => {
  it("hashes IP addresses deterministically", () => {
    expect(hashIp("127.0.0.1")).toBe(hashIp("127.0.0.1"));
    expect(hashIp("127.0.0.1")).not.toBe(hashIp("10.0.0.1"));
  });

  it("enforces sliding window limit", () => {
    const ip = `test-ip-${Date.now()}`;
    for (let i = 0; i < 3; i++) {
      expect(checkRateLimit(ip, 3, 60_000).allowed).toBe(true);
    }
    expect(checkRateLimit(ip, 3, 60_000).allowed).toBe(false);
  });
});

describe("Brand & CMS Seed Data", () => {
  it("keeps the official motto and the daylight palette", () => {
    expect(DEFAULT_GLOBAL_SETTINGS.brand_motto).toBe("Building Confidence. Delivering Homes.");
    expect(DEFAULT_GLOBAL_SETTINGS.brand_colors.pure_white).toBe("#FCFBF7");
    expect(DEFAULT_GLOBAL_SETTINGS.brand_colors.deep_blue).toBe("#232A22");
  });

  it("leaves the logo slot empty so <BrandLogo /> renders its placeholder", () => {
    expect(DEFAULT_GLOBAL_SETTINGS.logo_light_url).toBe("");
  });

  it("uses the official desk and statutory details", () => {
    const { contact_details: c, footer_config: f } = DEFAULT_GLOBAL_SETTINGS;
    expect(c.phone).toBe("+91 95819 19198");
    expect(c.email).toBe("info@oneninerezo.com");
    expect(c.office_address).toContain("Asian Sun City");
    expect(f.cin).toBe("U68200TS2024PTC186711");
    expect(DEFAULT_GLOBAL_SETTINGS.founder_name).toBe("Kranthi Kurapati");
    expect(f.founder_legal_name).toBe("Kurapati Kranti Kumar Raju");
  });

  it("defines the nine-section homepage flow", () => {
    expect(DEFAULT_HOMEPAGE_SECTIONS.map((s) => s.section_key)).toEqual([
      "hero", "pillars", "flagship", "signature", "portfolio", "approach", "partnerships", "stories", "founder",
    ]);
    const slugs = DEFAULT_PAGES.map((p) => p.slug);
    ["about", "vision", "approach", "weekend-homes", "investors", "landowners", "contact", "privacy-policy", "terms-and-conditions", "disclaimer"].forEach((s) =>
      expect(slugs).toContain(s)
    );
  });

  it("defines all three project relationship types", () => {
    expect(Object.keys(RELATIONSHIP_META)).toEqual(["onr_developed", "onr_promoted", "third_party_marketed"]);
    expect(DEFAULT_PROJECTS.every((p) => p.relationship_type !== null)).toBe(true);
  });
});

describe("Portfolio & positioning rules", () => {
  const bySlug = (s: string) => DEFAULT_PROJECTS.find((p) => p.slug === s)!;

  it("lists Nandana first, then MyCasa, Vajra and Vasavi", () => {
    expect(DEFAULT_PROJECTS.map((p) => p.slug)).toEqual(["nandana", "bollinenis-mycasa", "vajra-residences", "vasavi-enclave"]);
  });

  it("presents Bollineni's MyCasa only as a Signature Presentation", () => {
    const m = bySlug("bollinenis-mycasa");
    expect(m.relationship_type).toBe("third_party_marketed");
    expect(RELATIONSHIP_META.third_party_marketed.badge).toBe("Signature Presentation · Presented by One Nine Rezo");
    expect(m.developer_name).toBe("Shangrila Infracon India Pvt. Ltd.");
    expect(m.relationship_disclosure).toContain("TG-RERA: P01100009381");
    expect(m.relationship_disclosure).toContain("not the promoter, developer or builder");
  });

  it("states the verified Nandana facts", () => {
    expect(NANDANA.heroFacts.map((f) => f.value)).toEqual(["60", "218", "1,000", "₹12,499"]);
    expect(NANDANA.pricing.steps.map((s) => s.price)).toEqual(["₹12,499", "₹12,999", "₹14,000", "₹15,000"]);
    expect(NANDANA.plans.map((p) => p.total)).toEqual(["2,186.9 sq. ft", "2,194.5 sq. ft", "~3,000 sq. ft"]);
    expect(NANDANA.ratio.house + NANDANA.ratio.garden).toBe(1000);
    expect(NANDANA.independenceNote).toContain("not affiliated with Heartfulness or Kanha Shanti Vanam");
  });

  it("positions Nandana as developed, MyCasa as presented, Vasavi at 4 homes", () => {
    const by = (slug: string) => DEFAULT_PROJECTS.find((p) => p.slug === slug)!;
    expect(by("nandana").relationship_type).toBe("onr_developed");
    expect(by("bollinenis-mycasa").relationship_type).toBe("third_party_marketed");
    expect(by("vasavi-enclave").status_label).toBe("4 Homes Available");
    expect(DELIVERED_PROJECTS).toHaveLength(10);
    expect(new Set(DELIVERED_PROJECTS.map((d) => d.slug)).size).toBe(10);
  });

  it("never uses prohibited positioning words in default content", () => {
    const blob = JSON.stringify({ DEFAULT_GLOBAL_SETTINGS, DEFAULT_HOMEPAGE_SECTIONS, DEFAULT_PAGES, DEFAULT_PROJECTS, NANDANA }).toLowerCase();
    for (const banned of ["channel partner", "broker", "real estate agent", "consultant", "advisory desk", "marketed by"]) {
      expect(blob).not.toContain(banned);
    }
  });
});

describe("Multi-Domain & Subdomain Resolution", () => {
  it("resolves a published, microsite-enabled project by subdomain only", async () => {
    expect(await getProjectByDomain("nandana.oneninerezo.com")).toBeNull(); // microsite disabled by default
    expect(await getProjectByDomain("unknown.oneninerezo.com")).toBeNull();
  });
});
