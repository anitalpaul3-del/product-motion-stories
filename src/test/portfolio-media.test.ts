import { describe, expect, it } from "vitest";
import { categories, getProjects, projects } from "@/data/portfolio";

describe("Portfolio media", () => {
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
});