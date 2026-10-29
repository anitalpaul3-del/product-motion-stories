import { describe, expect, it } from "vitest";
import { availablePortfolio, validateRecommendations } from "@/lib/portfolio-recommendations";

describe("Grounded portfolio recommendations", () => {
  it("allows the supplied Logo Reveal video as a recommendation", () => {
    const match = { categorySlug: "brand-logo", projectSlug: "logo-reveal", explanation: "A logo reveal for your brand launch." };
    expect(validateRecommendations({ summary: "Brand work", recommendations: [match] }).recommendations).toEqual([match]);
  });
  it("does not recommend empty Company Vision Film media", () => {
    expect(availablePortfolio.some((p) => p.slug === "company-vision-film")).toBe(false);
    expect(() => validateRecommendations({ summary: "Corporate work", recommendations: [{ categorySlug: "explainer-corporate", projectSlug: "company-vision-film", explanation: "Corporate storytelling." }] })).toThrow("No relevant playable");
  });
  it("rejects invented project names and removes duplicates", () => {
    const match = { categorySlug: "brand-logo", projectSlug: "logo-reveal", explanation: "Brand launch." };
    expect(validateRecommendations({ summary: "Work", recommendations: [match, match, { ...match, projectSlug: "invented-film" }] }).recommendations).toEqual([match]);
  });
});