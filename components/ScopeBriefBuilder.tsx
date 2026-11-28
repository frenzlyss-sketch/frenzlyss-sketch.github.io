"use client";

import React, { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { PAYMENT_RAILS, SERVICE_PACKAGES } from "@/data/studio";

interface ScopeBriefBuilderProps {
  selectedPackageId: string;
  onSelectPackage: (id: string) => void;
}

const DELIVERABLE_TYPES = [
  "Next.js SSR Landing or Multi-Page Website",
  "Three.js Interactive 3D Product Showcase",
  "Telegram Mini App + aiogram 3 Bot",
  "Python Playwright Scraper or Data Pipeline",
];

export default function ScopeBriefBuilder({
  selectedPackageId,
  onSelectPackage,
}: ScopeBriefBuilderProps) {
  const [deliverableType, setDeliverableType] = useState(DELIVERABLE_TYPES[0]);
  const [paymentRailId, setPaymentRailId] = useState(PAYMENT_RAILS[0].id);
  const [clientName, setClientName] = useState("");
  const [clientContact, setClientContact] = useState("");
  const [projectGoal, setProjectGoal] = useState("");
  const [copied, setCopied] = useState(false);

  const activePackage = useMemo(
    () =>
      SERVICE_PACKAGES.find((p) => p.id === selectedPackageId) ??
      SERVICE_PACKAGES[1],
    [selectedPackageId]
  );

  const activeRail = useMemo(
    () =>
      PAYMENT_RAILS.find((r) => r.id === paymentRailId) ?? PAYMENT_RAILS[0],
    [paymentRailId]
  );

  const generatedBrief = useMemo(() => {
    const lines = [
      "PROJECT BRIEF FOR FRENZLYS STUDIO",
      `Package: ${activePackage.name} (${activePackage.priceUsd}, ${activePackage.turnaround})`,
      `Scope Type: ${deliverableType}`,
      `Preferred Payment Rail: ${activeRail.name}`,
      clientName.trim() ? `Client / Company: ${clientName.trim()}` : null,
      clientContact.trim() ? `Reply Contact: ${clientContact.trim()}` : null,
      projectGoal.trim()
        ? `Goal & Notes: ${projectGoal.trim()}`
        : "Goal & Notes: Please share design references, target launch date, and key features.",
    ].filter(Boolean);
    return lines.join("\n");
  }, [
    activePackage,
    activeRail,
    clientContact,
    clientName,
    deliverableType,
    projectGoal,
  ]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="brief"
      className="py-24 lg:py-32 bg-[#FFFFFF] border-t border-[#E2DFD7]"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#1D4ED8] font-semibold">
              Start a Project
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.06] text-[#121316]">
              Generate a ready project brief in 30 seconds
            </h2>
            <p className="text-base leading-relaxed text-[#525866]">
              Configure your deliverable, fixed USD package, and settlement
              method. Copy the formatted specification below to start an
              immediate scoping conversation on GitHub, LaborX, Reddit, or your
              preferred messenger.
            </p>

            <div className="border border-[#E2DFD7] bg-[#F8F7F4] p-6 space-y-3">
              <p className="text-xs uppercase tracking-[0.18em] text-[#767C89] font-medium">
                Live Preview Summary
              </p>
              <div className="text-sm leading-relaxed text-[#121316] whitespace-pre-line">
                {generatedBrief}
              </div>
              <div className="pt-3 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#121316] text-white text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#1D4ED8] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Brief Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Project Brief
                    </>
                  )}
                </button>
                <a
                  href="https://github.com/frenzlyss-sketch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-[0.18em] text-[#121316] border-b border-[#121316] pb-0.5 hover:text-[#1D4ED8] hover:border-[#1D4ED8] transition-colors"
                >
                  GitHub Profile
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F8F7F4] border border-[#E2DFD7] p-7 sm:p-10 space-y-6">
            <div>
              <span className="block text-xs uppercase tracking-[0.18em] text-[#525866] mb-3 font-medium">
                1. Select Fixed Tier
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SERVICE_PACKAGES.map((pkg) => {
                  const selected = pkg.id === activePackage.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => onSelectPackage(pkg.id)}
                      className={`p-4 text-left border transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#121316] text-white border-[#121316]"
                          : "bg-white text-[#121316] border-[#E2DFD7] hover:border-[#121316]"
                      }`}
                    >
                      <span className="block text-xs opacity-75">
                        {pkg.turnaround}
                      </span>
                      <span className="block text-base font-semibold mt-1">
                        {pkg.name}
                      </span>
                      <span className="block text-lg font-semibold tabular-nums mt-1">
                        {pkg.priceUsd}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="deliverable-select"
                  className="block text-xs uppercase tracking-[0.18em] text-[#525866] mb-2 font-medium"
                >
                  2. Core Deliverable
                </label>
                <select
                  id="deliverable-select"
                  value={deliverableType}
                  onChange={(e) => setDeliverableType(e.target.value)}
                  className="w-full bg-white border border-[#D8D4C9] px-4 py-3 text-sm text-[#121316] focus:outline-none focus:border-[#1D4ED8]"
                >
                  {DELIVERABLE_TYPES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="rail-select"
                  className="block text-xs uppercase tracking-[0.18em] text-[#525866] mb-2 font-medium"
                >
                  3. Preferred Payment Method
                </label>
                <select
                  id="rail-select"
                  value={paymentRailId}
                  onChange={(e) => setPaymentRailId(e.target.value)}
                  className="w-full bg-white border border-[#D8D4C9] px-4 py-3 text-sm text-[#121316] focus:outline-none focus:border-[#1D4ED8]"
                >
                  {PAYMENT_RAILS.map((rail) => (
                    <option key={rail.id} value={rail.id}>
                      {rail.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="client-name"
                  className="block text-xs uppercase tracking-[0.18em] text-[#525866] mb-2 font-medium"
                >
                  Your Name or Company
                </label>
                <input
                  id="client-name"
                  type="text"
                  placeholder="Alex Carter, Northbridge Labs"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-white border border-[#D8D4C9] px-4 py-3 text-sm text-[#121316] placeholder:text-[#989EA9] focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>

              <div>
                <label
                  htmlFor="client-contact"
                  className="block text-xs uppercase tracking-[0.18em] text-[#525866] mb-2 font-medium"
                >
                  Your Reply Handle or Email
                </label>
                <input
                  id="client-contact"
                  type="text"
                  placeholder="@handle or name@company.com"
                  value={clientContact}
                  onChange={(e) => setClientContact(e.target.value)}
                  className="w-full bg-white border border-[#D8D4C9] px-4 py-3 text-sm text-[#121316] placeholder:text-[#989EA9] focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="project-goal"
                className="block text-xs uppercase tracking-[0.18em] text-[#525866] mb-2 font-medium"
              >
                Project Context & Deadline
              </label>
              <textarea
                id="project-goal"
                rows={3}
                placeholder="Describe what you are building, reference links, or target launch date."
                value={projectGoal}
                onChange={(e) => setProjectGoal(e.target.value)}
                className="w-full bg-white border border-[#D8D4C9] px-4 py-3 text-sm text-[#121316] placeholder:text-[#989EA9] focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
