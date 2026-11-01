import saasVideo from "@/assets/ec-saas-product-explainer.mp4.asset.json";
import saasFrame from "@/assets/ec-saas-product-explainer-frame.jpg.asset.json";
import corporateVideo from "@/assets/ec-corporate-presentation-film.mp4.asset.json";
import corporateFrame from "@/assets/ec-corporate-presentation-film-frame.jpg.asset.json";
import deskVideo from "@/assets/ec-study-desk-product-explainer.mp4.asset.json";
import deskFrame from "@/assets/ec-study-desk-product-explainer-frame.jpg.asset.json";
import type { ProductCopy } from "@/data/product-ecommerce-media";

export const explainerTitles = [
  "Company Vision Film", "SaaS Product Explainer", "Annual Report Motion",
  "Healthcare Process Story", "Training Module Series", "Corporate Presentation Film",
  "Study Desk Product Explainer",
];

const media: Record<string, { video: string; thumbnail: string }> = {
  "saas-product-explainer": { video: saasVideo.url, thumbnail: saasFrame.url },
  "corporate-presentation-film": { video: corporateVideo.url, thumbnail: corporateFrame.url },
  "study-desk-product-explainer": { video: deskVideo.url, thumbnail: deskFrame.url },
};

export const explainerMedia = (slug: string) => media[slug] ?? {};

export const explainerCopy: Record<string, ProductCopy & { tags: string[]; software: string[] }> = {
  "saas-product-explainer": {
    description: "Refract by Fosfor — an analytics platform explained through animated dashboards, model comparisons and reporting.",
    overview: "A software explainer that moves through Python framework templates, model-performance tables and analytics dashboards before closing on the Refract by Fosfor identity. The film makes a detailed technical workflow readable through focused screen sequences and concise visual callouts.",
    approach: "Angled interface panels glide across a lavender stage, with close-ups drawing attention to tables and charts. Floating metric cards and an animated ROI graphic shift the story from product workflow to the benefit message shown in the film.",
    techniques: ["Interface panel choreography", "Animated data callouts", "Chart and table reveals", "Metric-led visual storytelling"],
    tags: ["SaaS", "Analytics", "Product explainer"], software: [],
  },
  "corporate-presentation-film": {
    description: "A modular corporate presentation connecting company history, business philosophy, project benefits and conference scenes.",
    overview: "A structured presentation film that combines workplace footage with a consistent tile-based layout. Sections introduce the company story, business philosophy, project benefits and a business conference, creating a clear narrative across six presentation slides.",
    approach: "Photo tiles assemble into a dark, orderly grid, then give way to larger footage panels and concise headings. Repeated layouts and measured transitions keep the business story cohesive without overwhelming the imagery.",
    techniques: ["Modular slide transitions", "Photo tile assembly", "Footage and title compositing", "Editorial presentation pacing"],
    tags: ["Corporate", "Presentation", "Business storytelling"], software: [],
  },
  "study-desk-product-explainer": {
    description: "A pink children's study desk and chair presented in a compact product film with dimensional callouts and a clean final reveal.",
    overview: "An eight-second product explainer featuring a coordinated pink desk and chair on a bright white stage. Animated measurement lines call attention to the furniture's form before a circular pink backdrop frames the finished set.",
    approach: "The product stays clearly visible while a quick introductory transition, fine callout lines and a restrained camera view guide the eye. A simple circular graphic brings the desk and chair together for the closing product shot.",
    techniques: ["Product staging", "Animated measurement callouts", "Clean product reveal", "Graphic backdrop transitions"],
    tags: ["Furniture", "Product explainer", "Commercial"], software: [],
  },
};