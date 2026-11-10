"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export default function BrandIntroSection() {
  return (
    <section className="py-20 lg:py-32 bg-oden-stone border-b border-oden-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Top Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-oden-petrol font-semibold">
            01 / Brand Introduction
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-oden-charcoal tracking-tight leading-[1.1]">
            Built on Engineering. <br />
            Backed by Trust.
          </h2>
        </div>

        {/* Editorial Split Showcase: Full-Bleed Photograph & Deep Typography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Engineering Photography Frame (6 cols) */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[20px] overflow-hidden bg-white border border-oden-border shadow-elevated">
              <img
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80"
                alt="ODEN Diagnostic Engineering Bench"
                className="w-full h-[400px] sm:h-[480px] object-cover filter contrast-[1.05]"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 bg-white/95 backdrop-blur-md border-t border-oden-border flex items-center justify-between text-xs text-oden-charcoal">
                <span className="font-mono text-oden-petrol font-semibold">ODEN Technical Lab • Hyderabad</span>
                <span className="font-mono text-oden-slate">ISO-Standard Clean Bench</span>
              </div>
            </div>
          </div>

          {/* Editorial Text Narrative (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-lg sm:text-xl font-heading text-oden-charcoal font-medium leading-relaxed">
              We reject the notion that refurbished computing hardware should mean uncertain reliability or compromise. At ODEN Technologies, every system is approached as an exacting engineering project.
            </p>

            <div className="space-y-4 text-sm sm:text-base text-oden-slate leading-relaxed">
              <p>
                Headquartered in Hyderabad, ODEN operates as an enterprise hardware supplier dealing exclusively in pre-owned commercial computer systems—Dell Latitude, HP EliteBook, and Lenovo ThinkPad fleets.
              </p>
              <p>
                These business-grade machines were architected from the factory with modular magnesium chassis, dual thermal heatpipes, and military-spec component tolerances. We disassemble, ultrasonically clean, repaste with Arctic MX-4 compound, stress-test under load for 72 continuous hours, and certify each machine with a full 1-year comprehensive hardware warranty.
              </p>
            </div>

            {/* Editorial Principles List */}
            <div className="pt-4 border-t border-oden-border/70 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono text-oden-charcoal">
              <div className="flex items-start space-x-2">
                <span className="text-oden-petrol font-bold">•</span>
                <span>Tier-1 Enterprise Hardware Only</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-oden-petrol font-bold">•</span>
                <span>DoD 5220.22-M Data Sanitization</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-oden-petrol font-bold">•</span>
                <span>100% Original OEM Components</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-oden-petrol font-bold">•</span>
                <span>Direct Hyderabad Warranty SLA</span>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center text-xs font-mono font-semibold uppercase tracking-wider text-oden-charcoal hover:text-oden-petrol transition-colors group"
              >
                <span>Read Our Complete Engineering Story</span>
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
