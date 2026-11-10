"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Building2, Server, Sliders, CheckCircle2 } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";

export default function EnterpriseSolutionsSection() {
  const { openQuoteModal } = useQuote();

  return (
    <section className="py-20 lg:py-32 bg-oden-ivory border-b border-oden-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Narrative & Procurement Pillars (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-oden-petrol font-semibold">
              06 / Corporate Fleet Services
            </span>

            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-oden-charcoal tracking-tight leading-[1.1]">
              Reliable Hardware. <br />
              Ready for Business.
            </h2>

            <p className="text-base sm:text-lg text-oden-slate leading-relaxed font-normal">
              Whether equipping a 30-engineer dev department, deploying bank branch systems, or executing a corporate hardware refresh, ODEN eliminates capital expenditure bloat with uniform, certified hardware fleets.
            </p>

            {/* 3 Solution Blocks */}
            <div className="space-y-4 pt-2">
              <div className="p-5 rounded-xl bg-white border border-oden-border shadow-subtle space-y-1">
                <div className="flex items-center space-x-2 text-oden-charcoal font-heading font-bold text-sm">
                  <Building2 className="w-4 h-4 text-oden-petrol" />
                  <span>Bulk Hardware Procurement</span>
                </div>
                <p className="text-xs text-oden-slate leading-relaxed pl-6">
                  Standardize across 20 to 500+ identical systems, simplifying internal IT imaging, peripheral compatibility, and spare parts management.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white border border-oden-border shadow-subtle space-y-1">
                <div className="flex items-center space-x-2 text-oden-charcoal font-heading font-bold text-sm">
                  <Sliders className="w-4 h-4 text-oden-petrol" />
                  <span>Custom Hardware Configurations</span>
                </div>
                <p className="text-xs text-oden-slate leading-relaxed pl-6">
                  Upgraded high-frequency RAM (up to 64GB/128GB), ultra-fast PCIe NVMe drives, client BIOS asset tagging, and corporate OS pre-imaging prior to dispatch.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white border border-oden-border shadow-subtle space-y-1">
                <div className="flex items-center space-x-2 text-oden-charcoal font-heading font-bold text-sm">
                  <Server className="w-4 h-4 text-oden-petrol" />
                  <span>Dedicated Corporate SLA & Replacement</span>
                </div>
                <p className="text-xs text-oden-slate leading-relaxed pl-6">
                  Direct priority communication line with our lead hardware engineers and guaranteed rapid unit replacement so your employees never lose billable hours.
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={() => openQuoteModal("Enterprise Bulk Procurement RFP")}
                className="inline-flex items-center justify-center px-6 py-3.5 bg-oden-charcoal hover:bg-oden-petrol text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors shadow-subtle"
              >
                <span>Discuss Your Requirements</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>

              <Link
                href="/enterprise-solutions"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-white border border-oden-border hover:bg-oden-stone/40 text-oden-charcoal text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors shadow-subtle"
              >
                <span>Explore Solutions Page</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Corporate IT Infrastructure Photograph (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-[22px] overflow-hidden bg-oden-graphite border border-oden-border shadow-editorial">
              <img
                src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80"
                alt="Corporate IT Hardware Deployment"
                className="w-full h-[480px] object-cover filter contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-oden-graphiteDark/90 via-transparent to-transparent opacity-85" />
              
              <div className="absolute bottom-6 inset-x-6 bg-white/95 backdrop-blur-md p-5 rounded-xl border border-oden-border text-oden-charcoal shadow-subtle">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-oden-petrol font-semibold">
                    Procurement Case Insight
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded">
                    65% CapEx Saved
                  </span>
                </div>
                <h4 className="text-sm font-heading font-bold text-oden-charcoal">
                  Software Engineering Center Deployment
                </h4>
                <p className="text-xs text-oden-slate mt-1 leading-relaxed">
                  "ODEN supplied our engineering center with 120 Dell Latitude units in custom 32GB configurations. Rock-solid performance with zero failure rate."
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
