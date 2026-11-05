// Central portfolio data — edit this file to add, replace or remove work.
// Swap `cover` / `thumbnail` with any imported image, and set `video` to an mp4 URL.
import orbit from "@/assets/project-orbit.jpg";
import pulse from "@/assets/project-pulse.jpg";
import explainerCover from "@/assets/ec-company-vision-film-frame.jpg.asset.json";
import coverSocial from "@/assets/cover-social.jpg";
import logobrandAsset from "@/assets/logobrand.jpg.asset.json";
import brandVideo1Asset from "@/assets/brand-logo-video-1.mp4.asset.json";
import brandVideo2Asset from "@/assets/brand-logo-video-2.mp4.asset.json";
import logoRevealFrame from "@/assets/logo-reveal-frame.jpg.asset.json";
import brandIdentityFrame from "@/assets/brand-identity-frame.jpg.asset.json";
import logoRevealWebm from "@/assets/logo-reveal.webm.asset.json";
import brandIdentityWebm from "@/assets/brand-identity.webm.asset.json";
import coverUiUx from "@/assets/cover-ui-ux.jpg";
import coverFintech from "@/assets/cover-fintech.jpg";
import productEcommerceAsset from "@/assets/product-ecommerce.jpg.asset.json";

import { productCopy, productTitles, productVideo, productFrame } from "@/data/product-ecommerce-media";
import { extraCopy, extraVideo, extraFrame, uiTitles, fintechTitles, extraProductTitles } from "@/data/extra-media";
import { socialCopy, socialTitles, socialAdVideo, socialAdFrame } from "@/data/social-ad-media";
import { explainerCopy, explainerTitles, explainerMedia } from "@/data/explainer-media";
import { threeDCopy, threeDTitles, threeDVideo, threeDFrame } from "@/data/three-d-media";

const productEcommerce = productEcommerceAsset.url;

const logobrand = logobrandAsset.url;
const brandVideos: Record<string, string> = {
  "logo-reveal": brandVideo1Asset.url,
  "brand-identity-animation": brandVideo2Asset.url,
};
const videoFrames: Record<string, string> = {
  "logo-reveal": logoRevealFrame.url,
  "brand-identity-animation": brandIdentityFrame.url,
};
const webmVideos: Record<string, string> = {
  "logo-reveal": logoRevealWebm.url,
  "brand-identity-animation": brandIdentityWebm.url,
};

export type Project = {
  slug: string;
  title: string;
  categorySlug: string;
  thumbnail?: string;
  video?: string;
  videoWebm?: string;
  tags: string[];
  description: string;
  overview: string;
  approach: string;
  techniques: string[];
  software: string[];
  concept?: boolean;
  year: string;
};

export type Category = {
  slug: string;
  title: string;
  description: string;
  cover: string;
  shape: "circle" | "square" | "triangle" | "ring";
};

export const categories: Category[] = [
  { slug: "brand-logo", title: "Brand & Logo", description: "Logo reveals and identity systems brought to life.", cover: logobrand, shape: "circle" },
  { slug: "product-ecommerce", title: "Product & E-commerce", description: "Scroll-stopping product spots built to convert.", cover: productEcommerce, shape: "square" },
  { slug: "fintech-tech", title: "Fintech & Tech", description: "Clear, confident motion for complex technology.", cover: coverFintech, shape: "triangle" },
  { slug: "social-advertising", title: "Social & Advertising", description: "Fast, punchy ads designed for every feed.", cover: coverSocial, shape: "ring" },
  { slug: "ui-ux-app", title: "UI/UX & App Motion", description: "Interface animation and app walkthroughs.", cover: coverUiUx, shape: "square" },
  { slug: "explainer-corporate", title: "Explainer & Corporate", description: "Stories that make big ideas simple.", cover: explainerCover.url, shape: "circle" },
  { slug: "3d-product", title: "3D & Product Animation", description: "Photoreal CGI and stylised 3D product films.", cover: orbit, shape: "triangle" },
];

const seed: Record<string, { titles: string[]; tags: string[]; software: string[] }> = {
  "brand-logo": { titles: ["Logo Reveal", "Brand Identity Animation", "Technology Brand Logo", "Luxury Brand Animation", "Animated Brand Guidelines"], tags: [], software: ["After Effects", "Illustrator"] },
  "product-ecommerce": { titles: [...productTitles, ...extraProductTitles], tags: ["Product", "E-commerce", "Compositing"], software: ["After Effects", "Cinema 4D", "Photoshop"] },
  "fintech-tech": { titles: fintechTitles, tags: ["Fintech", "Data viz", "UI motion"], software: ["After Effects", "Figma", "Cinema 4D"] },
  "social-advertising": { titles: [...socialTitles], tags: ["Social", "Advertising", "Kinetic type"], software: ["After Effects", "Premiere Pro"] },
  "ui-ux-app": { titles: uiTitles, tags: ["UI/UX", "Micro-interactions", "Prototype"], software: ["Figma", "After Effects", "Rive"] },
  "explainer-corporate": { titles: explainerTitles, tags: ["Explainer", "Storytelling", "Illustration"], software: ["After Effects", "Illustrator"] },
  "3d-product": { titles: threeDTitles, tags: ["3D", "CGI", "Lighting"], software: ["Cinema 4D", "Redshift", "Blender"] },
};

const slugify = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const projects: Project[] = categories.flatMap((cat) =>
  (seed[cat.slug]?.titles ?? []).map((title, pi) => ({
    slug: slugify(title),
    title,
    categorySlug: cat.slug,
    ...(videoFrames[slugify(title)] ? { thumbnail: videoFrames[slugify(title)] } : {}),
    ...(brandVideos[slugify(title)] ? { video: brandVideos[slugify(title)] } : {}),
    ...(webmVideos[slugify(title)] ? { videoWebm: webmVideos[slugify(title)] } : {}),
    ...(productFrame(slugify(title)) ? { thumbnail: productFrame(slugify(title)) } : {}),
    ...(productVideo(slugify(title)) ? { video: productVideo(slugify(title)) } : {}),
    ...(extraFrame(slugify(title)) ? { thumbnail: extraFrame(slugify(title)) } : {}),
    ...(extraVideo(slugify(title)) ? { video: extraVideo(slugify(title)) } : {}),
    ...(socialAdFrame(slugify(title)) ? { thumbnail: socialAdFrame(slugify(title)) } : {}),
    ...(socialAdVideo(slugify(title)) ? { video: socialAdVideo(slugify(title)) } : {}),
    ...(cat.slug === "explainer-corporate" ? explainerMedia(slugify(title)) : {}),
    ...(cat.slug === "3d-product" && threeDVideo(slugify(title)) ? { video: threeDVideo(slugify(title)), thumbnail: threeDFrame(slugify(title)) } : {}),
    tags: seed[cat.slug]?.tags ?? [],
    description: `${title} — a ${cat.title.toLowerCase()} piece focused on rhythm, clarity and impact.`,
    overview: `${title} was created to show how motion can turn a static idea into a memorable moment. The goal: communicate the message in seconds and leave a lasting impression.`,
    approach: "Starting with sketches and style frames, every move was timed to the music. Shapes, light and typography share one visual language so the piece feels unified from first frame to last.",
    techniques: ["Shape layer animation", "Custom easing curves", "Light & glow passes", "Sound-synced timing"],
    ...(productCopy[slugify(title)] ?? {}),
    ...(extraCopy[slugify(title)] ?? {}),
    ...(socialCopy[slugify(title)] ?? {}),
    software: seed[cat.slug]?.software ?? [],
    ...(cat.slug === "explainer-corporate" ? explainerCopy[slugify(title)] ?? {} : {}),
    ...(cat.slug === "3d-product" ? threeDCopy[slugify(title)] ?? {} : {}),
    concept: pi % 2 === 1,
    year: String(2026 - (pi % 3)),
  })),
);

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getProjects = (categorySlug: string) => projects.filter((p) => p.categorySlug === categorySlug);
export const getProject = (categorySlug: string, slug: string) => projects.find((p) => p.categorySlug === categorySlug && p.slug === slug);
