import saasVideo from "@/assets/ec-saas-product-explainer.mp4.asset.json";
import saasFrame from "@/assets/ec-saas-product-explainer-frame.jpg.asset.json";
import corporateVideo from "@/assets/ec-corporate-presentation-film.mp4.asset.json";
import corporateFrame from "@/assets/ec-corporate-presentation-film-frame.jpg.asset.json";
import deskVideo from "@/assets/ec-study-desk-product-explainer.mp4.asset.json";
import deskFrame from "@/assets/ec-study-desk-product-explainer-frame.jpg.asset.json";
import financeVideo from "@/assets/ec-finance-dashboard-explainer.mp4.asset.json";
import financeFrame from "@/assets/ec-finance-dashboard-explainer-frame.jpg.asset.json";
import digitalVideo from "@/assets/ec-digital-experience-showcase.mp4.asset.json";
import digitalFrame from "@/assets/ec-digital-experience-showcase-frame.jpg.asset.json";
import healthcareVideo from "@/assets/ec-healthcare-process-story.mp4.asset.json";
import healthcareFrame from "@/assets/ec-healthcare-process-story-frame.jpg.asset.json";
import visionVideo from "@/assets/ec-company-vision-film.mp4.asset.json";
import visionFrame from "@/assets/ec-company-vision-film-frame.jpg.asset.json";
import type { ProductCopy } from "@/data/product-ecommerce-media";

export const explainerTitles = [
  "Company Vision Film", "SaaS Product Explainer", "Annual Report Motion",
  "Healthcare Process Story", "Training Module Series", "Corporate Presentation Film",
  "Study Desk Product Explainer",
  "Finance Dashboard Explainer", "Digital Experience Showcase",
];

const media: Record<string, { video: string; thumbnail: string }> = {
  "saas-product-explainer": { video: saasVideo.url, thumbnail: saasFrame.url },
  "corporate-presentation-film": { video: corporateVideo.url, thumbnail: corporateFrame.url },
  "study-desk-product-explainer": { video: deskVideo.url, thumbnail: deskFrame.url },
  "company-vision-film": { video: visionVideo.url, thumbnail: visionFrame.url },
  "healthcare-process-story": { video: healthcareVideo.url, thumbnail: healthcareFrame.url },
  "finance-dashboard-explainer": { video: financeVideo.url, thumbnail: financeFrame.url },
  "digital-experience-showcase": { video: digitalVideo.url, thumbnail: digitalFrame.url },
};

export const explainerMedia = (slug: string) => media[slug] ?? {};

export const explainerCopy: Record<string, ProductCopy & { tags: string[]; software: string[] }> = {
  "company-vision-film": {
    description: "A creative studio's vision brought to life through floating project galleries, expressive typography and a cinematic closing invitation.",
    overview: "A company introduction that connects creative work with the studio's identity. Floating portfolio tiles and animated characters establish the range of projects, before large typography carries the film toward its closing contact invitation.",
    approach: "Luminous project panels move across a dark stage while editorial cuts and bold type create momentum. Teal accents tie together the gallery, website imagery and final message without losing the focus on the work.",
    techniques: ["Portfolio gallery choreography", "Kinetic typography", "Layered image compositing", "Cinematic editorial transitions"],
    tags: ["Company vision", "Studio film", "Creative storytelling"], software: [],
  },
  "healthcare-process-story": {
    description: "A health platform walkthrough connecting real-time vitals, biomarker comparisons and patient treatment timelines through clear interface motion.",
    overview: "A healthcare explainer moving from a patient overview and anatomical visualisation into live monitoring, biomarker charts, microbiome history and detailed analysis. The sequence presents a complex health interface as a connected visual story.",
    approach: "Close-ups isolate important panels before returning to the wider dashboard. Soft blue surroundings, measured camera moves and animated graphs make dense clinical screens approachable while preserving the data shown in the film.",
    techniques: ["Healthcare interface walkthrough", "Animated chart reveals", "Panel focus transitions", "Patient timeline storytelling"],
    tags: ["Healthcare", "Platform explainer", "Data visualisation"], software: [],
  },
  "finance-dashboard-explainer": {
    description: "A compact financial dashboard tour bringing spending charts, payment cards and recent activity into one polished product story.",
    overview: "A fifteen-second explainer built around a modular finance dashboard. The camera travels across earnings, recent spending, activity cards and a payment card before pulling back to reveal the complete interface.",
    approach: "An angled dashboard on a pale stage creates depth while controlled pans and close-ups guide attention between modules. Colour-coded cards and charts keep each feature distinct within a cohesive final composition.",
    techniques: ["Dashboard camera choreography", "Modular interface staging", "Feature-focused close-ups", "Depth and perspective transitions"],
    tags: ["Finance", "Dashboard", "Product explainer"], software: [],
  },
  "digital-experience-showcase": {
    description: "A lively digital product showcase blending social profiles, sneaker shopping and analytics cards with playful reactions and punchy transitions.",
    overview: "A multi-scene digital experience film featuring social engagement widgets, creator profiles, sneaker product screens and colourful analytics panels. Portraits and expressive reaction graphics punctuate the interface sequences.",
    approach: "Dark interface cards contrast with lavender, grey and vivid yellow stages. Panels assemble into layered compositions, then transition into closer feature views and personality-led moments that keep the showcase energetic.",
    techniques: ["Interface card assembly", "Multi-scene product storytelling", "Reaction graphic animation", "Colour-led scene transitions"],
    tags: ["Digital products", "Experience showcase", "Interface storytelling"], software: [],
  },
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