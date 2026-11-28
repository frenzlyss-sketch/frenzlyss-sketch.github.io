import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const SITE_URL = "https://frenzlyss-sketch.github.io";

export const viewport: Viewport = {
  themeColor: "#F8F7F4",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Frenzlys Studio | Next.js, Three.js 3D & Telegram Mini Apps",
  description:
    "Full-stack web and automation engineering studio. Custom Next.js SSR websites, interactive Three.js 3D product showcases, Telegram Mini Apps, and Python data pipelines.",
  keywords: [
    "Next.js developer",
    "Three.js 3D website",
    "Telegram Mini App developer",
    "aiogram 3 bot developer",
    "Python Playwright scraper",
    "custom landing page engineering",
  ],
  authors: [{ name: "Frenzlys Studio" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Frenzlys Studio",
    title: "Frenzlys Studio | High-Craft Web, 3D & Automation Engineering",
    description:
      "Production Next.js websites, real-time Three.js product chambers, Telegram Mini Apps, and Python automation built to ship fast.",
    images: [
      {
        url: "/images/studio-showcase.webp",
        width: 1280,
        height: 853,
        alt: "Frenzlys Studio web and 3D software engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Frenzlys Studio | Web, 3D & Telegram Mini App Engineering",
    description:
      "Fast SSR websites, interactive WebGL showcases, and Telegram Mini Apps with transparent fixed USD pricing.",
    images: ["/images/studio-showcase.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#F8F7F4] text-[#121316] selection:bg-[#1D4ED8] selection:text-white">
        {children}
      </body>
    </html>
  );
}
