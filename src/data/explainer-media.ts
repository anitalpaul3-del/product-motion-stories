import saasVideo from "@/assets/ec-saas-product-explainer.mp4.asset.json";
import saasFrame from "@/assets/ec-saas-product-explainer-frame.jpg.asset.json";
import corporateVideo from "@/assets/ec-corporate-presentation-film.mp4.asset.json";
import corporateFrame from "@/assets/ec-corporate-presentation-film-frame.jpg.asset.json";
import deskVideo from "@/assets/ec-study-desk-product-explainer.mp4.asset.json";
import deskFrame from "@/assets/ec-study-desk-product-explainer-frame.jpg.asset.json";
import tradingVideo from "@/assets/mx-payments-network-film.mp4.asset.json";
import tradingFrame from "@/assets/mx-payments-network-film-frame.jpg.asset.json";
import chipsVideo from "@/assets/sa-hoody-chips.mp4.asset.json";
import chipsFrame from "@/assets/sa-hoody-chips-frame.jpg.asset.json";
import walletVideo from "@/assets/mx-wallet-setup-flow.mp4.asset.json";
import walletFrame from "@/assets/mx-wallet-setup-flow-frame.jpg.asset.json";
import type { ProductCopy } from "@/data/product-ecommerce-media";

export const explainerTitles = [
  "Company Vision Film", "SaaS Product Explainer", "Annual Report Motion",
  "Healthcare Process Story", "Training Module Series", "Corporate Presentation Film",
  "Trading Risk Explainer", "Study Desk Product Explainer", "Hoody Chips Brand Film",
  "Wallet Security Explainer",
];

const media: Record<string, { video: string; thumbnail: string }> = {
  "saas-product-explainer": { video: saasVideo.url, thumbnail: saasFrame.url },
  "corporate-presentation-film": { video: corporateVideo.url, thumbnail: corporateFrame.url },
  "trading-risk-explainer": { video: tradingVideo.url, thumbnail: tradingFrame.url },
  "study-desk-product-explainer": { video: deskVideo.url, thumbnail: deskFrame.url },
  "hoody-chips-brand-film": { video: chipsVideo.url, thumbnail: chipsFrame.url },
  "wallet-security-explainer": { video: walletVideo.url, thumbnail: walletFrame.url },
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
  "trading-risk-explainer": {
    description: "A short trading explainer contrasting chance with controlled execution through charts, kinetic text and dimensional graphics.",
    overview: "A vertical trading film that opens on the idea of gambling, then moves through a red risk sequence into blue chart panels and messages about controlled execution. Its educational angle centres on planning and discipline rather than promising financial outcomes.",
    approach: "A red-to-blue colour change separates the contrasting ideas. Floating panels, dice, chart shapes and emphatic typography turn an abstract risk message into a compact visual story, ending with a social sharing prompt.",
    techniques: ["Kinetic typography", "Dimensional chart panels", "Colour-led narrative transitions", "Vertical-format storytelling"],
    tags: ["Trading", "Risk communication", "Explainer"], software: [],
  },
  "study-desk-product-explainer": {
    description: "A pink children's study desk and chair presented in a compact product film with dimensional callouts and a clean final reveal.",
    overview: "An eight-second product explainer featuring a coordinated pink desk and chair on a bright white stage. Animated measurement lines call attention to the furniture's form before a circular pink backdrop frames the finished set.",
    approach: "The product stays clearly visible while a quick introductory transition, fine callout lines and a restrained camera view guide the eye. A simple circular graphic brings the desk and chair together for the closing product shot.",
    techniques: ["Product staging", "Animated measurement callouts", "Clean product reveal", "Graphic backdrop transitions"],
    tags: ["Furniture", "Product explainer", "Commercial"], software: [],
  },
  "hoody-chips-brand-film": {
    description: "Hoody Snacks — a colourful brand film introducing three chip flavours through packaging, texture and bold type.",
    overview: "A vertical commercial showcasing plain salted, tangy tomato and cream onion chip packs. Bright flavour panels, close-ups of ridged chips and the message 'Keep calm and eat chips' build a playful product story before the Hoody Snacks logo closes the film.",
    approach: "Packaging slides into colour-coded sections while stacked typography punctuates the rhythm. Alternating chip texture shots and pack reveals keep the product recognisable throughout. This is a brand commercial rather than a corporate presentation.",
    techniques: ["Packaging choreography", "Kinetic slogan typography", "Colour-block transitions", "Product texture compositing"],
    tags: ["Brand film", "Food", "Commercial"], software: [],
  },
  "wallet-security-explainer": {
    description: "A step-by-step wallet security walkthrough covering sign-in, device keys, recovery keys and setup confirmation.",
    overview: "A real-device walkthrough of a wallet setup journey. The film moves from an Apple sign-in sheet through device-key and recovery-key screens, showing a security checklist and the final wallet-ready confirmation.",
    approach: "A steady phone view lets the interface carry the story. Shifting cyan and violet screens distinguish each stage, while typing, status changes and checklist confirmations make the sequence easy to follow.",
    techniques: ["On-device interface walkthrough", "Typing interactions", "Security checklist progression", "Screen-state transitions"],
    tags: ["Wallet", "Security", "App explainer"], software: [],
  },
};