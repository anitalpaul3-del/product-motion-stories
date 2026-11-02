import { describe, expect, it } from "vitest";
import { availablePortfolio, validateRecommendations } from "@/lib/portfolio-recommendations";

describe("Grounded portfolio recommendations", () => {
  it("allows the supplied Logo Reveal video as a recommendation", () => {
    const match = { categorySlug: "brand-logo", projectSlug: "logo-reveal", explanation: "A logo reveal for your brand launch." };
    expect(validateRecommendations({ summary: "Brand work", recommendations: [match] }).recommendations).toEqual([match]);
  });
  it("does not recommend empty Annual Report Motion media", () => {
    expect(availablePortfolio.some((p) => p.slug === "annual-report-motion")).toBe(false);
    expect(() => validateRecommendations({ summary: "Corporate work", recommendations: [{ categorySlug: "explainer-corporate", projectSlug: "annual-report-motion", explanation: "Corporate storytelling." }] })).toThrow("No relevant playable");
  });
  it("rejects invented project names and removes duplicates", () => {
    const match = { categorySlug: "brand-logo", projectSlug: "logo-reveal", explanation: "Brand launch." };
    expect(validateRecommendations({ summary: "Work", recommendations: [match, match, { ...match, projectSlug: "invented-film" }] }).recommendations).toEqual([match]);
  });
});