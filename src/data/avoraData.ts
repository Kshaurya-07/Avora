export interface DisciplineItem {
  id: string;
  num: string;
  tag: string;
  title: string;
  subtitle: string;
  stageBadge: string;
  description: string;
  bullets: string[];
  tools: string[];
  image: string;
  visualType: "image" | "uiux" | "webdesign" | "webdev";
  deliverablesSummary: string;
  aiNote: string;
  ctaLabel: string;
  consultationKey: string;
}

export interface ToolkitInstrument {
  id: string;
  name: string;
  category: "design" | "engineering";
  badge?: string;
  role: string;
  implementation: string;
  whyAvora: string;
}

export interface PackageScope {
  id: string;
  num: string;
  name: string;
  badge: string;
  popular?: boolean;
  timeline: string;
  tagline: string;
  deliverables: string[];
  image: string;
  visualType?: "image" | "uiux" | "webdesign" | "webdev";
}

export interface ConsultationDisciplineConfig {
  id: string;
  num: string;
  tag: string;
  title: string;
  heading: string;
  cta: string;
  step1Label: string;
  step1Options: string[];
  step2Label: string;
  step2Options: string[];
}

export const MARQUEE_DISCIPLINES = [
  "BRANDING",
  "GRAPHICS",
  "APPAREL",
  "UI/UX",
  "WEB DESIGN",
  "DEVELOPMENT",
  "BRAND IDENTITY",
  "PACKAGING",
  "STREETWEAR",
  "INTERACTION",
  "3D EXPERIENCES",
];

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: "logo",
    num: "01",
    tag: "Logo Geometry & Construction Grid",
    title: "LOGO DESIGN",
    subtitle: "Geometric Grids, Marks & Responsive Systems",
    stageBadge: "GRID: GOLDEN RATIO • KERNING: OPTICAL · VECTOR SVG / PDF READY",
    description:
      "Engineering memorable, mathematically calibrated logo marks. From precision golden-ratio circles and custom typography to versatile monograms, wordmarks, and responsive multi-scale lockups.",
    bullets: [
      "Mathematical Construction Grids & Geometry",
      "Symbol Development & Custom Monograms",
      "Wordmarks & Bespoke Lettering Architecture",
    ],
    tools: ["Adobe Illustrator", "Figma", "Canva"],
    image: "/images/service-logo.jpg",
    visualType: "image",
    deliverablesSummary: "Primary mark, monogram, wordmark & responsive lockup vector kit.",
    aiNote: "100% human-drawn bezier curves & optical proportions.",
    ctaLabel: "START LOGO CONSULTATION ↗",
    consultationKey: "logo",
  },
  {
    id: "branding",
    num: "02",
    tag: "Typography & Color Swatches",
    title: "BRANDING",
    subtitle: "Luxury Brand Identity & Systems",
    stageBadge: "X: 144.00 / Y: 72.00 • Φ 1.618033 • PANTONE / HEX / CMYK",
    description:
      "Forging iconic visual identities rooted in deep conceptual rigor. Comprehensive brand architecture spanning typography hierarchy, curated color harmonies, stationery, packaging, and brand manuals.",
    bullets: [
      "Comprehensive Brand Strategy & Positioning",
      "Typography Architecture & Hierarchy (Canva / Adobe)",
      "Curated Color Harmonies (Pantone / Hex / CMYK)",
    ],
    tools: ["Figma", "Canva", "Adobe Illustrator", "Adobe Photoshop"],
    image: "/images/service-branding.jpg",
    visualType: "image",
    deliverablesSummary: "Brand Identity Architecture System & editable Canva kit.",
    aiNote: "Conceptual positioning backed by bespoke typographic curation.",
    ctaLabel: "START BRANDING CONSULTATION ↗",
    consultationKey: "branding",
  },
  {
    id: "graphic",
    num: "03",
    tag: "Editorial Poster 3:4 Ratio Grid",
    title: "GRAPHIC DESIGN",
    subtitle: "Experimental Digital & Editorial Print Studio",
    stageBadge: "EDITORIAL POSTER 3:4 RATIO GRID • SILKSCREEN & DIGITAL",
    description:
      "Pushing boundaries where high-fashion editorial meets raw visual composition. Layered typography posters, cultural campaign visuals, social assets, and exhibition graphics created with Canva, Photoshop, Illustrator, and Figma.",
    bullets: [
      "Editorial Typography & Silkscreen Posters",
      "Brand Campaign & Event Key Visuals",
      "Canva & Figma Social Templates & Systems",
    ],
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Canva", "Figma"],
    image: "/images/service-graphic.jpg",
    visualType: "image",
    deliverablesSummary: "Campaign visuals, posters & reusable social template systems.",
    aiNote: "Swiss visual composition built per campaign.",
    ctaLabel: "START GRAPHIC CONSULTATION ↗",
    consultationKey: "graphic",
  },
  {
    id: "apparel",
    num: "04",
    tag: "Garment Silhouette & Silkscreen Specs",
    title: "APPAREL",
    subtitle: "Contemporary Fashion & Streetwear Design",
    stageBadge: "480GSM SILHOUETTES • SILKSCREEN • TYVEK TAGS",
    description:
      "Transforming wearable garments into cultural statements. Heavyweight boxy silhouettes, technical print placements, high-density screen graphics, woven label systems, and full capsule direction.",
    bullets: [
      "Oversized Hoodie & T-Shirt Graphics",
      "Front, Back & Sleeve Technical Print Placements",
      "Woven Neck Labels, Tyvek Tags & Hangtags",
    ],
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Figma"],
    image: "/images/showcase-apparel.jpg",
    visualType: "image",
    deliverablesSummary: "Technical print placements, neck labels & capsule tech packs.",
    aiNote: "Factory-ready vector separations and garment specifications.",
    ctaLabel: "START APPAREL CONSULTATION ↗",
    consultationKey: "apparel",
  },
  {
    id: "uiux",
    num: "05",
    tag: "Responsive Design Tokens & Wireframes",
    title: "UI/UX",
    subtitle: "High-End Digital Product Design",
    stageBadge: "FIGMA DESIGN SYSTEMS • MULTI-DEVICE TOKENS",
    description:
      "Designing purposeful, intuitive, and visually arresting user interfaces. Seamless design systems, multi-device responsiveness, micro-interactions, and frictionless consumer and enterprise SaaS workflows.",
    bullets: [
      "Mobile iOS & Android App Interfaces",
      "Responsive Web Platforms & Dashboards",
      "Scalable Figma Design Systems & Tokens",
    ],
    tools: ["Figma", "Framer", "Tailwind CSS", "Framer Motion"],
    image: "/images/service-graphic.jpg",
    visualType: "uiux",
    deliverablesSummary: "Tokenized Figma UI architecture & interactive prototypes.",
    aiNote: "Structured around clarity, hierarchy, and tactile interaction.",
    ctaLabel: "START UI/UX CONSULTATION ↗",
    consultationKey: "uiux",
  },
  {
    id: "webdesign",
    num: "06",
    tag: "1440px Fluid Viewport & Interaction",
    title: "WEB DESIGN",
    subtitle: "Immersive Editorial Digital Experiences",
    stageBadge: "1440PX / 768PX / 375PX RESPONSIVE BREAKPOINTS",
    description:
      "Crafting websites that win awards and convert audiences. Sophisticated editorial pacing, asymmetric grids, atmospheric cinematography, fluid scroll transitions, and precision responsive layout systems.",
    bullets: [
      "Awwwards-Caliber Landing Pages & Showcases",
      "Luxury Brand & Creative Studio Websites",
      "Editorial E-Commerce & Curated Portfolios",
    ],
    tools: ["Figma", "Webflow", "Framer", "CodeDesign", "Framer Motion", "Lenis"],
    image: "/images/ribbon-dark.jpg",
    visualType: "webdesign",
    deliverablesSummary: "Editorial web art direction across desktop, tablet & mobile.",
    aiNote: "Bespoke pacing, typography tension, and scroll choreography.",
    ctaLabel: "START WEB DESIGN CONSULTATION ↗",
    consultationKey: "webdesign",
  },
  {
    id: "webdev",
    num: "07",
    tag: "120Hz React / WebGL Architecture",
    title: "WEB DEVELOPMENT",
    subtitle: "Design → Code → Living Interactive Experience",
    stageBadge: "PIPELINE: DESIGN FILE → COMPONENTS → CODE → INTERACTION → LIVE EXPERIENCE",
    description:
      "Bridging the chasm between design vision and technical execution. Clean, performant, modern frontend engineering with React, Next.js, Three.js WebGL shaders, Tailwind CSS, and silky 120Hz-ready animations.",
    bullets: [
      "Custom React & Next.js Web Applications",
      "WebGL, Three.js & Interactive 3D Canvases",
      "Framer Motion & Smooth Momentum Scrolling (Lenis)",
    ],
    tools: ["React 18 / 19", "Next.js", "Three.js / WebGL", "TypeScript", "Tailwind CSS", "Framer Motion", "React Bits", "CodeDesign"],
    image: "/images/ribbon-dark.jpg",
    visualType: "webdev",
    deliverablesSummary: "Production TypeScript + Next.js + Three.js WebGL runtime.",
    aiNote: "Zero bloated builders — pure clean type-safe code.",
    ctaLabel: "START DEVELOPMENT CONSULTATION ↗",
    consultationKey: "webdev",
  },
];

export const TOOLKIT_INSTRUMENTS: ToolkitInstrument[] = [
  {
    id: "canva",
    name: "Canva",
    category: "design",
    badge: "KEY TOOL",
    role: "Empowering Clients With Editable Canva Systems",
    implementation:
      "Translates AVORA's locked vector typography, color harmonies, and grid rules into structured Canva Brand Kits and social templates.",
    whyAvora:
      "Gives clients total day-to-day agility without sacrificing brand consistency.",
  },
  {
    id: "illustrator",
    name: "Adobe Illustrator",
    category: "design",
    role: "Precision Logo Geometry & Garment Separations",
    implementation:
      "Golden-ratio grid calibration, custom letterforms, and print-ready vector files for branding and apparel screen separations.",
    whyAvora:
      "Mathematical control across vector anchor points at every scale.",
  },
  {
    id: "figma",
    name: "Figma",
    category: "design",
    role: "Design Tokens, UI Systems & Prototyping",
    implementation:
      "Auto-layout hierarchies, multi-breakpoint web art direction, and tokenized variable libraries.",
    whyAvora:
      "Bridges visual exploration and clean React/Tailwind component architecture.",
  },
  {
    id: "photoshop",
    name: "Adobe Photoshop",
    category: "design",
    role: "Editorial Key Visuals & Streetwear Mockups",
    implementation:
      "High-fashion campaign compositing, poster textures, and tactile fabric/print garment visualizations.",
    whyAvora:
      "Captures physical ink, cotton, and surface materiality digitally.",
  },
  {
    id: "react",
    name: "React 18 / 19",
    category: "engineering",
    role: "Interactive Component Runtime",
    implementation:
      "Powers reactive studio stages, consultation wizards, and zero-lag state transitions.",
    whyAvora:
      "Predictable, modular UI composition from small micro-controls to full apps.",
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "engineering",
    role: "Production App Router Flagships",
    implementation:
      "Server/Client component splitting, optimized font loading, and Vercel-native deployment.",
    whyAvora:
      "Delivers sub-second navigation and 99+ Lighthouse Core Web Vitals.",
  },
  {
    id: "threejs",
    name: "Three.js / WebGL",
    category: "engineering",
    role: "Real-Time 3D Scenes & Shaders",
    implementation:
      "Custom GPU-accelerated WebGL canvases, lighting, and pointer-reactive spatial geometry at 120 FPS.",
    whyAvora:
      "Turns flat web canvases into living 3D experiences.",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "engineering",
    role: "Tokenized Swiss Grid & Layout Utility Layer",
    implementation:
      "Clean utility-driven visual systems directly matching Figma spacing and typography scales.",
    whyAvora:
      "Zero CSS bloat with consistent cross-breakpoint parity.",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "engineering",
    role: "Pure Type Safety & Clean Architecture",
    implementation:
      "Strictly typed props, discipline configs, and multi-step onboarding schemas.",
    whyAvora:
      "Ensures rock-solid production reliability with zero silent errors.",
  },
  {
    id: "framer-motion",
    name: "Framer Motion",
    category: "engineering",
    role: "GPU-Accelerated Spring Physics",
    implementation:
      "Orchestrates scroll-linked transforms, sticky cards, and tactile micro-interactions.",
    whyAvora:
      "Gives every UI response natural momentum and physical presence.",
  },
];

export const ATELIER_PILLARS = [
  {
    id: "multidisciplinary",
    num: "01 // Core Discipline",
    title: "Multidisciplinary",
    desc: "Branding, graphics, streetwear apparel, UI/UX and fullstack web experiences.",
    image: "/images/service-branding.jpg",
    stat: "07",
  },
  {
    id: "design-first",
    num: "02 // Creative Direction",
    title: "Design-First",
    desc: "Rigorous typography, grid architecture, and physical tactile materiality.",
    image: "/images/service-logo.jpg",
    stat: "8pt",
  },
  {
    id: "engineering",
    num: "03 // Living Digital Code",
    title: "Engineering",
    desc: "Production React, Next.js, and Three.js WebGL with 120 FPS performance.",
    image: "/images/ribbon-dark.jpg",
    stat: "120 FPS",
  },
  {
    id: "direct-atelier",
    num: "04 // Studio Partnership",
    title: "Direct Atelier",
    desc: "Unfiltered creative collaboration directly with the designer and developer.",
    image: "/images/service-graphic.jpg",
    stat: "1:1",
  },
];

export const CREATIVE_PRINCIPLES = [
  {
    num: "01",
    tag: "CLARITY OF FORM",
    title: "Intentionality Over Noise",
    desc: "Every ligature cut, grid coordinate, and whitespace ratio exists for a reason. We strip away superficial decoration until only essential, memorable design remains.",
  },
  {
    num: "02",
    tag: "TACTILE RESONANCE",
    title: "Materiality in Every Medium",
    desc: "Whether specified for high-density silicone puff prints on 480gsm combed cotton or rendered inside real-time 3D WebGL transmission shaders, the work must feel physically alive.",
  },
  {
    num: "03",
    tag: "SEAMLESS TRANSLATION",
    title: "Artistry Meets Clean Code",
    desc: "Bridging the divide between visionary art direction and production-grade engineering. Design files and live codebases speak the same uncompromising language.",
  },
];

export const PACKAGES: PackageScope[] = [
  {
    id: "brand-starter",
    num: "01",
    name: "BRAND STARTER",
    badge: "IDENTITY & DIRECTION",
    timeline: "2–3 Weeks",
    tagline: "Foundation Identity System",
    deliverables: [
      "Primary & Secondary Logo Marks",
      "Construction Grid & Clearspace Rules",
      "Typography Hierarchy & Font Pairing",
      "Curated Brand Color Palette",
      "Business Card & Stationery Suite",
      "Core Brand Guidelines PDF",
    ],
    image: "/images/service-logo.jpg",
    visualType: "image",
  },
  {
    id: "digital-presence",
    num: "02",
    name: "DIGITAL PRESENCE",
    badge: "MOST POPULAR",
    popular: true,
    timeline: "3–5 Weeks",
    tagline: "UI/UX, Web Design & Modern Online Experience",
    deliverables: [
      "Digital Brand Identity & Visual Language",
      "User Flow & Wireframe Architecture",
      "High-Fidelity UI/UX Design System in Figma",
      "Responsive Breakpoints (Desktop, Tablet, Mobile)",
      "Modern Website Design & Interactive Prototyping",
      "Clean Web Development Implementation Spec / Code Handoff",
    ],
    image: "/images/service-graphic.jpg",
    visualType: "uiux",
  },
  {
    id: "web-experience",
    num: "03",
    name: "WEB EXPERIENCE",
    badge: "BESPOKE EXPERIENCE",
    timeline: "4–6 Weeks",
    tagline: "Design + Frontend Development",
    deliverables: [
      "Custom Creative Web Art Direction",
      "Bespoke Interactive UI/UX Architecture",
      "Full React / Next.js Production Build",
      "Interactive 3D / Three.js WebGL Accents",
      "Smooth Momentum Scroll & Page Transitions",
      "SEO & Lighthouse 95+ Performance Audit",
    ],
    image: "/images/ribbon-dark.jpg",
    visualType: "webdev",
  },
  {
    id: "complete-brand",
    num: "04",
    name: "COMPLETE BRAND",
    badge: "ALL-INCLUSIVE",
    timeline: "6–8 Weeks",
    tagline: "Full-Spectrum Design & Digital Ecosystem",
    deliverables: [
      "Full Brand Identity System & Guidelines",
      "Graphic Design Suite & Campaign Visuals",
      "Custom Apparel / Streetwear Merchandise Kit",
      "Complete Flagship Website (Design + Code)",
      "3D Interactive Visual Elements",
      "Priority Post-Launch Support & Evolution",
    ],
    image: "/images/service-branding.jpg",
    visualType: "image",
  },
];

export const CONSULTATION_DISCIPLINES: ConsultationDisciplineConfig[] = [
  {
    id: "logo",
    num: "01",
    tag: "01 // LOGO DESIGN ATELIER",
    title: "Logo Design",
    heading: "LET'S DESIGN YOUR LOGO.",
    cta: "START LOGO CONSULTATION ↗",
    step1Label: "Preferred Logo Type(s)",
    step1Options: ["Wordmark", "Lettermark", "Monogram", "Symbol / Icon", "Combination Mark", "Emblem", "Not sure yet"],
    step2Label: "Planned Logo Usage",
    step2Options: ["Website & App", "Apparel", "Packaging", "Social Media", "Stationery", "Pitch Decks", "Signage"],
  },
  {
    id: "branding",
    num: "02",
    tag: "02 // BRAND IDENTITY ARCHITECTURE",
    title: "Branding",
    heading: "BUILD YOUR BRAND.",
    cta: "START BRANDING CONSULTATION ↗",
    step1Label: "Brand Story & Positioning Scope",
    step1Options: ["Full Identity System", "Brand Refresh", "Brand Manual PDF", "Canva Kit", "Typography & Palette", "Packaging"],
    step2Label: "Brand Personality",
    step2Options: ["Minimal", "Bold / Brutalist", "Luxury", "Futuristic", "Editorial", "Human", "Experimental"],
  },
  {
    id: "graphic",
    num: "03",
    tag: "03 // EDITORIAL & DIGITAL VISUALS",
    title: "Graphic Design",
    heading: "LET'S CREATE THE VISUAL.",
    cta: "START GRAPHIC CONSULTATION ↗",
    step1Label: "What are you designing?",
    step1Options: ["Poster", "Social Media System", "Campaign Key Visual", "Event Creative", "Advertisement", "Presentation Deck", "Editorial / Book", "Marketing Collateral", "Other"],
    step2Label: "Preferred Output Format",
    step2Options: ["Editable Canva", "Figma Templates", "Print CMYK PDF", "Photoshop", "Illustrator Vector"],
  },
  {
    id: "apparel",
    num: "04",
    tag: "04 // STREETWEAR & FASHION CAPSULE",
    title: "Apparel Design",
    heading: "LET'S DESIGN WHAT PEOPLE WEAR.",
    cta: "START APPAREL CONSULTATION ↗",
    step1Label: "Product Garment(s)",
    step1Options: ["T-Shirt", "Hoodie", "Jacket / Outerwear", "Jersey", "Cap / Headwear", "Tote / Accessories", "Other"],
    step2Label: "Design Placements & Techniques",
    step2Options: ["Front Chest", "Oversized Back", "Sleeve Print", "Full Print / All-over", "Embroidery", "Typography Focus", "Graphic Illustration", "Puff Ink / Texture"],
  },
  {
    id: "uiux",
    num: "05",
    tag: "05 // DIGITAL PRODUCT & INTERACTION",
    title: "UI/UX Design",
    heading: "LET'S DESIGN THE EXPERIENCE.",
    cta: "START UI/UX CONSULTATION ↗",
    step1Label: "Product Type",
    step1Options: ["Mobile App (iOS/Android)", "SaaS Platform", "Web App", "Interactive Dashboard", "Consumer Digital Product", "Other"],
    step2Label: "Key Focus Areas",
    step2Options: ["User Flows & Wireframes", "Figma Design System", "Responsive UI", "Interactive Prototyping", "UX Audit"],
  },
  {
    id: "webdesign",
    num: "06",
    tag: "06 // IMMERSIVE EDITORIAL WEB DESIGN",
    title: "Web Design",
    heading: "LET'S DESIGN YOUR WEBSITE.",
    cta: "START WEB DESIGN CONSULTATION ↗",
    step1Label: "Website Type",
    step1Options: ["Creative Studio / Portfolio", "Business Flagship", "High-Converting Landing Page", "Editorial E-Commerce", "Personal / Founder Site", "Web App Showcase", "Other"],
    step2Label: "Visual Goals",
    step2Options: ["Editorial Pacing", "Asymmetric Swiss Grid", "Scroll Storytelling", "Responsive Breakpoints", "Conversion Focus"],
  },
  {
    id: "webdev",
    num: "07",
    tag: "07 // PRODUCTION ENGINEERING & WEBGL",
    title: "Web Development",
    heading: "LET'S BUILD IT.",
    cta: "START WEB DEV CONSULTATION ↗",
    step1Label: "Project Type",
    step1Options: ["Custom Web Application", "Interactive WebGL / 3D Experience", "Fullstack Next.js Flagship", "Shopify / E-Commerce Custom Build", "SaaS Dashboard / App", "Redesign + Replatforming"],
    step2Label: "Current Design & Asset Status",
    step2Options: ["Figma design ready to build", "Idea only — need design + dev", "Existing codebase needing rewrite"],
  },
];

export const ABOUT_8_STEPS = [
  { num: "01", label: "DISCOVER", title: "Discovery & Audit", desc: "Mapping goals, visual references, audience context, and technical constraints." },
  { num: "02", label: "DEFINE", title: "Strategic Foundation", desc: "Locking core positioning, structural architecture, and clear project milestones." },
  { num: "03", label: "EXPLORE", title: "Visual Territories", desc: "Exploring typographic tension, geometric marks, 3D shaders, and garment silhouettes." },
  { num: "04", label: "DESIGN", title: "Precision Craft", desc: "Executing final Figma systems, vector marks, brand manuals, and apparel tech packs." },
  { num: "05", label: "REFINE", title: "Optical Calibration", desc: "Refining kerning, contrast ratios, layout rhythm, and interactive easing curves." },
  { num: "06", label: "BUILD", title: "Clean Engineering", desc: "Building responsive Next.js, TypeScript, Tailwind CSS, Lenis, and Three.js WebGL code." },
  { num: "07", label: "TEST", title: "Viewport & FPS QA", desc: "Testing mobile/tablet/desktop viewports, accessibility contrast, and 120 FPS motion budgets." },
  { num: "08", label: "DELIVER", title: "Production Handoff", desc: "Deploying live to Vercel alongside native source files and editable Canva Brand Kits." },
];

export const COUNTRY_CODES = [
  { code: "+91", flag: "🇮🇳", label: "India" },
  { code: "+1", flag: "🇺🇸", label: "United States" },
  { code: "+44", flag: "🇬🇧", label: "United Kingdom" },
  { code: "+971", flag: "🇦🇪", label: "UAE" },
  { code: "+65", flag: "🇸🇬", label: "Singapore" },
  { code: "+49", flag: "🇩🇪", label: "Germany" },
  { code: "+33", flag: "🇫🇷", label: "France" },
  { code: "+61", flag: "🇦🇺", label: "Australia" },
  { code: "+81", flag: "🇯🇵", label: "Japan" },
  { code: "+1", flag: "🇨🇦", label: "Canada" },
];

export interface SelectedWorkItem {
  id: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  liveUrl: string;
  repoUrl: string;
}

// Real, shipped projects by Kumar Shaurya (live links verified from GitHub).
export const SELECTED_WORK: SelectedWorkItem[] = [
  {
    id: "vyora",
    name: "VYORA",
    category: "AI Product · Web App",
    description:
      "Turns YouTube lectures into a study companion: timestamped Q&A, summaries in 14 languages, flashcards, quizzes, mind-maps and exam notes.",
    stack: ["React", "FastAPI", "Gemini AI", "Supabase"],
    liveUrl: "https://vyora-6cis.vercel.app/",
    repoUrl: "https://github.com/Kshaurya-07/VYORA",
  },
  {
    id: "storagevault",
    name: "StorageVault",
    category: "Cloud Storage · Web App",
    description:
      "File storage backed by your own Telegram account, with large-file splitting, multilingual AI search and a live dashboard.",
    stack: ["Next.js", "TypeScript", "Telegram MTProto", "Redis"],
    liveUrl: "https://storagevault-jl2g.onrender.com/",
    repoUrl: "https://github.com/Kshaurya-07/StorageVault",
  },
  {
    id: "jarvis",
    name: "Jarvis",
    category: "AI Assistant · PWA",
    description:
      "A voice-first personal AI companion in active development, running across phone, laptop and tablet with connectors, reminders and device controls.",
    stack: ["Python", "FastAPI", "Gemini AI", "PWA"],
    liveUrl: "https://jarvis-kumar-shaurya.vercel.app/",
    repoUrl: "https://github.com/Kshaurya-07/Jarvis",
  },
  {
    id: "nexa",
    name: "NEXA",
    category: "Campus Platform · Team Glitchers",
    description:
      "A connected-campus platform experience created and designed with Team Glitchers, with an adaptive, fully-packed landing experience.",
    stack: ["Web Design", "UI/UX", "Motion"],
    liveUrl: "https://nexa-liard-seven.vercel.app",
    repoUrl: "https://github.com/Kshaurya-07/NEXA",
  },
  {
    id: "campuseats",
    name: "CampusEats",
    category: "Food Delivery · Campus Product",
    description:
      "Quick, reliable and affordable food delivery from VIT-AP Food Street to your doorstep, built around short lunch breaks and long queues.",
    stack: ["Web App", "UI/UX", "Product Design"],
    liveUrl: "https://campus-eats-plum.vercel.app",
    repoUrl: "https://github.com/Kshaurya-07/CampusEats",
  },
  {
    id: "papervault",
    name: "Papervault",
    category: "EdTech · Campus Portal",
    description:
      "A VIT-AP question papers and notes portal with crowdsourced papers, admin-verified notes and AI analysis, built with Kunal Ugale.",
    stack: ["React", "Vite", "Firebase", "Three.js"],
    liveUrl: "https://kunal4060.github.io/papervault/",
    repoUrl: "https://github.com/kunal4060/papervault",
  },
];
