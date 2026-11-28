export interface StudioCase {
  id: string;
  category: "Web & 3D" | "Telegram Apps" | "Automation";
  title: string;
  subtitle: string;
  summary: string;
  deliverables: string[];
  stack: string;
  timeline: string;
  image: string;
  alt: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  priceUsd: string;
  turnaround: string;
  idealFor: string;
  features: string[];
}

export interface PaymentRail {
  id: string;
  name: string;
  coverage: string;
  details: string;
}

export const STUDIO_CASES: StudioCase[] = [
  {
    id: "valmont-horlogerie",
    category: "Web & 3D",
    title: "Valmont & Fils Interactive 3D Flagship",
    subtitle: "Luxury Horology Editorial + WebGL Calibre",
    summary:
      "Bilingual editorial showcase featuring a real-time Three.js exploded tourbillon movement, scroll-driven camera choreography, loupe macro inspection, and full static SSR export.",
    deliverables: [
      "Custom Three.js 3D calibre with 8-layer exploded view",
      "RU / EN localization with URL state synchronization",
      "SEO metadata, WebP image pipeline, static export",
    ],
    stack: "Next.js 16, React 19, Three.js, Framer Motion, GSAP",
    timeline: "5 days",
    image: "/images/valmont-hero.webp",
    alt: "Valmont & Fils luxury watch 3D showcase landing page",
    liveUrl: "https://frenzlyss-sketch.github.io/valmont-horlogerie/?lang=en",
    liveLabel: "Open Live 3D Site (EN)",
  },
  {
    id: "millarti-krasnodar",
    category: "Web & 3D",
    title: "Millarti Bespoke Kitchen & Millwork Showcase",
    subtitle: "Editorial Architecture + Kitchen Price Configurator",
    summary:
      "Warm stone editorial flagship for a Krasnodar custom furniture factory featuring an interactive kitchen length estimator, facade selector, and direct Telegram/MAX lead routing.",
    deliverables: [
      "Interactive linear-meter kitchen budget calculator",
      "Cormorant Garamond editorial typography & custom WebP renders",
      "Direct MAX messenger and Telegram intake with static SSR",
    ],
    stack: "Next.js 16, React 19, Tailwind CSS v4, Framer Motion",
    timeline: "3 days",
    image: "/images/case-millarti.webp",
    alt: "Millarti bespoke kitchen factory website and estimator",
    liveUrl: "https://frenzlyss-sketch.github.io/millarti-krasnodar/",
    liveLabel: "Open Live Site",
  },
  {
    id: "stroikaveka-nsk",
    category: "Web & 3D",
    title: "Stroyka Veka Renovation & Estimate Portal",
    subtitle: "Swiss Grid Transparency + Turnkey Budget Planner",
    summary:
      "High-clarity Swiss typographic showcase for a Novosibirsk turnkey renovation company with a square-meter cost/duration planner and staged payment milestones.",
    deliverables: [
      "Real-time area & tier renovation estimator with week counter",
      "Clean geometric Swiss layout optimized for fast lead capture",
      "Direct MAX & Telegram specification pre-fill workflow",
    ],
    stack: "Next.js 16, React 19, TypeScript, Tailwind CSS v4",
    timeline: "3 days",
    image: "/images/case-stroikaveka.webp",
    alt: "Stroyka Veka Novosibirsk renovation portal showcase",
    liveUrl: "https://frenzlyss-sketch.github.io/stroikaveka-nsk/",
    liveLabel: "Open Live Site",
  },
  {
    id: "dentcity-spb",
    category: "Web & 3D",
    title: "Dent City Clinical Network Flagship",
    subtitle: "Calm Mineral Palette + Multi-Branch Booking",
    summary:
      "Serene architectural healthcare site for a three-clinic dental network in Saint Petersburg with branch selection, treatment direction switcher, and one-tap messenger booking.",
    deliverables: [
      "Interactive specialty tabs and multi-branch clinic routing",
      "Mineral sage wellness design system with high-contrast legibility",
      "MAX bot, Telegram bot, and WhatsApp patient intake integration",
    ],
    stack: "Next.js 16, React 19, Framer Motion, Tailwind CSS v4",
    timeline: "3 days",
    image: "/images/case-dentcity.webp",
    alt: "Dent City Saint Petersburg dental network flagship",
    liveUrl: "https://frenzlyss-sketch.github.io/dentcity-spb/",
    liveLabel: "Open Live Site",
  },
  {
    id: "yugstroysegment-sochi",
    category: "Web & 3D",
    title: "YugStroySegment Sochi Terrain & Logistics",
    subtitle: "Truckload Volume Calculator + Coastal Landscape",
    summary:
      "Deep pine editorial storefront for a Sochi soil and landscaping producer featuring an interactive truckload cubic-meter calculator, vehicle access matcher, and rapid dispatch flow.",
    deliverables: [
      "Dynamic cubic-meter volume & dump-truck capacity calculator",
      "Bespoke Sochi landscape WebP visuals & promotional offer logic",
      "Direct Telegram and WhatsApp order handoff with payload summary",
    ],
    stack: "Next.js 16, React 19, Tailwind CSS v4, Lucide UI",
    timeline: "3 days",
    image: "/images/case-yugstroysegment.webp",
    alt: "YugStroySegment Sochi landscaping and soil logistics website",
    liveUrl: "https://frenzlyss-sketch.github.io/yugstroysegment-sochi/",
    liveLabel: "Open Live Site",
  },
  {
    id: "telegram-commerce-tma",
    category: "Telegram Apps",
    title: "Telegram Mini App & AI Concierge Bot",
    subtitle: "In-Chat Storefront, Booking & CRM Routing",
    summary:
      "End-to-end Telegram WebApp storefront paired with an async aiogram 3 backend, instant lead notifications, catalog filtering, and automated AI pre-qualification.",
    deliverables: [
      "Responsive React Mini App inside Telegram WebView",
      "Async Python aiogram 3 bot with admin CRM alerts",
      "Database persistence and payment webhook flow",
    ],
    stack: "Next.js, Telegram WebApp SDK, Python 3.12, aiogram 3",
    timeline: "4 days",
    image: "/images/studio-tma.webp",
    alt: "Telegram Mini App interface and bot backend architecture",
  },
  {
    id: "saas-studio-flagship",
    category: "Web & 3D",
    title: "SaaS & Product Launch Architecture",
    subtitle: "Conversion-Focused Editorial Landing System",
    summary:
      "High-contrast editorial design built to load fast under Core Web Vitals, pairing bespoke typography with interactive pricing configurators and clean responsive layouts.",
    deliverables: [
      "Pre-rendered HTML with semantic headings and Open Graph",
      "Interactive product configurator or booking flow",
      "Dockerized or static edge deployment ready for custom domains",
    ],
    stack: "Next.js App Router, Tailwind CSS v4, TypeScript",
    timeline: "3 days",
    image: "/images/studio-showcase.webp",
    alt: "Minimalist studio laptop displaying responsive SaaS landing architecture",
  },
  {
    id: "python-data-pipeline",
    category: "Automation",
    title: "High-Throughput Catalog & Lead Scraper",
    subtitle: "Headless Browser Automation & Structured Exports",
    summary:
      "Resilient Python collection pipelines turning JavaScript-rendered catalogs, directories, and pricing feeds into clean CSV, JSON, PostgreSQL, or Google Sheets deliverables.",
    deliverables: [
      "Playwright and aiohttp async worker with retry logic",
      "Deduplicated Excel, CSV, or REST API JSON exports",
      "Scheduled background runner with Telegram error alerts",
    ],
    stack: "Python 3.12, Playwright, aiohttp, Pydantic",
    timeline: "2 days",
    image: "/images/studio-automation.webp",
    alt: "Python data extraction pipeline outputting structured analytics",
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "starter-landing",
    name: "Launch Sprint",
    priceUsd: "$180",
    turnaround: "2 to 3 days",
    idealFor: "Founders, agencies, or automation utilities needing immediate traction.",
    features: [
      "Custom SSR/SSG Next.js landing page or Python scraper script",
      "SEO tags, Open Graph cards, sitemap, and mobile polish",
      "Deployed live to Vercel, Netlify, or GitHub Pages",
      "Clean TypeScript or Python source repository handover",
    ],
  },
  {
    id: "flagship-3d-tma",
    name: "Signature Build",
    priceUsd: "$390",
    turnaround: "4 to 6 days",
    idealFor: "Brands wanting a Three.js 3D showcase, multi-section site, or Telegram Mini App.",
    features: [
      "Interactive Three.js 3D product stage or full Telegram Mini App",
      "Custom editorial design system, WebP assets, and smooth motion",
      "Backend bot or interactive lead/booking intake workflow",
      "Full source handover + 14 days post-launch technical support",
    ],
  },
  {
    id: "full-product-system",
    name: "Full Product System",
    priceUsd: "$790",
    turnaround: "7 to 12 days",
    idealFor: "Startups shipping a complete web app, AI assistant, database, and payment flow.",
    features: [
      "Next.js frontend + FastAPI / Supabase database architecture",
      "AI integration, admin dashboard, and Telegram ops notifications",
      "Containerized Dockerfile setup + CI/CD deployment pipeline",
      "Priority revisions and 30 days of production support",
    ],
  },
];

export const PAYMENT_RAILS: PaymentRail[] = [
  {
    id: "usdt",
    name: "USDT / USDC (TRC-20, TON, Arbitrum)",
    coverage: "Worldwide, instant settlement",
    details: "Zero banking friction for direct Web3, US, EU, UK, and UAE clients.",
  },
  {
    id: "easystaff",
    name: "EasyStaff International Invoice",
    coverage: "EU, UK, US corporate cards & SEPA/SWIFT",
    details: "Receive a formal EU/global corporate B2B invoice payable by Visa, Mastercard, or wire transfer.",
  },
  {
    id: "lavatop",
    name: "Lava.top Digital Checkout",
    coverage: "Global Visa / Mastercard / Apple Pay",
    details: "Direct card checkout link in USD or EUR for fast milestone and fixed-price orders.",
  },
];
