"use client";

import React from "react";
import Link from "next/link";
import { 
  ShieldCheck, 
  Cpu, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  Wrench, 
  Flame, 
  BatteryCharging, 
  HardDrive, 
  Sliders, 
  FileCheck,
  Check,
  Zap
} from "lucide-react";
import { PROCESS_STEPS, INSPECTION_POINTS_35 } from "@/data/process";
import { useQuote } from "@/context/QuoteContext";

export default function RefurbishmentProcessPage() {
  const { openQuoteModal } = useQuote();

  return (
    <div className="bg-white min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="bg-oden-navy text-white py-20 lg:py-28 relative overflow-hidden border-b border-oden-darkBorder">
        <div className="absolute inset-0 tech-grid-dark opacity-35 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
              <span className="w-2 h-2 rounded-full bg-oden-blue animate-pulse" />
              <span>Standard Operating Procedures</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-[1.08]">
              The ODEN 6-Stage Certification Lifecycle.
            </h1>
            <p className="text-base sm:text-xl text-oden-soft/80 leading-relaxed font-normal pt-2">
              Every certified laptop and workstation undergoes a rigorous engineering lifecycle: from Tier-1 corporate asset sourcing and military-grade data sanitization to cleanroom thermal re-pasting and 72-hour burn-in diagnostics.
            </p>
          </div>
        </div>
      </section>

      {/* 2. THE 6-STAGE DETAILED TIMELINE */}
      <section className="py-20 lg:py-28 border-b border-oden-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
              Step-by-Step Methodology
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-oden-navy tracking-tight mt-2 mb-4">
              Precision Engineering at Every Turn.
            </h2>
            <p className="text-base text-oden-graphite/80 leading-relaxed">
              We operate an industrial lab in Hyderabad equipped with specialized hardware diagnostic arrays, ultrasonic cleaning baths, and controlled thermal stress chambers.
            </p>
          </div>

          {/* Vertical Architectural Process Flow */}
          <div className="space-y-16">
            {PROCESS_STEPS.map((step, idx) => {
              const isEven = idx % 2 === 1;
              return (
                <div 
                  key={step.number}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center ${
                    isEven ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Image Block (6 cols) */}
                  <div className={`lg:col-span-6 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="relative border-2 border-oden-navy bg-oden-graphite shadow-elevated overflow-hidden group">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full h-[360px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out filter contrast-[1.05]"
                      />
                      <div className="absolute top-4 left-4 bg-oden-navy/95 backdrop-blur-sm text-white text-[11px] font-mono uppercase tracking-widest px-3 py-1 font-bold">
                        STAGE {step.number}
                      </div>
                    </div>
                  </div>

                  {/* Text Block (6 cols) */}
                  <div className={`lg:col-span-6 space-y-4 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                    <span className="text-xs font-mono text-oden-blue uppercase tracking-widest font-semibold block">
                      {step.tagline}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-heading font-bold text-oden-navy tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-oden-graphite/85 leading-relaxed">
                      {step.description}
                    </p>

                    <div className="pt-3 space-y-2 border-t border-oden-border">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-oden-grey font-semibold block">
                        Core Benchmarks:
                      </span>
                      {step.details.map((item, i) => (
                        <div key={i} className="flex items-start text-xs sm:text-sm text-oden-navy">
                          <CheckCircle2 className="w-4 h-4 text-oden-blue mr-2.5 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. THE COMPLETE 35-POINT INSPECTION CHECKLIST (Interactive / Tabular Matrix) */}
      <section id="inspection-35" className="py-20 lg:py-28 bg-oden-soft border-b border-oden-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
              Quality Protocol Specification
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-oden-navy tracking-tight mt-2 mb-4">
              The ODEN 35-Point Diagnostic Matrix.
            </h2>
            <p className="text-base text-oden-graphite/80 leading-relaxed">
              Every unit must achieve a 100% pass mark across all 35 inspection categories. If a machine fails even a single check, it is quarantined for component replacement or rejected from inventory.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INSPECTION_POINTS_35.map((cat, idx) => (
              <div key={idx} className="bg-white border border-oden-border p-6 shadow-subtle flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-oden-border">
                    <span className="text-xs font-mono font-bold text-oden-blue uppercase tracking-wider">
                      Module 0{idx + 1}
                    </span>
                    <span className="text-[10px] font-mono bg-oden-soft text-oden-navy px-2 py-0.5 font-semibold">
                      5 Checkpoints
                    </span>
                  </div>
                  <h4 className="text-base font-heading font-bold text-oden-navy mb-3">
                    {cat.category}
                  </h4>
                  <ul className="space-y-2 text-xs text-oden-graphite">
                    {cat.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start">
                        <Check className="w-3.5 h-3.5 text-emerald-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 mt-4 border-t border-oden-border/60 text-[10px] font-mono text-emerald-600 flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5" />
                  <span>Mandatory Diagnostic Pass</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. DATA SANITIZATION & SECURITY SECTION (DoD 5220.22-M) */}
      <section className="py-20 bg-oden-navy text-white border-b border-oden-darkBorder">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
                <HardDrive className="w-4 h-4 text-oden-blue" />
                <span>Zero Data Trace Guarantee</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
                Cryptographic DoD & NIST Data Sanitization
              </h2>
              <p className="text-sm sm:text-base text-oden-soft/80 leading-relaxed">
                When enterprise machines are retired from multinational consulting, banking, and IT firms, confidentiality is paramount. ODEN enforces hardware-level 3-pass erasure meeting the rigorous standards of the U.S. Department of Defense (DoD 5220.22-M) and NIST Special Publication 800-88.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs text-oden-soft/70">
                <div className="p-3 bg-oden-graphite border border-white/10">
                  <span className="font-semibold text-white block">S.M.A.R.T. Health Logging</span>
                  <span>Every NVMe/SATA drive undergoes low-level bad sector mapping.</span>
                </div>
                <div className="p-3 bg-oden-graphite border border-white/10">
                  <span className="font-semibold text-white block">Clean OEM Windows Pro Imaging</span>
                  <span>Direct OEM digital license injection without bloatware.</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="p-8 bg-oden-graphite border-2 border-oden-blue text-center space-y-3 w-full max-w-sm">
                <ShieldCheck className="w-14 h-14 text-oden-blue mx-auto" />
                <div className="text-xs font-mono uppercase tracking-widest text-oden-blue font-bold">
                  Data Security Certified
                </div>
                <h4 className="text-xl font-heading font-bold text-white">
                  100% Zero-Trace
                </h4>
                <p className="text-xs text-oden-soft/70">
                  Guaranteed safe for immediate corporate network domain joining.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION */}
      <section className="py-20 text-center bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
            Procure With Certainty
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-oden-navy">
            Ready to Inspect Our Certified Inventory?
          </h2>
          <p className="text-sm sm:text-base text-oden-graphite/80 max-w-xl mx-auto leading-relaxed">
            Examine our active inventory of certified laptops, desktops, and mobile workstations ready for same-day dispatch.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center px-6 py-3.5 bg-oden-navy hover:bg-oden-blue text-white text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              <span>Explore Certified Products</span>
              <ArrowRight className="w-3.5 h-3.5 ml-2" />
            </Link>
            <button
              onClick={() => openQuoteModal("Refurbishment Process Inquiry")}
              className="inline-flex items-center px-6 py-3.5 bg-white border border-oden-border hover:bg-oden-soft text-oden-navy text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              <span>Speak to a Quality Engineer</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

