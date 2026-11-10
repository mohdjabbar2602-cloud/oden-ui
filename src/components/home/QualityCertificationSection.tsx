"use client";

import React from "react";
import Link from "next/link";
import { 
  ShieldCheck, 
  BatteryCharging, 
  ThermometerSnowflake, 
  HardDrive, 
  Activity, 
  Check, 
  SlidersHorizontal,
  Award
} from "lucide-react";

export default function QualityCertificationSection() {
  const qualityPillars = [
    {
      icon: BatteryCharging,
      title: "Battery Health Validation",
      metric: "> 85% Health Guaranteed",
      desc: "Every lithium-polymer battery undergoes full charge-discharge cycle analysis. Cells failing the 85% threshold are immediately replaced with OEM packs."
    },
    {
      icon: ThermometerSnowflake,
      title: "Thermal Interface Benchmark",
      metric: "Arctic MX-4 Compound",
      desc: "Copper heatpipes and vapor chambers are ultrasonically cleared of dust. Premium thermal compound is applied to prevent thermal throttling under heavy load."
    },
    {
      icon: HardDrive,
      title: "Cryptographic Data Sanitization",
      metric: "DoD 5220.22-M Standard",
      desc: "Prior enterprise data is irreversibly expunged using international 3-pass cryptographic wipe routines complying with DoD and NIST 800-88 guidelines."
    },
    {
      icon: Activity,
      title: "72-Hour Load Burn-In",
      metric: "0% Error Tolerance",
      desc: "Systems run continuous computational benchmarks (Prime95 and MemTest86+) in thermal racks to ensure voltage delivery and memory parity remain rock-solid."
    },
    {
      icon: SlidersHorizontal,
      title: "Display & I/O Port Diagnostics",
      metric: "4K 60Hz & Dead Pixel Pass",
      desc: "Webcams, microphones, dual Thunderbolt 4/USB-C ports, and HDMI interfaces are tested under electrical load. IPS panels undergo 5-phase RGB color calibration."
    },
    {
      icon: Award,
      title: "Grade A+ Cosmetic Standard",
      metric: "Pristine Chassis Finish",
      desc: "Only units with firm screen hinges, scratch-free displays, pristine keyboard switches, and immaculate casing earn our Grade A+ Certified mark."
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-oden-graphite text-white relative overflow-hidden border-b border-oden-borderDark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold block">
            05 / Quality Assurance
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight leading-[1.1]">
            Tested Beyond Expectations.
          </h2>
          <p className="text-sm sm:text-base text-[#C8D2DC] leading-relaxed">
            Our quality certification program was established to satisfy demanding enterprise IT procurement requirements. We eliminate risk from certified computing hardware.
          </p>
        </div>

        {/* 6 Quality Assurance Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {qualityPillars.map((pillar, idx) => {
            const IconComp = pillar.icon;
            return (
              <div 
                key={idx}
                className="bg-oden-graphiteCard rounded-[18px] border border-oden-borderDark p-7 flex flex-col justify-between hover:border-oden-petrol transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-lg bg-oden-graphiteDark text-white border border-white/5">
                      <IconComp className="w-5 h-5 text-emerald-400" />
                    </div>
                    <span className="text-[11px] font-mono text-emerald-400 bg-oden-graphiteDark px-3 py-1 rounded-full border border-white/5">
                      {pillar.metric}
                    </span>
                  </div>

                  <h3 className="text-lg font-heading font-bold text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#C8D2DC] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-white/5 flex items-center text-[11px] text-emerald-400 font-mono">
                  <Check className="w-3.5 h-3.5 mr-1.5" />
                  <span>Mandatory Certification Metric</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Official ODEN Lab Seal Plaque */}
        <div className="mt-14 p-8 sm:p-10 rounded-[22px] bg-oden-graphiteDark border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center space-x-6">
            <div className="w-16 h-16 rounded-xl border border-emerald-400/30 flex items-center justify-center bg-oden-graphite flex-shrink-0 p-3 shadow-petrol-glow">
              <img
                src="/images/oden-emblem.png"
                alt="ODEN Lab Seal"
                className="w-10 h-10 object-contain"
              />
            </div>
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold">
                Official ODEN Lab Seal
              </div>
              <h4 className="text-xl sm:text-2xl font-heading font-bold text-white mt-1">
                Serialized Inspection Pass Certificate
              </h4>
              <p className="text-xs sm:text-sm text-[#C8D2DC] max-w-xl mt-1 leading-relaxed">
                Every laptop, desktop, and workstation shipped includes an authentic physical certificate stamped with the unit's unique serial number, diagnostic logs, and verified battery health metrics.
              </p>
            </div>
          </div>

          <div className="flex-shrink-0 w-full md:w-auto">
            <Link
              href="/refurbishment-process"
              className="w-full md:w-auto inline-flex items-center justify-center px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors font-mono"
            >
              <span>Review Inspection Matrix</span>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
