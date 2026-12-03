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
  it("contains official brand motto and primary palette", () => {
    expect(DEFAULT_GLOBAL_SETTINGS.brand_motto).toBe("Building Confidence. Delivering Homes.");
    expect(DEFAULT_GLOBAL_SETTINGS.brand_colors.primary_blue).toBe("#78B5E8");
    expect(DEFAULT_GLOBAL_SETTINGS.brand_colors.deep_blue).toBe("#24547A");
  });

  it("includes all core homepage sections and system pages", () => {
    expect(DEFAULT_HOMEPAGE_SECTIONS.length).toBe(11);
    const slugs = DEFAULT_PAGES.map((p) => p.slug);
    expect(slugs).toContain("about");
    expect(slugs).toContain("vision");
    expect(slugs).toContain("weekend-homes");
    expect(slugs).toContain("investors");
    expect(slugs).toContain("landowners");
    expect(slugs).toContain("privacy-policy");
    expect(slugs).toContain("terms-and-conditions");
    expect(slugs).toContain("disclaimer");
  });

  it("defines all three project relationship types", () => {
    expect(Object.keys(RELATIONSHIP_META)).toEqual([
      "onr_developed",
      "onr_promoted",
      "third_party_marketed",
    ]);
    expect(DEFAULT_PROJECTS.every((p) => p.relationship_type !== null)).toBe(true);
  });
});

describe("Multi-Domain & Subdomain Resolution", () => {
  it("resolves mapped third-party subdomain microsite", async () => {
    const project = await getProjectByDomain("veranda-greens.oneninerezo.com");
    expect(project).not.toBeNull();
    expect(project?.slug).toBe("veranda-greens");
    expect(project?.relationship_type).toBe("third_party_marketed");
  });

  it("resolves local subdomain preview host", async () => {
    const project = await getProjectByDomain("veranda-greens.localhost:3000");
    expect(project).not.toBeNull();
    expect(project?.slug).toBe("veranda-greens");
  });

  it("returns null for unmapped hosts", async () => {
    const project = await getProjectByDomain("unknown.oneninerezo.com");
    expect(project).toBeNull();
  });
});
