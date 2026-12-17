import { describe, expect, it } from "vitest";

import { applicationsJsonLd, organisationJsonLd, websiteJsonLd } from "@/lib/metadata";

describe("structured data", () => {
  it("identifies the product by its official address", () => {
    expect(organisationJsonLd.url).toBe("https://www.syllabus-sync.app");
    expect(websiteJsonLd.publisher["@id"]).toBe(organisationJsonLd["@id"]);
  });

  it("names both founders with their own profiles", () => {
    expect(organisationJsonLd.founder.map((founder) => founder.name)).toEqual(["Leo Alavi", "Mohammad Raouf Abedini"]);
    expect(organisationJsonLd.founder[0]?.sameAs).toContain("https://github.com/leoalavi");
  });

  it("places Sylla and Campus Navigation inside Syllabus Sync", () => {
    const [platform, ...companions] = applicationsJsonLd["@graph"];
    expect(companions.map((app) => app.isPartOf)).toEqual([{ "@id": platform?.["@id"] }, { "@id": platform?.["@id"] }]);
  });
});
