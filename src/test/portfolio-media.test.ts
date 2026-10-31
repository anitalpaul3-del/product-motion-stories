import { describe, expect, it } from "vitest";
import { categories, getProjects, projects } from "@/data/portfolio";

describe("Portfolio media", () => {
  it("places all six uploads in Explainer & Corporate and leaves unmatched cards empty", () => {
    const corporate = getProjects("explainer-corporate");
    expect(corporate.filter((project) => project.video).map((project) => project.slug)).toEqual([
      "saas-product-explainer", "corporate-presentation-film", "trading-risk-explainer",
      "study-desk-product-explainer", "hoody-chips-brand-film", "wallet-security-explainer",
    ]);
    for (const slug of ["company-vision-film", "annual-report-motion", "healthcare-process-story", "training-module-series"]) {
      const project = corporate.find((item) => item.slug === slug);
      expect(project).toBeDefined();
      expect(project?.video).toBeUndefined();
      expect(project?.thumbnail).toBeUndefined();
    }
    for (const project of corporate.filter((item) => item.video)) {
      expect(project.thumbnail).toBeTruthy();
    }
  });

  it("omits the removed Brand & Logo labels", () => {
    for (const project of getProjects("brand-logo")) {
      expect(project.tags).toEqual([]);
    }
  });
  it("keeps the Brand & Logo cover separate from video previews", () => {
    const cover = categories.find((category) => category.slug === "brand-logo")?.cover;
    const videos = getProjects("brand-logo").filter((project) => project.video);
    expect(videos).toHaveLength(2);
    for (const project of videos) {
      expect(project.thumbnail).toBeTruthy();
      expect(project.thumbnail).not.toBe(cover);
    }
  });

  it("leaves missing video media empty instead of reusing sample images", () => {
    for (const project of projects.filter((project) => !project.video)) {
      expect(project.thumbnail).toBeUndefined();
    }
  });

  it("gives the Social & Advertising videos their own preview frames", () => {
    const filled = getProjects("social-advertising").filter((project) => project.video);
    expect(filled.map((project) => project.slug)).toEqual(
      expect.arrayContaining(["habla-cadabra-launch-countdown", "cassava-trainers-summer-promo", "ultracell-limited-edition-film"]),
    );
    for (const project of filled) {
      expect(project.thumbnail).toBeTruthy();
    }
  });
});