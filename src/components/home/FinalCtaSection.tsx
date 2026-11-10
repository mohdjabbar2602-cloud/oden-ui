"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, PhoneCall, ShieldCheck, Mail } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { useQuote } from "@/context/QuoteContext";

export default function FinalCtaSection() {
  const { openQuoteModal } = useQuote();

  return (
    <section className="py-20 lg:py-28 bg-ambient-light relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="glow-orb w-[600px] h-[600px] bg-oden-blue/15 top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Curved Master CTA Container with 28px radius */}
        <div className="rounded-[28px] bg-gradient-to-br from-oden-navy via-oden-cardDark to-oden-navy text-white p-8 sm:p-14 lg:p-16 border border-white/15 shadow-premium relative overflow-hidden text-center">
          
          {/* Subtle blueprint dark grid */}
          <div className="absolute inset-0 tech-blueprint-dark opacity-30 pointer-events-none" />

          <div className="max-w-3xl mx-auto space-y-6 relative z-10">
            
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-mono font-medium text-oden-blue">
              <ShieldCheck className="w-4 h-4 text-oden-blue mr-1" />
              <span>Certified Hardware • 1-Year Comprehensive Warranty</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight leading-[1.1]">
              Ready to Make a Smarter <br className="hidden sm:inline" />
              Technology Decision?
            </h2>

            <p className="text-base sm:text-lg text-oden-silverLight max-w-2xl mx-auto leading-relaxed">
              Connect with our enterprise hardware specialists in Hyderabad. We assist CTOs, IT managers, and regional distributors in procuring top-tier certified systems with total commercial confidence.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => openQuoteModal()}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-oden-blue hover:bg-oden-blueHover text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-all duration-200 shadow-blue-glow hover:scale-102"
              >
                <span>Request Enterprise Quote</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>

              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs font-semibold uppercase tracking-wider rounded-xl transition-all duration-200 backdrop-blur-sm"
              >
                <span>Contact Our Team</span>
              </Link>
            </div>

            {/* Quick Direct Access Strip with rounded capsules */}
            <div className="pt-10 border-t border-white/10 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-oden-silverLight">
              <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                <PhoneCall className="w-3.5 h-3.5 text-oden-blue" />
                <span>Phone: <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="text-white hover:underline font-mono">{COMPANY_INFO.phone}</a></span>
              </div>
              <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                <Mail className="w-3.5 h-3.5 text-oden-blue" />
                <span>Email: <a href={`mailto:${COMPANY_INFO.emails.sales}`} className="text-white hover:underline">{COMPANY_INFO.emails.sales}</a></span>
              </div>
              <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-white">Hyderabad Experience Center (Pillar 109)</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
