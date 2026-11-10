"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, FileCheck, Truck, RefreshCw, Check, ArrowRight } from "lucide-react";

export default function WarrantyConfidenceSection() {
  return (
    <section className="py-20 lg:py-32 bg-oden-stone border-b border-oden-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-oden-petrol font-semibold">
            07 / Trust & Protection
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-oden-charcoal tracking-tight leading-[1.1]">
            Confidence That Comes With Every Device.
          </h2>
          <p className="text-base text-oden-slate leading-relaxed">
            Every certified hardware shipment comes with explicit, enforceable warranty protection and direct nationwide engineering support.
          </p>
        </div>

        {/* 4 Warranty Pillars with 18px rounded curves */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          <div className="bg-white rounded-[18px] border border-oden-border p-7 flex flex-col justify-between shadow-subtle hover:shadow-elevated transition-shadow">
            <div>
              <div className="w-11 h-11 rounded-lg bg-oden-stone/60 text-oden-charcoal flex items-center justify-center mb-5">
                <FileCheck className="w-5 h-5 text-oden-petrol" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-oden-petrol font-semibold block mb-1">
                Standard Coverage
              </span>
              <h3 className="text-lg font-heading font-bold text-oden-charcoal mb-2">
                1-Year Comprehensive
              </h3>
              <p className="text-xs text-oden-slate leading-relaxed">
                Covers complete hardware functionality: motherboard, processor, display matrix, RAM modules, NVMe storage, and internal connections.
              </p>
            </div>
            <div className="pt-5 mt-5 border-t border-oden-border/70 text-[11px] font-mono text-oden-charcoal font-medium flex items-center">
              <Check className="w-3.5 h-3.5 text-oden-petrol mr-1.5" />
              <span>Standard On Every Machine</span>
            </div>
          </div>

          <div className="bg-white rounded-[18px] border border-oden-border p-7 flex flex-col justify-between shadow-subtle hover:shadow-elevated transition-shadow">
            <div>
              <div className="w-11 h-11 rounded-lg bg-oden-stone/60 text-oden-charcoal flex items-center justify-center mb-5">
                <ShieldCheck className="w-5 h-5 text-oden-petrol" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-oden-petrol font-semibold block mb-1">
                Enterprise Flexibility
              </span>
              <h3 className="text-lg font-heading font-bold text-oden-charcoal mb-2">
                Up to 3-Year Extension
              </h3>
              <p className="text-xs text-oden-slate leading-relaxed">
                Optional enterprise extended warranty plans mirroring original OEM care packs. Ideal for multi-year corporate depreciation cycles.
              </p>
            </div>
            <div className="pt-5 mt-5 border-t border-oden-border/70 text-[11px] font-mono text-oden-charcoal font-medium flex items-center">
              <Check className="w-3.5 h-3.5 text-oden-petrol mr-1.5" />
              <span>Tier-1 Enterprise SLA</span>
            </div>
          </div>

          <div className="bg-white rounded-[18px] border border-oden-border p-7 flex flex-col justify-between shadow-subtle hover:shadow-elevated transition-shadow">
            <div>
              <div className="w-11 h-11 rounded-lg bg-oden-stone/60 text-oden-charcoal flex items-center justify-center mb-5">
                <RefreshCw className="w-5 h-5 text-oden-petrol" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-oden-petrol font-semibold block mb-1">
                Fast Turnaround
              </span>
              <h3 className="text-lg font-heading font-bold text-oden-charcoal mb-2">
                Priority Replacement
              </h3>
              <p className="text-xs text-oden-slate leading-relaxed">
                In the rare event of an unforeseen hardware anomaly, we prioritize rapid component swap or complete unit replacement with minimal bureaucracy.
              </p>
            </div>
            <div className="pt-5 mt-5 border-t border-oden-border/70 text-[11px] font-mono text-oden-charcoal font-medium flex items-center">
              <Check className="w-3.5 h-3.5 text-oden-petrol mr-1.5" />
              <span>Dedicated Tech Desk</span>
            </div>
          </div>

          <div className="bg-white rounded-[18px] border border-oden-border p-7 flex flex-col justify-between shadow-subtle hover:shadow-elevated transition-shadow">
            <div>
              <div className="w-11 h-11 rounded-lg bg-oden-stone/60 text-oden-charcoal flex items-center justify-center mb-5">
                <Truck className="w-5 h-5 text-oden-petrol" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-oden-petrol font-semibold block mb-1">
                Safe Logistics
              </span>
              <h3 className="text-lg font-heading font-bold text-oden-charcoal mb-2">
                Insured Anti-Static Packaging
              </h3>
              <p className="text-xs text-oden-slate leading-relaxed">
                Industrial triple-wall cartons, custom shock-absorbent closed-cell foam, and ESD shielding guarantee pristine delivery across any Indian pincode.
              </p>
            </div>
            <div className="pt-5 mt-5 border-t border-oden-border/70 text-[11px] font-mono text-oden-charcoal font-medium flex items-center">
              <Check className="w-3.5 h-3.5 text-oden-petrol mr-1.5" />
              <span>Insured Transit Dispatch</span>
            </div>
          </div>

        </div>

        {/* Link to Registration */}
        <div className="text-center">
          <Link
            href="/warranty-registration"
            className="inline-flex items-center px-6 py-3 bg-oden-charcoal hover:bg-oden-petrol text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors shadow-subtle group"
          >
            <span>Device Warranty Registration Desk</span>
            <ArrowRight className="w-3.5 h-3.5 ml-2 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  );
}
