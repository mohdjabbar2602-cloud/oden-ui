"use client";

import React from "react";
import Link from "next/link";
import { 
  ShieldCheck, 
  Cpu, 
  FileCheck, 
  Wrench, 
  Truck, 
  Check, 
  ArrowRight
} from "lucide-react";

export default function WhyChooseOdenSection() {
  return (
    <section className="py-20 lg:py-32 bg-oden-stone border-b border-oden-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-oden-petrol font-semibold">
            03 / The ODEN Standard
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-oden-charcoal tracking-tight leading-[1.1]">
            Quality Is Not an Afterthought.
          </h2>
          <p className="text-base text-oden-slate leading-relaxed">
            Enterprise clients cannot afford downtime. Our certification program operates with the precision of an OEM assembly quality-assurance facility.
          </p>
        </div>

        {/* Asymmetrical Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          
          {/* Dominant Quality Pillar (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-[22px] border border-oden-border p-8 sm:p-10 shadow-subtle flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-oden-border/70">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-oden-petrol">
                  Inspection Protocol 01
                </span>
                <span className="text-xs font-mono text-oden-slate bg-oden-stone/60 px-3 py-1 rounded-md font-semibold">
                  100% Zero-Error Threshold
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-oden-charcoal mb-3">
                35-Point Diagnostic Inspection
              </h3>
              <p className="text-sm text-oden-slate leading-relaxed mb-6">
                Before any machine receives our certification mark, our hardware technicians execute a strict 35-point benchmark covering motherboard voltages, memory parity, thermal conductivity, display color uniformity, and port load response.
              </p>

              {/* Technical Breakdown Matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-lg bg-oden-stone/40 border border-oden-border/60">
                  <span className="font-heading font-bold text-oden-charcoal block mb-0.5">Thermal Bench</span>
                  <span className="text-[11px] text-oden-slate">Arctic MX-4 compound applied to CPU/GPU</span>
                </div>
                <div className="p-3.5 rounded-lg bg-oden-stone/40 border border-oden-border/60">
                  <span className="font-heading font-bold text-oden-charcoal block mb-0.5">MemTest86+</span>
                  <span className="text-[11px] text-oden-slate">Multi-pass zero-error memory verification</span>
                </div>
                <div className="p-3.5 rounded-lg bg-oden-stone/40 border border-oden-border/60">
                  <span className="font-heading font-bold text-oden-charcoal block mb-0.5">DoD 5220.22-M</span>
                  <span className="text-[11px] text-oden-slate">Cryptographic 3-pass storage sanitization</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-oden-border/70 flex items-center justify-between">
              <span className="text-xs text-oden-slate">Printed diagnostic sheet included with each device</span>
              <Link
                href="/refurbishment-process#inspection-35"
                className="text-xs font-mono font-semibold text-oden-petrol hover:text-oden-charcoal inline-flex items-center uppercase tracking-wider"
              >
                <span>Read Full 35 Points</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Warranty & Guarantee Banner (5 cols) */}
          <div className="lg:col-span-5 bg-oden-graphite text-white rounded-[22px] border border-oden-borderDark p-8 sm:p-10 shadow-elevated flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-oden-borderDark">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                  Protection Covenant
                </span>
                <FileCheck className="w-5 h-5 text-oden-petrol" />
              </div>

              <h3 className="text-2xl font-heading font-bold text-white mb-2">
                1-Year Comprehensive Warranty
              </h3>
              <p className="text-xs sm:text-sm text-[#C8D2DC] leading-relaxed mb-6">
                Every ODEN certified laptop, desktop, and workstation is backed by our direct 1-year comprehensive hardware warranty covering motherboard, processor, display matrix, memory, and solid-state storage.
              </p>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs space-y-1.5">
                <div className="font-semibold text-white">Extended Enterprise Coverage</div>
                <p className="text-white/70 leading-relaxed">
                  Enterprise clients can extend warranty coverage up to three years with dedicated 48-hour hardware replacement SLAs.
                </p>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-oden-borderDark flex items-center justify-between text-xs">
              <span className="font-mono text-white/60">Hyderabad Tech Desk</span>
              <Link href="/warranty-registration" className="text-emerald-400 hover:text-white font-mono uppercase tracking-wider">
                Warranty Desk →
              </Link>
            </div>
          </div>

        </div>

        {/* 3 Supporting Pillars in Editorial Horizontal Format */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl border border-oden-border p-6 shadow-subtle space-y-2">
            <span className="text-[10px] font-mono text-oden-petrol uppercase tracking-widest font-semibold block">
              Pillar 01 • Authenticity
            </span>
            <h4 className="text-base font-heading font-bold text-oden-charcoal">
              100% Original OEM Components
            </h4>
            <p className="text-xs text-oden-slate leading-relaxed">
              We never install cheap third-party clone screens, knockoff battery packs, or unsafe power supplies. All parts are authentic Dell, Lenovo, and HP factory components.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-oden-border p-6 shadow-subtle space-y-2">
            <span className="text-[10px] font-mono text-oden-petrol uppercase tracking-widest font-semibold block">
              Pillar 02 • Expertise
            </span>
            <h4 className="text-base font-heading font-bold text-oden-charcoal">
              Clean Bench Facility in Hyderabad
            </h4>
            <p className="text-xs text-oden-slate leading-relaxed">
              Our engineering center features specialized thermal test chambers, diagnostic workstations, ultrasonic cleaners, and genuine component inventory.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-oden-border p-6 shadow-subtle space-y-2">
            <span className="text-[10px] font-mono text-oden-petrol uppercase tracking-widest font-semibold block">
              Pillar 03 • Logistics
            </span>
            <h4 className="text-base font-heading font-bold text-oden-charcoal">
              Nationwide Insured Dispatch
            </h4>
            <p className="text-xs text-oden-slate leading-relaxed">
              All shipments are packed in anti-static ESD shielding and custom high-density molded protective foam with comprehensive transit insurance across India.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
