import { describe, expect, it } from "vitest";
import { categories, getProjects, projects } from "@/data/portfolio";

describe("Portfolio media", () => {
  it("adds the new Smart Home UI Demo once while retaining reuploaded videos only in their original categories", () => {
    const smartHome = projects.filter((project) => project.slug === "smart-home-ui-demo");
    expect(smartHome).toHaveLength(1);
    expect(smartHome[0]?.categorySlug).toBe("ui-ux-app");
    expect(smartHome[0]?.video).toContain("mx-smart-home-ui-demo.mp4");
    expect(smartHome[0]?.thumbnail).toContain("mx-smart-home-ui-demo-frame.jpg");
    for (const { filename, category } of [
      { filename: "mx-data-dashboard-motion.mp4", category: "fintech-tech" },
      { filename: "mx-payments-network-film.mp4", category: "fintech-tech" },
      { filename: "sa-birthday-reel.mp4", category: "social-advertising" },
    ]) {
      const matches = projects.filter((project) => project.video?.endsWith(filename));
      expect(matches).toHaveLength(1);
      expect(matches[0]?.categorySlug).toBe(category);
    }
  });
  it("fills suitable Explainer cards with all unique uploads and leaves unmatched cards empty", () => {
    const corporate = getProjects("explainer-corporate");
    expect(corporate.filter((project) => project.video).map((project) => project.slug)).toEqual([
      "company-vision-film", "saas-product-explainer", "healthcare-process-story", "corporate-presentation-film", "study-desk-product-explainer", "finance-dashboard-explainer", "digital-experience-showcase",
    ]);
    for (const slug of ["annual-report-motion", "training-module-series"]) {
      expect(corporate.some((item) => item.slug === slug)).toBe(false);
    }
    for (const project of corporate.filter((item) => item.video)) {
      expect(project.thumbnail).toBeTruthy();
    }
  });

  it("includes each new Explainer video exactly once across the portfolio", () => {
    for (const slug of ["company-vision-film", "healthcare-process-story", "finance-dashboard-explainer", "digital-experience-showcase"]) {
      const project = projects.find((item) => item.categorySlug === "explainer-corporate" && item.slug === slug);
      expect(project?.video).toContain(`ec-${slug}.mp4`);
      expect(project?.thumbnail).toContain(`ec-${slug}-frame.jpg`);
      expect(projects.filter((item) => item.video === project?.video)).toHaveLength(1);
    }
  });

  it("removes repeated Explainer cards while preserving the original videos", () => {
    const corporate = getProjects("explainer-corporate");
    for (const slug of ["trading-risk-explainer", "hoody-chips-brand-film", "wallet-security-explainer"]) {
      expect(corporate.some((project) => project.slug === slug)).toBe(false);
    }
    for (const video of ["mx-payments-network-film.mp4", "sa-hoody-chips.mp4", "mx-wallet-setup-flow.mp4"]) {
      expect(projects.some((project) => project.categorySlug !== "explainer-corporate" && project.video?.endsWith(video))).toBe(true);
      expect(corporate.some((project) => project.video?.endsWith(video))).toBe(false);
    }
  });

  it("fills every 3D card with a video and drops Glass Abstract Loop", () => {
    const threeD = getProjects("3d-product");
    expect(threeD).toHaveLength(6);
    expect(threeD.some((p) => p.slug === "glass-abstract-loop")).toBe(false);
    for (const p of threeD) {
      expect(p.video).toContain(`td-${p.slug}.mp4`);
      expect(p.thumbnail).toContain(`td-${p.slug}-frame.jpg`);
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