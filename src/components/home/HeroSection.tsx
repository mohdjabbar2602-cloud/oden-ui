"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, CheckCircle2, Award, Zap, Sliders, ArrowUpRight } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";

export default function HeroSection() {
  const { openQuoteModal } = useQuote();

  return (
    <section className="relative overflow-hidden bg-oden-ivory border-b border-oden-border pt-12 pb-20 lg:pt-20 lg:pb-28">
      {/* Subtle editorial paper ambient texture */}
      <div className="absolute inset-0 editorial-paper opacity-75 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Editorial Eyebrow */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-oden-border/70 gap-4">
          <div className="flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-widest text-oden-charcoal font-semibold">
              Certified Enterprise Hardware
            </span>
            <span className="text-oden-border">|</span>
            <span className="text-xs font-mono text-oden-slate">
              Corporate IT Lifecycle Solutions
            </span>
          </div>

          <div className="flex items-center space-x-4 text-xs font-mono text-oden-slate">
            <span>Standard: Grade A+ Functional & Cosmetic</span>
            <span className="text-oden-border">•</span>
            <span className="text-oden-petrol font-semibold">1-Year Warranty Included</span>
          </div>
        </div>

        {/* Master Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start mb-12">
          
          {/* Main Headline Block (7 cols) */}
          <div className="lg:col-span-8 space-y-6">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-extrabold text-oden-charcoal tracking-tight leading-[1.05]">
              Technology That Earns Its Second Life.
            </h1>

            <p className="text-lg sm:text-xl text-oden-slate font-normal leading-relaxed max-w-2xl">
              Professionally certified enterprise hardware, re-engineered for dependable performance and exceptional value. Sourced exclusively from Tier-1 corporate refresh cycles.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-oden-charcoal hover:bg-oden-petrol text-white text-xs font-semibold tracking-wider uppercase rounded-lg transition-colors shadow-subtle group"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Link>

              <button
                onClick={() => openQuoteModal()}
                className="inline-flex items-center justify-center px-7 py-3.5 bg-white hover:bg-oden-stone/40 text-oden-charcoal border border-oden-border text-xs font-semibold tracking-wider uppercase rounded-lg transition-colors shadow-subtle"
              >
                <span>Talk to Our Team</span>
              </button>
            </div>
          </div>

          {/* Right Column: Architectural Quality Thesis (4 cols offset) */}
          <div className="lg:col-span-4 bg-oden-stone/40 border border-oden-border rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-oden-border/60 pb-3">
              <span className="text-[11px] font-mono uppercase tracking-widest text-oden-slate font-semibold">
                The ODEN Standard
              </span>
              <span className="text-[11px] font-mono text-oden-petrol font-bold">
                0% Failure Target
              </span>
            </div>

            <p className="text-xs text-oden-slate leading-relaxed">
              We exclusively handle business fleets designed with magnesium-alloy roll cages, dual copper heat pipes, and socketed enterprise memory. Every system undergoes our 35-point diagnostic protocol before delivery.
            </p>

            <div className="pt-2 grid grid-cols-2 gap-3 text-xs">
              <div className="p-2.5 rounded-lg bg-white border border-oden-border/60">
                <span className="block font-mono text-oden-charcoal font-bold">35-Point</span>
                <span className="text-[10px] text-oden-slate">Diagnostic Pass</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-oden-border/60">
                <span className="block font-mono text-oden-charcoal font-bold">&gt;85% OEM</span>
                <span className="text-[10px] text-oden-slate">Battery Capacity</span>
              </div>
            </div>
          </div>

        </div>

        {/* Hero Product Visual Composition: Overlapping Asymmetrical Frame */}
        <div className="relative mt-8">
          {/* Main Visual Frame */}
          <div className="relative rounded-[22px] overflow-hidden bg-oden-graphite border border-oden-border shadow-editorial">
            <img
              src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1600&q=85"
              alt="ODEN Certified Enterprise Hardware"
              className="w-full h-[420px] sm:h-[520px] object-cover object-center filter contrast-[1.05]"
            />
            
            {/* Subtle Gradient Veil */}
            <div className="absolute inset-0 bg-gradient-to-t from-oden-graphiteDark/90 via-oden-graphiteDark/20 to-transparent pointer-events-none" />

            {/* Top-Right Badge */}
            <div className="absolute top-5 right-5 bg-white/90 backdrop-blur-md text-oden-charcoal text-[11px] font-mono uppercase tracking-wider px-3.5 py-1.5 rounded-lg border border-oden-border shadow-subtle flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              <span>Dell Latitude • ThinkPad • EliteBook Fleets</span>
            </div>

            {/* Bottom Caption Overlay */}
            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1 max-w-lg">
                <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-semibold">
                  Benchmarked Hardware Inventory
                </div>
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-white">
                  Ultralight Magnesium & Carbon-Fiber Chassis
                </h3>
                <p className="text-xs text-[#C8D2DC] leading-relaxed">
                  Dual-channel DDR4/DDR5 high-frequency memory, PCIe Gen4 NVMe solid-state storage, and Arctic MX-4 thermal paste re-application.
                </p>
              </div>

              <div className="flex items-center space-x-3 text-xs font-mono text-white/90">
                <div className="px-3 py-1.5 rounded-md bg-white/10 backdrop-blur-sm border border-white/10">
                  DoD 5220.22-M Sanitized
                </div>
                <div className="px-3 py-1.5 rounded-md bg-white/10 backdrop-blur-sm border border-white/10">
                  72-Hour Load Stress Tested
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
