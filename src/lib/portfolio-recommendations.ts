import { z } from "zod";
import { projects } from "@/data/portfolio";

export const projectBriefSchema = z.object({ brief: z.string().trim().min(20, "Add a little more detail about your project.").max(3000, "Please keep your brief under 3,000 characters.") }).strict();
export const recommendationSchema = z.object({
  summary: z.string(),
  recommendations: z.array(z.object({ categorySlug: z.string(), projectSlug: z.string(), explanation: z.string() }).strict()),
}).strict();
export type RecommendationResult = z.infer<typeof recommendationSchema>;

export const availablePortfolio = projects.filter((project) => Boolean(project.video));

export function validateRecommendations(value: unknown): RecommendationResult {
  const parsed = recommendationSchema.parse(value);
  const seen = new Set<string>();
  const recommendations = parsed.recommendations.filter((item) => {
    const key = `${item.categorySlug}/${item.projectSlug}`;
    const exists = availablePortfolio.some((p) => p.categorySlug === item.categorySlug && p.slug === item.projectSlug);
    if (!exists || seen.has(key) || !item.explanation.trim()) return false;
    seen.add(key);
    return true;
  }).slice(0, 3);
  if (!recommendations.length) throw new Error("No relevant playable portfolio pieces were found. Try adding your audience, product, or preferred style.");
  return { summary: parsed.summary, recommendations };
}