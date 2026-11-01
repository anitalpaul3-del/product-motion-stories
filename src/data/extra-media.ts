// UI/UX, Fintech and extra Product videos, preview frames and written copy.
import type { ProductCopy } from "@/data/product-ecommerce-media";

const mp4s = import.meta.glob("@/assets/mx-*.mp4.asset.json", { eager: true, import: "default" }) as Record<string, { url: string }>;
const frames = import.meta.glob("@/assets/mx-*-frame.jpg.asset.json", { eager: true, import: "default" }) as Record<string, { url: string }>;

const find = (map: Record<string, { url: string }>, suffix: string): string =>
  Object.entries(map).find(([k]) => k.endsWith(suffix))?.[1].url ?? "";

export const extraVideo = (slug: string) => find(mp4s, `mx-${slug}.mp4.asset.json`);
export const extraFrame = (slug: string) => find(frames, `mx-${slug}-frame.jpg.asset.json`);

export const uiTitles = ["Fitness App Walkthrough", "Travel Booking App", "Coffee Ordering App", "Tech Agency Website", "Onboarding Micro-interactions", "Wallet Setup Flow", "Music App Transitions", "Smart Home UI Demo"];
export const fintechTitles = ["Crypto Wallet Launch", "Crypto Trading Platform", "Smart Card Wallet App", "Banking App Explainer", "AI Platform Teaser", "Data Dashboard Motion", "Payments Network Film"];
export const extraProductTitles = ["Arctic Cod Liver Oil Ad"];

export const extraCopy: Record<string, ProductCopy> = {
  "smart-home-ui-demo": {
    description: "A colourful smart-home app demo connecting room controls, connected devices and responsive lighting in one fluid journey.",
    overview: "A ten-second interface presentation that opens on a home dashboard with room tabs, environmental readings and connected-device cards. A smart lamp expands into a dedicated control screen, where a circular brightness dial, power control and lighting modes turn everyday home settings into a clear visual sequence.",
    approach: "A peach stage keeps the phone interface in focus before close-ups bring the lighting controls forward. Pastel device cards give way to a vivid violet lamp screen, with expanding panels and animated brightness changes making the relationship between touch and response easy to follow.",
    techniques: ["Device-card expansion", "Circular brightness-dial animation", "Lighting-mode transitions", "Interface close-up choreography"],
  },
  "fitness-app-walkthrough": {
    description: "A home-workout app walkthrough — pick a style, start a round, train along.",
    overview: "A clean walkthrough of a fitness app: the user chooses a workout type like yoga, cardio or meditation, opens a round and follows a live trainer video, all on soft neutral screens.",
    approach: "Screens slide and scale smoothly on a warm backdrop, with photo cards expanding into full workout views so the journey from choice to exercise feels effortless.",
    techniques: ["Screen-to-screen transitions", "Card expand animation", "Device mockup motion", "Soft UI pacing"],
  },
  "travel-booking-app": {
    description: "A travel booking app tour — discover destinations, compare prices, book a stay.",
    overview: "A bright travel app presentation that scrolls through popular cities, recommended spots like the Grand Canyon, Machu Picchu and Santorini, then into property highlights and maps.",
    approach: "Three phones move in a calm rhythm, each showing a step of the journey, with smooth scrolling and tab taps that make the app feel quick and friendly.",
    techniques: ["Multi-device layout", "Scroll simulation", "Tab bar interactions", "Map & detail reveals"],
  },
  "coffee-ordering-app": {
    description: "A playful coffee ordering app — choose a drink, build it, order in a tap.",
    overview: "A colourful café app demo where the cup spins in, the about panel slides up and the ingredients fill a glass layer by layer before the order button lands.",
    approach: "Each drink owns its colour — mint green, coral pink — and the background shifts with it, while the cup-filling animation turns customisation into a fun moment.",
    techniques: ["Colour-shifting backgrounds", "Liquid fill animation", "Panel slide-ups", "Product hero spin"],
  },
  "tech-agency-website": {
    description: "A tech agency website brought to life — from bold hero to team and case studies.",
    overview: "A full website walkthrough for a software development studio, moving from the “We Develop Tech Solutions That Matter” hero to a team photo mosaic and project cards.",
    approach: "A browser window glides through the page with a live cursor, photo tiles assembling into a grid and sections easing in so the site feels polished and alive.",
    techniques: ["Website scroll animation", "Photo mosaic build", "Cursor-led interactions", "Browser mockup motion"],
  },
  "onboarding-micro-interactions": {
    description: "Playful illustrated onboarding — swipe through, get inspired, start optimising every task.",
    overview: "A real-device demo of a productivity app's onboarding: colourful illustrated screens in pink, peach and orange guide the user through messages like \u201cWork more effectively\u201d and \u201cOptimise every task\u201d.",
    approach: "Each swipe shifts the background colour while characters and props bounce into place, so small micro-interactions make the first minute of the app feel friendly and fun.",
    techniques: ["Swipe page transitions", "Colour-shift backgrounds", "Character pop-in animation", "On-device prototype"],
  },
  "wallet-setup-flow": {
    description: "A calm, secure wallet setup — recovery key, 2FA and device key step by step.",
    overview: "A minimal iPhone flow for securing a crypto wallet: a soft cyan glow welcomes the user, then the recovery key is entered and each security step — device key, 2FA, recovery key — checks off.",
    approach: "Clean white screens, a glowing gradient intro and gentle checklist animations keep a technical security task feeling simple, safe and reassuring.",
    techniques: ["Gradient glow intro", "Typing & keyboard interaction", "Progress checklist animation", "Minimal UI pacing"],
  },
  "crypto-wallet-launch": {
    description: "A dark crypto wallet app — dashboard, cards and live balances in one glide.",
    overview: "A sleek launch film for a crypto wallet app: the dashboard shows profit and debit stats, a Visa card flips open with gold glow, and the BTC balance updates in real time.",
    approach: "Dark glass screens tilt in 3D with warm golden accents, so every card swipe and number tick feels premium and trustworthy.",
    techniques: ["3D screen tilt", "Card flip reveal", "Number count-ups", "Glow & glass styling"],
  },
  "crypto-trading-platform": {
    description: "A crypto trading platform launch — dashboard, live charts and mobile trading.",
    overview: "A high-energy promo that flies across a trading platform: the market dashboard, a candlestick chart drawing itself and the mobile order book, framed by floating glass coins.",
    approach: "Fast camera moves on an electric-blue backdrop link desktop and mobile views, while charts and numbers animate in to show speed and confidence.",
    techniques: ["Candlestick chart animation", "Desktop-to-mobile transitions", "3D glass coin elements", "Fast camera moves"],
  },
  "smart-card-wallet-app": {
    description: "A neon payment card app — balances, spending charts and a living card design.",
    overview: "A moody fintech piece where spending lines trace across a dark screen, a holographic card floats free and returns as the default payment card in the wallet.",
    approach: "Lime and pink gradients glow through soft blurred light, and the card moves between screen and space to show the app is as stylish as it is useful.",
    techniques: ["Line graph tracing", "Floating card animation", "Gradient glow lighting", "UI-to-object transitions"],
  },
  "banking-app-explainer": {
    description: "Credix online banking — “Banking Made Simple, Secure, and Smart”.",
    overview: "A website and dashboard promo for the Credix banking platform, moving from a sky-blue hero into the dashboard and key features like easy integrations and fast performance.",
    approach: "Soft parallax layers, clean white UI and smooth zooms keep it calm and trustworthy — exactly how a modern bank should feel.",
    techniques: ["Parallax website layers", "Dashboard zoom-ins", "Logo strip motion", "Feature callouts"],
  },
  "ai-platform-teaser": {
    description: "A futuristic platform teaser — SDKs, CRM and AI agents connected in glowing blue.",
    overview: "A dark, cinematic tech teaser where glowing labels like SDKs, CRM and Agent light up and a holographic interface assembles to show how the platform connects everything.",
    approach: "Neon-blue light bars, HUD frames and slow reveals build a sci-fi mood that makes complex technology feel powerful and simple.",
    techniques: ["Neon light bars", "HUD interface build", "Glow & bloom passes", "Cinematic reveals"],
  },
  "data-dashboard-motion": {
    description: "A clean analytics dashboard in motion — ratings, reviews and live charts.",
    overview: "A product walkthrough of a reviews dashboard: key numbers like a 4.33 average rating and 2,155 requests light up as the cursor moves, while line and bar charts redraw to show each metric.",
    approach: "Soft white UI on a navy header, with smooth hover states and charts that morph between line and bar views so the data feels easy to read and alive.",
    techniques: ["Chart morph animation", "Cursor-led interactions", "Stat card highlights", "Dashboard UI motion"],
  },
  "payments-network-film": {
    description: "A crypto trading promo — “The market only rewards discipline”.",
    overview: "A bold, blue-toned film for a trading platform. Floating Bitcoin and Solana cards, glossy shapes and a rising chart carry the message from trading with no plan to structured execution.",
    approach: "Kinetic text and 3D glass forms glide through bright blue gradients, with the camera tilting across chart panels to make discipline and strategy feel clear and premium.",
    techniques: ["Kinetic typography", "3D glass shapes", "Chart panel camera moves", "Gradient lighting"],
  },
  "arctic-cod-liver-oil-ad": {
    description: "Arctic-D Cod Liver Oil — a fresh, natural ad for heart and brain health.",
    overview: "A clean product ad for Arctic-D Cod Liver Oil. The bottle stands on a stone pedestal among green leaves while short messages share its omega-3, heart and brain benefits.",
    approach: "Gentle leaf motion, soft green tones and simple text changes keep the bottle in focus and the message clear and calming.",
    techniques: ["Product hero staging", "Kinetic benefit text", "Foliage motion", "Natural colour grading"],
  },
};
