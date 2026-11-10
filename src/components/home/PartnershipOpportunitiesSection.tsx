"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Store, Users, Share2, Check, ArrowUpRight } from "lucide-react";

export default function PartnershipOpportunitiesSection() {
  return (
    <section className="py-20 lg:py-28 bg-white border-b border-oden-border/70 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="glow-orb w-[600px] h-[600px] bg-oden-icy top-[10%] right-[-150px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-oden-border/60">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-oden-icy text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
              Commercial Ecosystem
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-oden-navy tracking-tight mt-2">
              Build Your Business With ODEN.
            </h2>
          </div>
          <div className="mt-4 md:mt-0">
            <Link
              href="/partner-with-us"
              className="inline-flex items-center text-xs font-mono font-semibold uppercase tracking-wider text-oden-navy hover:text-oden-blue transition-colors group"
            >
              <span>Explore Partnership Tiers & Apply</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* 3-Part Layout with 24px Rounded Curves */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Tier 1: Franchise Partner (Highlighted Navy Treatment with 24px radius) */}
          <div className="bg-gradient-to-br from-oden-navy to-oden-graphite text-white p-8 rounded-[24px] border border-oden-darkBorder flex flex-col justify-between shadow-premium relative group hover:shadow-blue-glow transition-all duration-300">
            <div className="absolute top-4 right-4 bg-oden-blue text-white text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full font-semibold shadow-xs">
              Flagship Model
            </div>

            <div>
              <div className="w-12 h-12 rounded-xl bg-white/10 text-oden-blue flex items-center justify-center mb-6 border border-white/10 shadow-xs">
                <Store className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono text-oden-blue uppercase tracking-widest font-semibold block mb-1">
                Route 01
              </span>
              <h3 className="text-2xl font-heading font-bold text-white mb-3">
                Franchise Partner
              </h3>
              <p className="text-xs sm:text-sm text-oden-silverLight leading-relaxed mb-6">
                Establish an authorized ODEN Experience Center & Showroom in your city. Benefit from turnkey interior branding, direct central inventory access, and local marketing support.
              </p>

              <div className="space-y-2.5 pt-2 text-xs border-t border-white/10">
                <div className="flex items-center text-oden-silverLight">
                  <Check className="w-4 h-4 text-oden-blue mr-2 flex-shrink-0" />
                  <span>Exclusive territorial sales rights</span>
                </div>
                <div className="flex items-center text-oden-silverLight">
                  <Check className="w-4 h-4 text-oden-blue mr-2 flex-shrink-0" />
                  <span>Full store layout & POS design guidelines</span>
                </div>
                <div className="flex items-center text-oden-silverLight">
                  <Check className="w-4 h-4 text-oden-blue mr-2 flex-shrink-0" />
                  <span>Central technical warranty fulfillment</span>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-6 border-t border-white/10">
              <Link
                href="/partner-with-us#franchise"
                className="w-full inline-flex items-center justify-center px-5 py-3.5 bg-oden-blue hover:bg-oden-blueHover text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors shadow-sm"
              >
                <span>Apply for Franchise</span>
                <ArrowRight className="w-3.5 h-3.5 ml-2" />
              </Link>
            </div>
          </div>

          {/* Tier 2: Resellers & Dealers with 24px radius */}
          <div className="bg-white text-oden-navy p-8 rounded-[24px] border border-oden-border shadow-elevated flex flex-col justify-between hover:shadow-premium transition-all duration-300">
            <div>
              <div className="w-12 h-12 rounded-xl bg-oden-soft text-oden-navy flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-oden-blue" />
              </div>
              <span className="text-xs font-mono text-oden-blue uppercase tracking-widest font-semibold block mb-1">
                Route 02
              </span>
              <h3 className="text-2xl font-heading font-bold text-oden-navy mb-3">
                Resellers & IT Dealers
              </h3>
              <p className="text-xs sm:text-sm text-oden-graphite/80 leading-relaxed mb-6">
                Access tier-one wholesale pricing for bulk laptop and desktop quantities (10 to 200+ units). Expand your retail stock with certified Grade A+ enterprise hardware.
              </p>

              <div className="space-y-2.5 pt-2 text-xs border-t border-oden-border/60">
                <div className="flex items-center text-oden-navy">
                  <Check className="w-4 h-4 text-oden-blue mr-2 flex-shrink-0" />
                  <span>Substantial margin potential per unit</span>
                </div>
                <div className="flex items-center text-oden-navy">
                  <Check className="w-4 h-4 text-oden-blue mr-2 flex-shrink-0" />
                  <span>Direct daily B2B stock updates via WhatsApp</span>
                </div>
                <div className="flex items-center text-oden-navy">
                  <Check className="w-4 h-4 text-oden-blue mr-2 flex-shrink-0" />
                  <span>Fast express dispatch across all Indian states</span>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-6 border-t border-oden-border/60">
              <Link
                href="/partner-with-us#resellers"
                className="w-full inline-flex items-center justify-center px-5 py-3.5 bg-oden-navy hover:bg-oden-blue text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors shadow-sm"
              >
                <span>Join Reseller Network</span>
                <ArrowRight className="w-3.5 h-3.5 ml-2" />
              </Link>
            </div>
          </div>

          {/* Tier 3: Referral & Corporate Affiliates with 24px radius */}
          <div className="bg-gradient-to-br from-white via-oden-soft to-oden-icy/40 text-oden-navy p-8 rounded-[24px] border border-oden-border flex flex-col justify-between shadow-subtle hover:shadow-elevated transition-all duration-300">
            <div>
              <div className="w-12 h-12 rounded-xl bg-white text-oden-navy flex items-center justify-center mb-6 border border-oden-border/80 shadow-xs">
                <Share2 className="w-6 h-6 text-oden-blue" />
              </div>
              <span className="text-xs font-mono text-oden-blue uppercase tracking-widest font-semibold block mb-1">
                Route 03
              </span>
              <h3 className="text-2xl font-heading font-bold text-oden-navy mb-3">
                Referral Partner
              </h3>
              <p className="text-xs sm:text-sm text-oden-graphite/80 leading-relaxed mb-6">
                Are you an IT consultant, system integrator, or corporate procurement advisor? Refer enterprise accounts to ODEN and earn structured referral compensation.
              </p>

              <div className="space-y-2.5 pt-2 text-xs border-t border-oden-border/60">
                <div className="flex items-center text-oden-navy">
                  <Check className="w-4 h-4 text-oden-blue mr-2 flex-shrink-0" />
                  <span>Transparent deal registration protection</span>
                </div>
                <div className="flex items-center text-oden-navy">
                  <Check className="w-4 h-4 text-oden-blue mr-2 flex-shrink-0" />
                  <span>No inventory or logistics obligations</span>
                </div>
                <div className="flex items-center text-oden-navy">
                  <Check className="w-4 h-4 text-oden-blue mr-2 flex-shrink-0" />
                  <span>Prompt payout upon delivery completion</span>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-6 border-t border-oden-border/60">
              <Link
                href="/partner-with-us#referral"
                className="w-full inline-flex items-center justify-center px-5 py-3.5 bg-white border border-oden-border hover:bg-oden-navy hover:text-white text-oden-navy text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors shadow-xs"
              >
                <span>Register as Referral Partner</span>
                <ArrowRight className="w-3.5 h-3.5 ml-2" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
