import { describe, expect, it } from "vitest";

import { clientResults, getProject, projectsByClicks } from "@/data/projects";

describe("project data", () => {
  it("orders projects by total clicks, highest first", () => {
    expect(projectsByClicks.map((p) => [p.slug, p.totalClicks])).toEqual([
      ["irok-goalkeeper", 796],
      ["sinai-compass", 400],
      ["euphoria", 332],
      ["al-musabeh-nuts", 176],
    ]);
  });

  it("keeps the main snapshot figures for each card", () => {
    expect(getProject("irok-goalkeeper")?.metrics).toEqual({ clicks: "796", impressions: "32.8K", ctr: "2.4%", position: "6.2" });
    expect(getProject("sinai-compass")?.metrics).toEqual({ clicks: "400", impressions: "12.8K", ctr: "3.1%", position: "11.1" });
    expect(getProject("euphoria")?.metrics).toEqual({ clicks: "332", impressions: "1.85K", ctr: "17.9%", position: "5.3" });
    expect(getProject("al-musabeh-nuts")?.metrics).toEqual({ clicks: "176", impressions: "11.8K", ctr: "1.5%", position: "8.9" });
  });

  it("gives every case study its confirmed My Role & SEO Work copy", () => {
    for (const p of projectsByClicks) {
      expect(p.role.length).toBeGreaterThan(100);
      expect(p.role).toMatch(/backlink/i);
    }
  });

  it("keeps comparison figures out of the main metrics", () => {
    expect(getProject("euphoria")?.comparison?.items.map((i) => i.value)).toEqual(["162", "785"]);
    // Nada asked to remove the 28-day Insights comparison box from Al Musabeh Nuts.
    expect(getProject("al-musabeh-nuts")?.comparison).toBeUndefined();
  });

  it("shows a homepage contribution line and role bullets for every project", () => {
    for (const p of projectsByClicks) {
      expect(p.cardContribution.length).toBeGreaterThan(40);
      expect(p.roleBullets.length).toBeGreaterThanOrEqual(5);
    }
  });

  it("covers all of Nada's confirmed work areas across the case studies", () => {
    const all = projectsByClicks.flatMap((p) => p.roleBullets).join(" ").toLowerCase();
    for (const area of ["competitor", "keyword", "search intent", "meta description", "internal link", "backlink", "search console", "index", "broken link", "redirect"]) {
      expect(all).toContain(area);
    }
  });

  it("lists the four selected client results with their own screenshots", () => {
    expect(clientResults.map((r) => [r.client, r.domain])).toEqual([
      ["Goalera", "goalera-sa.com"],
      ["Sheikh of Honey", "sheikhofhoney"],
      ["Meryaf", "meryaf.com"],
      ["Royal Sweet", "royalsweetksa.com"],
    ]);
  });
});
