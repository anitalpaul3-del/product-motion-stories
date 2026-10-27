// Social & Advertising project videos, preview frames and written copy.
import hablaVideo from "@/assets/sa-habla-cadabra-countdown.mp4.asset.json";
import hablaFrame from "@/assets/sa-habla-cadabra-countdown-frame.jpg.asset.json";
import cassavaVideo from "@/assets/sa-cassava-trainers-summer.mp4.asset.json";
import cassavaFrame from "@/assets/sa-cassava-trainers-summer-frame.jpg.asset.json";
import ultracellVideo from "@/assets/sa-ultracell-limited-film.mp4.asset.json";
import ultracellFrame from "@/assets/sa-ultracell-limited-film-frame.jpg.asset.json";
import hoody_chipsV from "@/assets/sa-hoody-chips.mp4.asset.json";
import hoody_chipsF from "@/assets/sa-hoody-chips-frame.jpg.asset.json";
import birthday_reelV from "@/assets/sa-birthday-reel.mp4.asset.json";
import birthday_reelF from "@/assets/sa-birthday-reel-frame.jpg.asset.json";
import tortilla_chipsV from "@/assets/sa-tortilla-chips.mp4.asset.json";
import tortilla_chipsF from "@/assets/sa-tortilla-chips-frame.jpg.asset.json";
import kinetic_typeV from "@/assets/sa-kinetic-type.mp4.asset.json";
import kinetic_typeF from "@/assets/sa-kinetic-type-frame.jpg.asset.json";
import black_fridayV from "@/assets/sa-black-friday.mp4.asset.json";
import black_fridayF from "@/assets/sa-black-friday-frame.jpg.asset.json";
import type { ProductCopy } from "@/data/product-ecommerce-media";

export const socialTitles = [
  "Habla Cadabra Launch Countdown",
  "Cassava Trainers Summer Promo",
  "UltraCell Limited Edition Film",
  "Hoody Chips Flavour Ad",
  "Birthday Tribute Reel",
  "Tortilla Chips Snack Ad",
  "Kinetic Type Promo",
  "Black Friday Countdown",
];

const videos: Record<string, string> = {
  "habla-cadabra-launch-countdown": hablaVideo.url,
  "cassava-trainers-summer-promo": cassavaVideo.url,
  "ultracell-limited-edition-film": ultracellVideo.url,
  "hoody-chips-flavour-ad": hoody_chipsV.url,
  "birthday-tribute-reel": birthday_reelV.url,
  "tortilla-chips-snack-ad": tortilla_chipsV.url,
  "kinetic-type-promo": kinetic_typeV.url,
  "black-friday-countdown": black_fridayV.url,
};

const frames: Record<string, string> = {
  "habla-cadabra-launch-countdown": hablaFrame.url,
  "cassava-trainers-summer-promo": cassavaFrame.url,
  "ultracell-limited-edition-film": ultracellFrame.url,
  "hoody-chips-flavour-ad": hoody_chipsF.url,
  "birthday-tribute-reel": birthday_reelF.url,
  "tortilla-chips-snack-ad": tortilla_chipsF.url,
  "kinetic-type-promo": kinetic_typeF.url,
  "black-friday-countdown": black_fridayF.url,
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
  "hoody-chips-flavour-ad": {
    description: "Hoody Chips — three flavours, one loud message: “Eat chips”.",
    overview: "A bright snack ad for Hoody Chips. Red, yellow and green colour panels burst as chips shatter in slow motion, then the Tomato, Plain Salted and Cream & Onion packs line up side by side.",
    approach: "Bold kinetic words punch in on sunny yellow while each flavour owns its colour, so the whole range reads instantly in a fast-scrolling feed.",
    techniques: ["Chip shatter simulation", "Colour-split panels", "Bold kinetic type", "Pack line-up reveal"],
  },
  "birthday-tribute-reel": {
    description: "A stylish birthday tribute reel — a date counter rolls to 22, then the photos light up.",
    overview: "A vertical fan-edit style reel: a blurred number wheel spins and lands on 22, then portrait photos cut in rhythm under a soft “Happy Birthday” caption.",
    approach: "A 3D-feeling number scroll builds anticipation before beat-synced photo cuts and gentle zooms turn simple pictures into a celebratory story for Reels and TikTok.",
    techniques: ["3D number wheel", "Beat-synced photo cuts", "Soft zoom & blur", "Vertical reel format"],
  },
  "tortilla-chips-snack-ad": {
    description: "Tortilla Chips — a fresh, flavour-packed snack ad in minty teal.",
    overview: "A product spot for Cheddar & Sour Cream Tortilla Chips. The pack spins to show its nutrition label, a single chip floats on bright teal, then packs rain down with chilli, tomato and leaves.",
    approach: "Clean 3D pack turns and a hero chip moment keep it simple, before a burst of falling ingredients adds energy and appetite appeal.",
    techniques: ["3D pack rotation", "Hero product isolation", "Ingredient splash", "Falling pack finale"],
  },
  "kinetic-type-promo": {
    description: "A punchy kinetic typography promo — “This is… be on the right side”.",
    overview: "A pure-type promo that cuts between red, off-white and black cards as bold words slam, stack and split apart with gritty texture.",
    approach: "Hard cuts, scale pops and ink-like grain set the rhythm, letting the words alone carry the message with attitude.",
    techniques: ["Kinetic typography", "Colour card cuts", "Grain & ink texture", "Word stacking"],
  },
  "black-friday-countdown": {
    description: "Black Friday Weekend — a calendar countdown with golden balloons and 40% off.",
    overview: "A 3D sale countdown: a desk calendar flips from November 30 to December 1, golden Black Friday balloons float up, and the final card announces Flat 40% Off, 28 Nov – 1 Dec, Final Call.",
    approach: "Soft teal lighting and shiny gold balloons give a premium feel, while the flipping calendar creates urgency right up to the offer.",
    techniques: ["3D calendar flip", "Balloon physics", "Offer card reveal", "Urgency countdown"],
  },
};
