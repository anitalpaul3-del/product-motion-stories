// Product & E-commerce project videos, preview frames and written copy.
const mp4s = import.meta.glob("@/assets/pe-*.mp4.asset.json", { eager: true, import: "default" }) as Record<string, { url: string }>;
const frames = import.meta.glob("@/assets/pe-*-frame.jpg.asset.json", { eager: true, import: "default" }) as Record<string, { url: string }>;

const find = (map: Record<string, { url: string }>, suffix: string): string =>
  Object.entries(map).find(([k]) => k.endsWith(suffix))?.[1].url ?? "";

export type ProductCopy = { description: string; overview: string; approach: string; techniques: string[] };

export const productCopy: Record<string, ProductCopy> = {
  "sneaker-launch-spot": {
    description: "Alert Soles sneaker breakdown — every layer of comfort, exploded and labelled.",
    overview: "A launch spot for the Alert Soles sneaker that peels the shoe apart layer by layer — leather upper, memory foam, EVA midsole and rubber outsole — so buyers see the comfort before they feel it.",
    approach: "The shoe was separated into floating layers with clean callout lines and labels that land in rhythm, then reassembled into the hero product for a confident finish.",
    techniques: ["Exploded-view layering", "Animated callout lines", "Product compositing", "Smooth ease transitions"],
  },
  "balance-drink-launch": {
    description: "Unicity Balance Orange — a soft, sunny launch for a daily wellness stick.",
    overview: "A short wellness promo for Unicity Balance. The orange drink stick sweeps into frame over warm peach and yellow curves, making a simple daily habit feel fresh and inviting.",
    approach: "Smooth product glides and rounded colour shapes echo the citrus pack design, keeping the motion light, clean and made for vertical social feeds.",
    techniques: ["Product glide & tilt", "Organic shape transitions", "Citrus colour palette", "Vertical social format"],
  },
  "headphones-hero-ad": {
    description: "Earbuds hero ad with bold retro rings in warm orange and gold.",
    overview: "A bold hero ad for wireless earbuds. Concentric retro rings pulse behind the charging case, turning a small product into a loud, scroll-stopping moment.",
    approach: "The case opens and the buds lift out while the ring background ripples in sync, keeping the product clean and centred against a rich, warm palette.",
    techniques: ["Concentric ring backgrounds", "Product lift & float", "Colour pulse timing", "Clean product cut-out"],
  },
  "flash-sale-promo": {
    description: "Shopping app promo — tap, browse and buy in a few playful seconds.",
    overview: "A flat-illustration promo showing how easy shopping is on a mobile store: a hand scrolls through products, picks a favourite and checks out.",
    approach: "Illustrated hands and a phone UI were animated together so every tap, scroll and pop-up feels natural, with bright product tiles keeping the energy high.",
    techniques: ["Flat illustration animation", "UI scroll simulation", "Tap & pop micro-interactions", "Character hand rigging"],
  },
  "unboxing-motion-kit": {
    description: "Reebonn luxury box — a floating 3D unboxing reveal in rich amber light.",
    overview: "A premium unboxing film for Reebonn. The dark gift box hovers and turns under a sweeping beam of golden light before opening to reveal what's inside.",
    approach: "A slow floating rotation, soft ground shadow and warm light sweeps build anticipation, so the lid lift feels like a true luxury moment.",
    techniques: ["3D box modelling", "Floating rotation", "Light sweep passes", "Lid-open reveal"],
  },
  "modern-grace-bracelet-campaign": {
    description: "“9 Days 9 Styles” — a luxury bracelet reveal on flowing crimson silk.",
    overview: "Part of a nine-day jewellery campaign, this piece presents the Modern Grace rose-gold bracelet floating over rich red silk with elegant serif titles.",
    approach: "Slow rotations catch the light on every stone, while titles fade in softly so the bracelet stays the star from first frame to last.",
    techniques: ["Elegant serif type animation", "Product rotation & sparkle", "Fabric backdrop motion", "Luxury pacing"],
  },
  "endless-charm-jewelry-set": {
    description: "Infinity by Everlite — “An Endless Charm” earrings and pendant set.",
    overview: "A warm, boutique-style promo for the Infinity collection, framing a ruby earring and pendant set inside layered paper cut-outs with product codes.",
    approach: "Paper layers slide apart like a gift being opened, revealing the set while refined typography and product codes add a premium catalogue feel.",
    techniques: ["Layered paper reveals", "Catalogue typography", "Soft shadow compositing", "Gift-opening transitions"],
  },
  "heritage-necklace-film": {
    description: "Close-up cinematic film of a layered diamond heritage necklace.",
    overview: "A rich, cinematic jewellery film that glides across a multi-strand diamond necklace on a deep brown display, celebrating craftsmanship in detail.",
    approach: "Macro camera moves and warm lighting let each stone glint in turn, building a slow, luxurious mood that suits high-end jewellery.",
    techniques: ["Macro camera moves", "Warm light & glints", "Depth-of-field focus pulls", "Cinematic grading"],
  },
  "unimate-drink-launch": {
    description: "Unicity Unimate Lemon — a fresh, zesty launch for “everyone’s favourite pair”.",
    overview: "A bright, upbeat launch for the Unimate Lemon drink mix. Lemon slices bounce around the pack while friendly type announces the upgrade.",
    approach: "Playful bouncing fruit, a peach-and-yellow palette and highlighted headline words keep it light, fresh and perfect for social feeds.",
    techniques: ["Bouncy fruit physics", "Highlighted kinetic type", "Pack hero shot", "Fresh colour palette"],
  },
  "boutique-store-promo": {
    description: "Borcelle Boutique — a fashion store website brought to life.",
    overview: "A promo for an online fashion boutique, animating the website from search bar to collection cards so viewers can feel the shopping experience.",
    approach: "A browser frame slides in, the search types itself and product cards glide across, giving the store a polished, modern first impression.",
    techniques: ["Website UI animation", "Typing & search effects", "Card carousel motion", "Fashion photo compositing"],
  },
  "coffee-vibes-menu-ad": {
    description: "Coffee Vibes menu ad — swipe through tacos, sandwiches and more.",
    overview: "A tasty menu promo for Coffee Vibes café. A finger swipes through food cards — taco, sandwich and more — like browsing an app.",
    approach: "Warm browns, contour-line backgrounds and snappy card swipes keep the menu fun to explore and make every dish look irresistible.",
    techniques: ["Swipe card carousel", "Hand-gesture compositing", "Food cut-out animation", "Warm brand palette"],
  },
  "foret-candle-film": {
    description: "Forêt by COS Perfumery — a moody, candle-lit scent film.",
    overview: "A cinematic scented-candle film for Forêt. Flickering flame, deep amber glass and close-ups of the natural ingredients tell the story of the scent.",
    approach: "Low-key lighting and slow, intimate shots let the warm flame lead, creating a calm, sensory mood that makes viewers almost smell the candle.",
    techniques: ["Low-key cinematic lighting", "Macro ingredient shots", "Slow push-ins", "Warm amber grading"],
  },
};

export const productTitles = [
  "Sneaker Launch Spot",
  "Balance Drink Launch",
  "Headphones Hero Ad",
  "Flash Sale Promo",
  "Unboxing Motion Kit",
  "Modern Grace Bracelet Campaign",
  "Endless Charm Jewelry Set",
  "Heritage Necklace Film",
  "Unimate Drink Launch",
  "Boutique Store Promo",
  "Coffee Vibes Menu Ad",
  "Foret Candle Film",
];

export const productVideo = (slug: string) => find(mp4s, `pe-${slug}.mp4.asset.json`);
export const productFrame = (slug: string) => find(frames, `pe-${slug}-frame.jpg.asset.json`);
