"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PROCESS_STEPS } from "@/data/process";

export default function RefurbishmentProcessSection() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section className="py-20 lg:py-32 bg-oden-ivory border-b border-oden-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-oden-border gap-6">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-oden-petrol font-semibold">
              04 / Our Engineering Process
            </span>
            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-oden-charcoal tracking-tight leading-[1.1]">
              Every Device. Thoroughly Re-Engineered.
            </h2>
          </div>
          <div>
            <Link
              href="/refurbishment-process"
              className="inline-flex items-center text-xs font-mono font-semibold uppercase tracking-wider text-oden-charcoal hover:text-oden-petrol transition-colors group"
            >
              <span>Examine Complete Technical Protocols</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Desktop Horizontal Process Selector (6 Stages in clean horizontal rhythm) */}
        <div className="hidden lg:grid grid-cols-6 gap-2 mb-10 pb-6 border-b border-oden-border/70">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = activeStage === idx;
            return (
              <button
                key={step.number}
                onClick={() => setActiveStage(idx)}
                className={`text-left p-3.5 rounded-xl transition-all duration-200 border ${
                  isActive
                    ? "bg-white border-oden-charcoal shadow-subtle"
                    : "bg-transparent border-transparent hover:bg-oden-stone/40"
                }`}
              >
                <span className={`text-[11px] font-mono font-bold block mb-1 ${
                  isActive ? "text-oden-petrol" : "text-oden-slate"
                }`}>
                  STAGE {step.number}
                </span>
                <span className={`text-xs font-heading font-bold block leading-tight ${
                  isActive ? "text-oden-charcoal" : "text-oden-slate"
                }`}>
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detailed Presentation (Split Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white rounded-[22px] border border-oden-border p-6 sm:p-10 shadow-subtle">
          
          {/* Stage Visual Frame (6 cols) */}
          <div className="lg:col-span-6">
            <div className="relative rounded-xl overflow-hidden bg-oden-graphite aspect-[16/10] border border-oden-border">
              <img
                src={PROCESS_STEPS[activeStage].image}
                alt={PROCESS_STEPS[activeStage].title}
                className="w-full h-full object-cover filter contrast-[1.05]"
              />
              <div className="absolute top-4 left-4 bg-oden-charcoal/90 backdrop-blur-md text-white text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-md">
                STEP {PROCESS_STEPS[activeStage].number} OF 06
              </div>
            </div>
          </div>

          {/* Stage Narrative & Checkpoints (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-mono text-oden-petrol uppercase tracking-widest font-semibold block">
              {PROCESS_STEPS[activeStage].tagline}
            </span>

            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-oden-charcoal">
              {PROCESS_STEPS[activeStage].title}
            </h3>

            <p className="text-sm sm:text-base text-oden-slate leading-relaxed">
              {PROCESS_STEPS[activeStage].description}
            </p>

            {/* Checkpoints */}
            <div className="pt-3 border-t border-oden-border/70 space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-oden-slate font-semibold block">
                Mandatory Stage Benchmarks:
              </span>
              <div className="space-y-1.5">
                {PROCESS_STEPS[activeStage].details.map((detail, i) => (
                  <div key={i} className="flex items-start text-xs sm:text-sm text-oden-charcoal">
                    <CheckCircle2 className="w-4 h-4 text-oden-petrol mr-2.5 mt-0.5 flex-shrink-0" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Vertical Quick Switcher */}
            <div className="pt-4 lg:hidden flex gap-2 overflow-x-auto pb-2 scrollbar-none">
              {PROCESS_STEPS.map((s, idx) => (
                <button
                  key={s.number}
                  onClick={() => setActiveStage(idx)}
                  className={`px-3 py-1.5 rounded text-xs font-mono shrink-0 ${
                    activeStage === idx 
                      ? "bg-oden-charcoal text-white" 
                      : "bg-oden-stone text-oden-charcoal"
                  }`}
                >
                  Stage {s.number}
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
