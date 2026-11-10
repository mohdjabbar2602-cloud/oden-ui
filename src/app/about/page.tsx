"use client";

import React from "react";
import Link from "next/link";
import { 
  ShieldCheck, 
  Cpu, 
  Leaf, 
  Layers, 
  Award, 
  CheckCircle2, 
  ArrowRight, 
  Target, 
  Compass, 
  Wrench,
  Clock,
  Sparkles
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { useQuote } from "@/context/QuoteContext";

export default function AboutPage() {
  const { openQuoteModal } = useQuote();

  return (
    <div className="bg-white">
      {/* 1. EDITORIAL HERO */}
      <section className="relative overflow-hidden bg-oden-navy text-white py-20 lg:py-28 border-b border-oden-darkBorder">
        <div className="absolute inset-0 tech-grid-dark opacity-35 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
              Corporate Heritage & Philosophy
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-[1.08]">
              Engineering Trust Into Every Device.
            </h1>
            <p className="text-base sm:text-xl text-oden-soft/85 leading-relaxed font-normal pt-2">
              ODEN Technologies was founded with a singular conviction: enterprise computing hardware, when meticulously re-engineered by certified technicians, provides uncompromising performance, higher reliability, and radical economic sanity.
            </p>
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION (Split Editorial) */}
      <section className="py-20 lg:py-24 border-b border-oden-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-oden-navy tracking-tight">
                An Engineering Company First. A Hardware Provider Second.
              </h2>
              <p className="text-sm sm:text-base text-oden-graphite/85 leading-relaxed">
                Headquartered in Hyderabad, Telangana, ODEN Technologies operates as a premier B2B enterprise specializing in the wholesale sourcing, technical refurbishment, diagnostic validation, and nationwide distribution of pre-owned business-grade laptops, desktops, and workstations.
              </p>
              <p className="text-sm sm:text-base text-oden-graphite/85 leading-relaxed">
                Unlike informal consumer resellers who trade on superficial cosmetic appearances, ODEN was established by hardware engineers. We understand the metallurgy of magnesium-alloy chassis, the thermal conductance of vapor chambers, the latency curves of enterprise DDR4/DDR5 RAM, and the lifecycle parameters of lithium-polymer battery chemistry.
              </p>
              <div className="p-4 bg-oden-soft border-l-4 border-oden-navy text-xs text-oden-navy font-medium leading-relaxed">
                "Our clients aren't merely buying refurbished computers—they are investing in verified, stress-tested computational infrastructure backed by real engineering accountability."
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative border-2 border-oden-navy shadow-premium overflow-hidden bg-oden-graphite">
                <img
                  src="https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80"
                  alt="ODEN Diagnostic Engineering Bench"
                  className="w-full h-[420px] object-cover filter contrast-[1.05]"
                />
                <div className="absolute bottom-0 inset-x-0 p-5 bg-oden-navy/90 text-white text-xs border-t border-white/10 flex justify-between items-center">
                  <span className="font-mono text-oden-blue">ODEN Technical Lab • Hyderabad</span>
                  <span className="text-oden-soft/70">ISO-grade Diagnostic Environment</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION */}
      <section className="py-20 lg:py-24 bg-oden-soft border-b border-oden-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Mission */}
            <div className="bg-white border border-oden-border p-8 lg:p-10 shadow-subtle flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-oden-navy text-white flex items-center justify-center mb-6">
                  <Target className="w-6 h-6 text-oden-blue" />
                </div>
                <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold block mb-2">
                  Our Mission
                </span>
                <h3 className="text-2xl font-heading font-bold text-oden-navy mb-4">
                  Democratizing Enterprise Compute Infrastructure
                </h3>
                <p className="text-sm text-oden-graphite/85 leading-relaxed">
                  To provide growing businesses, technology startups, and regional IT dealers across India with access to top-tier enterprise laptops and workstations at 50% to 70% below retail costs—without sacrificing an ounce of performance, reliability, or warranty protection.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-oden-border text-xs text-oden-grey flex items-center">
                <CheckCircle2 className="w-4 h-4 text-oden-blue mr-2" />
                <span>Zero compromise on component authenticity</span>
              </div>
            </div>

            {/* Vision */}
            <div className="bg-white border border-oden-border p-8 lg:p-10 shadow-subtle flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-oden-navy text-white flex items-center justify-center mb-6">
                  <Compass className="w-6 h-6 text-oden-blue" />
                </div>
                <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold block mb-2">
                  Our Vision
                </span>
                <h3 className="text-2xl font-heading font-bold text-oden-navy mb-4">
                  Setting the National Benchmark in Certified Hardware
                </h3>
                <p className="text-sm text-oden-graphite/85 leading-relaxed">
                  To become India's most respected and technologically rigorous certified hardware ecosystem, establishing transparent inspection standards, ethical circular economy practices, and an expansive franchise & reseller network.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-oden-border text-xs text-oden-grey flex items-center">
                <CheckCircle2 className="w-4 h-4 text-oden-blue mr-2" />
                <span>National presence with localized warranty support</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. ENGINEERING & REFURBISHMENT STANDARDS */}
      <section className="py-20 lg:py-24 border-b border-oden-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
              The Hardware Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-oden-navy tracking-tight mt-2 mb-4">
              Why Enterprise Fleets? The Physics of Longevity.
            </h2>
            <p className="text-sm sm:text-base text-oden-graphite/80 leading-relaxed">
              Consumer laptops purchased from retail big-box stores are built for 18-month planned obsolescence using plastic chassis and soldered memories. In contrast, corporate enterprise laptops are engineered for 7+ years of continuous 12-hour daily operation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white border border-oden-border space-y-3">
              <div className="text-xs font-mono text-oden-blue font-semibold">01 / STRUCTURAL INTEGRITY</div>
              <h4 className="text-lg font-heading font-bold text-oden-navy">Magnesium & Carbon Fiber</h4>
              <p className="text-xs text-oden-graphite/80 leading-relaxed">
                Dell Latitude, ThinkPad T, and EliteBook machines feature magnesium alloy roll-cages, titanium-reinforced hinges, and carbon-fiber lids certified under MIL-STD-810H military specifications.
              </p>
            </div>

            <div className="p-6 bg-white border border-oden-border space-y-3">
              <div className="text-xs font-mono text-oden-blue font-semibold">02 / MODULAR SERVICEABILITY</div>
              <h4 className="text-lg font-heading font-bold text-oden-navy">Dual RAM & NVMe Expansion</h4>
              <p className="text-xs text-oden-graphite/80 leading-relaxed">
                Unlike sealed consumer machines, enterprise chassis feature socketed SO-DIMM slots, dual M.2 PCIe NVMe slots, replaceable keyboards, and easily swappable OEM battery assemblies.
              </p>
            </div>

            <div className="p-6 bg-white border border-oden-border space-y-3">
              <div className="text-xs font-mono text-oden-blue font-semibold">03 / ENTERPRISE SECURITY</div>
              <h4 className="text-lg font-heading font-bold text-oden-navy">Hardware TPM 2.0 & Intel vPro</h4>
              <p className="text-xs text-oden-graphite/80 leading-relaxed">
                Cryptographic hardware security modules, IR facial recognition with Windows Hello, self-healing HP Sure Start BIOS, and remote fleet management capabilities built directly into the silicon.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SUSTAINABILITY & RESPONSIBLE TECHNOLOGY */}
      <section className="py-20 lg:py-24 bg-oden-navy text-white border-b border-oden-darkBorder relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold">
                <Leaf className="w-4 h-4 text-emerald-400" />
                <span>Environmental & Carbon Impact</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white tracking-tight leading-tight">
                Sustainable IT Without a Compromise in Power.
              </h2>
              <p className="text-sm sm:text-base text-oden-soft/85 leading-relaxed">
                Manufacturing a single brand-new enterprise laptop generates approximately <strong>316 kg of CO₂</strong> emissions and consumes over <strong>1,500 liters of water</strong> and rare earth minerals.
              </p>
              <p className="text-sm sm:text-base text-oden-soft/85 leading-relaxed">
                By choosing ODEN certified refurbished enterprise hardware, corporate organizations prevent toxic e-waste from entering landfills while actively slashing their Scope 3 greenhouse emissions by up to <strong>80% per deployed workstation</strong>.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 text-center border-t border-white/10">
                <div className="p-3 bg-oden-graphite border border-white/5">
                  <div className="text-2xl font-heading font-bold text-emerald-400">316 kg</div>
                  <div className="text-[10px] text-oden-soft/70 uppercase mt-0.5">CO₂ Prevented Per Unit</div>
                </div>
                <div className="p-3 bg-oden-graphite border border-white/5">
                  <div className="text-2xl font-heading font-bold text-emerald-400">1,500 L</div>
                  <div className="text-[10px] text-oden-soft/70 uppercase mt-0.5">Water Conserved</div>
                </div>
                <div className="p-3 bg-oden-graphite border border-white/5">
                  <div className="text-2xl font-heading font-bold text-emerald-400">100%</div>
                  <div className="text-[10px] text-oden-soft/70 uppercase mt-0.5">DoD Data Sanitized</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-oden-graphite border border-white/15 p-8 space-y-4">
                <div className="text-xs font-mono text-oden-blue uppercase tracking-widest font-semibold">
                  ESG Corporate Alignment
                </div>
                <h3 className="text-xl font-heading font-bold text-white">
                  Auditable Sustainability Certificates
                </h3>
                <p className="text-xs text-oden-soft/80 leading-relaxed">
                  For corporate clients publishing annual ESG (Environmental, Social, and Governance) disclosures, ODEN provides certified carbon offset and electronic lifecycle extension documentation for every bulk hardware procurement batch.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => openQuoteModal("ESG Bulk IT Procurement Consultation")}
                    className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-emerald-400 hover:text-white transition-colors"
                  >
                    <span>Request ESG Procurement Packet</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="py-20 bg-oden-soft text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
            Visit Our Hyderabad Hub
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-oden-navy">
            Experience the ODEN Standard in Person
          </h2>
          <p className="text-sm sm:text-base text-oden-graphite/80 max-w-xl mx-auto leading-relaxed">
            Our experience center in Attapur, Hyderabad welcomes enterprise IT managers, dealers, and corporate procurement heads to inspect our inventory and diagnostic benches firsthand.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3.5 bg-oden-navy hover:bg-oden-blue text-white text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              <span>Schedule Facility Visit</span>
              <ArrowRight className="w-3.5 h-3.5 ml-2" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center px-6 py-3.5 bg-white border border-oden-border hover:bg-oden-soft text-oden-navy text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              <span>Browse Active Hardware Stock</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

