"use client";

import React from "react";
import { Star, ShieldCheck, Quote, Building, CheckCircle2 } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      quote: "ODEN equipped our software engineering team with 85 Lenovo ThinkPad T14 units with custom 32GB RAM upgrades. We reduced our IT CapEx budget by over 62% without a single hardware failure in 14 months.",
      author: "Siddharth Rao",
      role: "VP of Engineering",
      company: "Apex Cloud Technologies, Hyderabad",
      badge: "85 ThinkPad Units Deployed",
      rating: 5
    },
    {
      quote: "As a regional IT hardware distributor in Telangana, sourcing from ODEN completely transformed our business. Every laptop arrives in pristine Grade A+ condition with verified battery health logs. Return rates dropped from 8% to under 0.5%.",
      author: "Mohammed Farhan",
      role: "Managing Director",
      company: "NextGen Computer Systems, Secunderabad",
      badge: "Authorized Dealer (200+ Units / Qtr)",
      rating: 5
    },
    {
      quote: "Our fintech operations require strict DoD data security and 24/7 uptime. ODEN provided serialized inspection certificates and rapid hardware replacement SLAs. Outstanding professional service from Hyderabad.",
      author: "Pooja Krishnamurthy",
      role: "Head of IT Infrastructure",
      company: "FinEdge Solutions, Bangalore",
      badge: "60 Dell Latitude Fleets",
      rating: 5
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-ambient-section border-b border-oden-border/70 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="glow-orb w-[600px] h-[600px] bg-oden-blue/10 top-[20%] left-[-150px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-oden-icy text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
            Corporate Validations
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-oden-navy tracking-tight mt-2 mb-4">
            Trusted by Enterprises & Regional Dealers.
          </h2>
          <p className="text-base text-oden-graphite/80 leading-relaxed">
            Discover why growing technology firms, financial enterprises, and authorized resellers across India choose ODEN certified hardware fleets.
          </p>
        </div>

        {/* 3 Testimonial Cards with 22px rounded corners */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white/90 backdrop-blur-sm rounded-[22px] border border-oden-border p-7 sm:p-8 flex flex-col justify-between shadow-subtle hover:shadow-elevated transition-all duration-300 relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                    Verified Deployment
                  </span>
                </div>

                <Quote className="w-8 h-8 text-oden-blue/20 mb-3" />

                <p className="text-xs sm:text-sm text-oden-graphite/85 leading-relaxed italic mb-6">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-5 border-t border-oden-border/60">
                <div className="text-sm font-heading font-bold text-oden-navy">
                  {t.author}
                </div>
                <div className="text-xs text-oden-blue font-medium mt-0.5">
                  {t.role}
                </div>
                <div className="text-[11px] text-oden-grey mt-0.5">
                  {t.company}
                </div>
                <div className="mt-3 inline-flex items-center text-[10px] font-mono text-oden-navy bg-oden-soft px-2.5 py-1 rounded-md">
                  <CheckCircle2 className="w-3 h-3 text-oden-blue mr-1.5 flex-shrink-0" />
                  <span>{t.badge}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

