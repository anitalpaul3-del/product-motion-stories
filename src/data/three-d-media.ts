// 3D & Product Animation videos, preview frames and written copy.
import type { ProductCopy } from "@/data/product-ecommerce-media";

const mp4s = import.meta.glob("@/assets/td-*.mp4.asset.json", { eager: true, import: "default" }) as Record<string, { url: string }>;
const frames = import.meta.glob("@/assets/td-*-frame.jpg.asset.json", { eager: true, import: "default" }) as Record<string, { url: string }>;

const find = (map: Record<string, { url: string }>, suffix: string): string =>
  Object.entries(map).find(([k]) => k.endsWith(suffix))?.[1].url ?? "";

export const threeDVideo = (slug: string) => find(mp4s, `td-${slug}.mp4.asset.json`);
export const threeDFrame = (slug: string) => find(frames, `td-${slug}-frame.jpg.asset.json`);

export const threeDTitles = ["Smartwatch CGI Spot", "Perfume Bottle Film", "Marvo Earbuds Reveal", "Gaming Controller Reveal", "Maison Genesis Perfume Film", "Wireless Charging Dock Film"];

export const threeDCopy: Record<string, ProductCopy> = {
  "smartwatch-cgi-spot": {
    description: "A sleek black-and-silver Apple Watch CGI spot where the band twists through darkness.",
    overview: "A premium smartwatch teaser: metallic watch bands curl and ribbon across a pure black stage before the “Apple Watch” title lands in clean white type.",
    approach: "Hard rim lighting picks out every edge of the band, and slow, elegant camera moves let the material sell the product before it is ever fully revealed.",
    techniques: ["Metallic material shading", "Rim lighting", "Cloth & band simulation", "Minimal title reveal"],
  },
  "perfume-bottle-film": {
    description: "Bohoboco Jasmine White Leather — a refined 3D perfume bottle film.",
    overview: "A photoreal render of the Bohoboco Jasmine White Leather bottle floating in a soft grey studio, with its black cap and frosted label rotating into view.",
    approach: "Gentle gradients and realistic glass refraction keep the mood calm and luxurious, letting the bottle's shape and label do the talking.",
    techniques: ["Photoreal glass refraction", "Studio lighting", "Slow product rotation", "Label close-ups"],
  },
  "marvo-earbuds-reveal": {
    description: "Marvo wireless earbuds rise from a lilac haze in a smooth 3D reveal.",
    overview: "The Marvo charging case emerges from soft purple clouds, opens up and presents the earbuds while bold text orbits around the product.",
    approach: "Dreamy lilac atmosphere contrasts with the glossy black case, and floating motion keeps the earbuds feeling light, modern and premium.",
    techniques: ["Volumetric fog", "Case open animation", "Orbiting 3D text", "Glossy material shading"],
  },
  "gaming-controller-reveal": {
    description: "PlayStation DualSense controllers in a glossy 3D web showcase.",
    overview: "A product-led website animation for DualSense wireless controllers: colourful controller designs slide across a frosted glass page before the charging station appears.",
    approach: "Rendered controllers move between soft pastel light and glass UI panels, combining 3D product shots with web layout motion.",
    techniques: ["3D product carousel", "Glassmorphism UI", "Product-to-web compositing", "Smooth slide transitions"],
  },
  "maison-genesis-perfume-film": {
    description: "Maison Genesis Minuit — a warm, golden 3D fragrance film.",
    overview: "A rich amber-toned film for the Maison Genesis perfume: the glass bottle sits in a pool of warm light while the camera circles to reveal its gold details.",
    approach: "Deep browns and a glowing spotlight create an evening, luxurious mood, with caustics and reflections making the glass feel real enough to touch.",
    techniques: ["Caustic light effects", "Warm spotlight grading", "Orbit camera move", "Glass & liquid shading"],
  },
  "wireless-charging-dock-film": {
    description: "A clean white 3D film for a wireless charging dock for earphones and phone.",
    overview: "A white drop splashes into a minimal stage, cables trace through space and the charging dock forms, holding a phone and earbud case with ‘charging’ callouts.",
    approach: "An all-white palette with soft ripples keeps the story simple and modern, while fluid transitions connect the splash to the finished product.",
    techniques: ["Liquid splash simulation", "Cable path animation", "Product assembly", "Minimal callout typography"],
  },
};
