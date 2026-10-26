// Social & Advertising project videos, preview frames and written copy.
import hablaVideo from "@/assets/sa-habla-cadabra-countdown.mp4.asset.json";
import hablaFrame from "@/assets/sa-habla-cadabra-countdown-frame.jpg.asset.json";
import cassavaVideo from "@/assets/sa-cassava-trainers-summer.mp4.asset.json";
import cassavaFrame from "@/assets/sa-cassava-trainers-summer-frame.jpg.asset.json";
import ultracellVideo from "@/assets/sa-ultracell-limited-film.mp4.asset.json";
import ultracellFrame from "@/assets/sa-ultracell-limited-film-frame.jpg.asset.json";
import type { ProductCopy } from "@/data/product-ecommerce-media";

export const socialTitles = [
  "Habla Cadabra Launch Countdown",
  "Cassava Trainers Summer Promo",
  "UltraCell Limited Edition Film",
];

const videos: Record<string, string> = {
  "habla-cadabra-launch-countdown": hablaVideo.url,
  "cassava-trainers-summer-promo": cassavaVideo.url,
  "ultracell-limited-edition-film": ultracellVideo.url,
};

const frames: Record<string, string> = {
  "habla-cadabra-launch-countdown": hablaFrame.url,
  "cassava-trainers-summer-promo": cassavaFrame.url,
  "ultracell-limited-edition-film": ultracellFrame.url,
};

export const socialAdVideo = (slug: string): string => videos[slug] ?? "";
export const socialAdFrame = (slug: string): string => frames[slug] ?? "";

export const socialCopy: Record<string, ProductCopy> = {
  "habla-cadabra-launch-countdown": {
    description: "Habla Cadabra SLP — a bright countdown that builds launch-day excitement.",
    overview: "A social launch countdown for Habla Cadabra's children's story kits. Colourful character packs float over a clean white stage before the date lands big on red: starting Nov. 27th.",
    approach: "The playful packs tilt and stack while the neon-gold logo waits below, then a bold red card arrives with kinetic type so the launch date is impossible to miss while scrolling.",
    techniques: ["Launch countdown type", "Product pack tilt & stack", "Colour card slams", "Neon logo reveal"],
  },
  "cassava-trainers-summer-promo": {
    description: "Cassava Classic Tennis Trainers — a clean summer lineup for the feed.",
    overview: "A crisp product ad for Cassava's Classic Tennis Trainers. Three summer colourways stack in one by one over minimal type — SUMMER, STYLE — before the hero shoe lands on a bold orange card.",
    approach: "Each trainer drops in with a soft settle while the type sets the rhythm; a warm orange frame isolates the hero pair so the whole collection reads at a glance while scrolling.",
    techniques: ["Stacked product reveal", "Kinetic type pacing", "Colour-block framing", "Soft-settle easing"],
  },
  "ultracell-limited-edition-film": {
    description: "Cellcosmet UltraCell Intensive-XT — a deep-red limited-edition reveal.",
    overview: "A cinematic skincare film for Cellcosmet's UltraCell Intensive-XT. A ruby-red vial rotates through moody red light as molecular graphics and benefit claims — Revitalisation², Moisture², Radiance² — rise around it.",
    approach: "Slow macro moves and liquid particle passes build a lab-meets-luxury mood, closing on “The New Limited Edition” end card so the drop feels exclusive and premium.",
    techniques: ["Macro product rotation", "Molecular graphic overlays", "Liquid particle simulation", "Premium end-card reveal"],
  },
};
