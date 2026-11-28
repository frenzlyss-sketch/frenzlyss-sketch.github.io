"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Menu, X } from "lucide-react";
import { PAYMENT_RAILS, SERVICE_PACKAGES, STUDIO_CASES } from "@/data/studio";
import ScopeBriefBuilder from "@/components/ScopeBriefBuilder";

const CATEGORIES = ["All", "Web & 3D", "Telegram Apps", "Automation"] as const;

export default function StudioExperience() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [selectedPackageId, setSelectedPackageId] = useState("flagship-3d-tma");
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleCases = useMemo(() => {
    if (activeCategory === "All") return STUDIO_CASES;
    return STUDIO_CASES.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleChoosePackage = (packageId: string) => {
    setSelectedPackageId(packageId);
    const el = document.getElementById("brief");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 bg-[#F8F7F4]/92 backdrop-blur-md border-b border-[#E2DFD7]">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 h-20 flex items-center justify-between gap-6">
          <a href="#top" className="flex items-center gap-3 focus:outline-none">
            <span className="w-7 h-7 bg-[#121316] text-white flex items-center justify-center text-xs font-semibold tracking-tight shrink-0">
              FS
            </span>
            <span className="text-base sm:text-lg font-semibold tracking-[0.06em] uppercase whitespace-nowrap text-[#121316]">
              Frenzlys Studio
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-9"
          >
            {[
              { href: "#work", label: "Selected Work" },
              { href: "#pricing", label: "USD Pricing" },
              { href: "#payments", label: "Global Settlement" },
              { href: "#brief", label: "Project Brief" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs uppercase tracking-[0.18em] text-[#525866] hover:text-[#121316] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://frenzlyss-sketch.github.io/valmont-horlogerie/?lang=en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-[0.16em] text-[#1D4ED8] hover:text-[#1E40AF] transition-colors whitespace-nowrap"
            >
              3D Live Demo
            </a>
            <a
              href="#brief"
              className="px-5 py-3 bg-[#121316] text-white text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
            >
              Start Brief
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="md:hidden p-2 text-[#121316]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-[#E2DFD7] bg-[#F8F7F4] px-6 py-5 space-y-3">
            {[
              { href: "#work", label: "Selected Work" },
              { href: "#pricing", label: "USD Pricing" },
              { href: "#payments", label: "Global Settlement" },
              { href: "#brief", label: "Project Brief" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-sm uppercase tracking-[0.16em] py-1.5 text-[#121316]"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section id="top" className="pt-14 pb-20 lg:pt-20 lg:pb-28">
          <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0.9, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-7"
            >
              <p className="text-xs uppercase tracking-[0.22em] text-[#1D4ED8] font-semibold">
                Web Engineering · Three.js 3D · Telegram Apps
              </p>

              <h1 className="text-4xl sm:text-6xl lg:text-[4.1rem] font-semibold tracking-[-0.03em] leading-[1.03] text-[#121316]">
                Production websites &amp; automation engineered{" "}
                <span className="font-serif-accent italic font-normal text-[#1D4ED8]">
                  without agency overhead
                </span>
              </h1>

              <p className="text-base sm:text-lg leading-[1.7] text-[#525866] max-w-xl">
                I build fast Next.js SSR flagships, interactive Three.js 3D
                product showcases, Telegram Mini Apps with aiogram 3 backends,
                and Playwright data pipelines for founders and digital teams
                worldwide.
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#121316] text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#1D4ED8] transition-colors"
                >
                  Inspect Live Builds
                  <ArrowDown className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#pricing"
                  className="text-xs uppercase tracking-[0.2em] text-[#121316] py-2 border-b border-[#121316] hover:text-[#1D4ED8] hover:border-[#1D4ED8] transition-colors"
                >
                  Fixed USD Packages
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0.9, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden bg-[#EFEDE7] border border-[#E2DFD7] aspect-[16/11] group">
                <Image
                  src="/images/studio-showcase.webp"
                  alt="Frenzlys Studio Next.js and Three.js product showcase"
                  width={1280}
                  height={880}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Architectural Obsidian Statement Bar */}
        <section className="bg-[#121316] text-white py-10 border-y border-[#24262C]">
          <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Pre-Rendered SSR",
                desc: "Next.js static & server exports tuned for Core Web Vitals.",
              },
              {
                title: "Interactive WebGL",
                desc: "Custom Three.js lighting, materials, and scroll camera rigs.",
              },
              {
                title: "Telegram Native",
                desc: "WebApp stores, payments, and async Python aiogram bots.",
              },
              {
                title: "Source Handover",
                desc: "Clean TypeScript and Python repositories built to scale.",
              },
            ].map((item) => (
              <div key={item.title} className="space-y-1.5">
                <h2 className="text-sm font-semibold tracking-[0.06em] uppercase text-white">
                  {item.title}
                </h2>
                <p className="text-sm text-[#9DA3AF] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Work Section */}
        <section id="work" className="py-24 lg:py-32">
          <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E2DFD7]">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#1D4ED8] font-semibold mb-2">
                  Engineering Portfolio
                </p>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] text-[#121316]">
                  Live demos &amp; production systems
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter projects by discipline"
                className="flex flex-wrap gap-5"
              >
                {CATEGORIES.map((category) => {
                  const active = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(category)}
                      className={`text-xs uppercase tracking-[0.18em] pb-1.5 border-b transition-colors cursor-pointer ${
                        active
                          ? "border-[#1D4ED8] text-[#121316] font-semibold"
                          : "border-transparent text-[#525866] hover:text-[#121316]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-14 pt-12">
              {visibleCases.map((project) => (
                <article
                  key={project.id}
                  className="bg-white border border-[#E2DFD7] flex flex-col justify-between group"
                >
                  <div>
                    <div className="overflow-hidden aspect-[16/10] bg-[#EFEDE7]">
                      <Image
                        src={project.image}
                        alt={project.alt}
                        width={1200}
                        height={750}
                        sizes="(max-width: 768px) 100vw, 48vw"
                        className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="p-7 sm:p-9 space-y-4">
                      <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.18em]">
                        <span className="text-[#1D4ED8] font-semibold">
                          {project.category}
                        </span>
                        <span className="text-[#767C89] tabular-nums">
                          {project.timeline} delivery
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#121316]">
                        {project.title}
                      </h3>

                      <p className="text-sm text-[#525866] leading-relaxed">
                        {project.summary}
                      </p>

                      <ul className="space-y-2 pt-2 text-sm text-[#121316]">
                        {project.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2.5">
                            <Check className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-7 sm:px-9 py-5 border-t border-[#E2DFD7] bg-[#F8F7F4] flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#525866]">{project.stack}</span>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-semibold text-[#121316] hover:text-[#1D4ED8] transition-colors"
                      >
                        {project.liveLabel}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <a
                        href="#brief"
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-semibold text-[#121316] hover:text-[#1D4ED8] transition-colors"
                      >
                        Request Similar Build
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Transparent USD Pricing */}
        <section
          id="pricing"
          className="py-24 lg:py-32 bg-[#EFEDE7] border-t border-[#E2DFD7]"
        >
          <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="max-w-2xl mb-14 space-y-3">
              <p className="text-xs uppercase tracking-[0.22em] text-[#1D4ED8] font-semibold">
                Fixed-Scope Rates
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] text-[#121316]">
                Predictable USD pricing before line one is written
              </h2>
              <p className="text-base text-[#525866]">
                Direct execution with no middlemen. Milestones split evenly or
                cleared upon verified staging preview.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {SERVICE_PACKAGES.map((pkg, idx) => {
                const featured = idx === 1;
                return (
                  <div
                    key={pkg.id}
                    className={`p-8 sm:p-10 border flex flex-col justify-between ${
                      featured
                        ? "bg-[#121316] text-white border-[#121316]"
                        : "bg-white text-[#121316] border-[#E2DFD7]"
                    }`}
                  >
                    <div className="space-y-5">
                      <div className="flex items-baseline justify-between gap-4">
                        <span
                          className={`text-xs uppercase tracking-[0.18em] font-semibold ${
                            featured ? "text-[#93C5FD]" : "text-[#1D4ED8]"
                          }`}
                        >
                          {pkg.turnaround}
                        </span>
                        <span
                          className={`text-3xl font-semibold tabular-nums ${
                            featured ? "text-white" : "text-[#121316]"
                          }`}
                        >
                          {pkg.priceUsd}
                        </span>
                      </div>

                      <h3 className="text-2xl font-semibold">{pkg.name}</h3>

                      <p
                        className={`text-sm leading-relaxed ${
                          featured ? "text-[#B4BAC5]" : "text-[#525866]"
                        }`}
                      >
                        {pkg.idealFor}
                      </p>

                      <ul className="space-y-3 pt-4 border-t border-current/15 text-sm">
                        {pkg.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <Check
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                featured ? "text-[#93C5FD]" : "text-[#1D4ED8]"
                              }`}
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-8">
                      <button
                        type="button"
                        onClick={() => handleChoosePackage(pkg.id)}
                        className={`w-full py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer ${
                          featured
                            ? "bg-white text-[#121316] hover:bg-[#93C5FD]"
                            : "bg-[#121316] text-white hover:bg-[#1D4ED8]"
                        }`}
                      >
                        Configure {pkg.name}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Global Payment Rails */}
        <section
          id="payments"
          className="py-20 lg:py-24 bg-[#F8F7F4] border-t border-[#E2DFD7]"
        >
          <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="mb-10 max-w-2xl space-y-2">
              <p className="text-xs uppercase tracking-[0.22em] text-[#1D4ED8] font-semibold">
                Cross-Border Billing
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#121316]">
                International payment rails for US, EU, UK &amp; Web3 teams
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PAYMENT_RAILS.map((rail) => (
                <div
                  key={rail.id}
                  className="bg-white border border-[#E2DFD7] p-7 space-y-3"
                >
                  <p className="text-xs uppercase tracking-[0.16em] text-[#1D4ED8] font-semibold">
                    {rail.coverage}
                  </p>
                  <h3 className="text-xl font-semibold text-[#121316]">
                    {rail.name}
                  </h3>
                  <p className="text-sm text-[#525866] leading-relaxed">
                    {rail.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ScopeBriefBuilder
          selectedPackageId={selectedPackageId}
          onSelectPackage={setSelectedPackageId}
        />
      </main>

      <footer className="bg-[#121316] text-white border-t border-[#24262C] py-14">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <span className="text-base font-semibold tracking-[0.1em] uppercase whitespace-nowrap block">
              Frenzlys Studio
            </span>
            <p className="text-sm text-[#9DA3AF] max-w-md">
              Independent product engineering studio building Next.js websites,
              Three.js 3D experiences, Telegram Mini Apps, and Python scrapers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.18em] text-[#D1D5DB]">
            <a
              href="https://frenzlyss-sketch.github.io/valmont-horlogerie/?lang=en"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#93C5FD] transition-colors"
            >
              Valmont 3D (EN)
            </a>
            <a
              href="https://github.com/frenzlyss-sketch"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#93C5FD] transition-colors"
            >
              GitHub
            </a>
            <a href="#brief" className="hover:text-[#93C5FD] transition-colors">
              Project Brief
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
