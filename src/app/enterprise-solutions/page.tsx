"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Building2, 
  Server, 
  Sliders, 
  FileCheck, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Laptop, 
  Layers, 
  Award,
  Check
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export default function EnterpriseSolutionsPage() {
  const [rfpSubmitted, setRfpSubmitted] = useState(false);
  const [rfpData, setRfpData] = useState({
    companyName: "",
    contactPerson: "",
    workEmail: "",
    phone: "",
    headcount: "20-50 Devices",
    preferredFormFactor: "Enterprise Laptops (Dell Latitude / HP EliteBook)",
    specRequirement: "Core i7 / 16GB RAM / 512GB SSD",
    deliveryTimeline: "Within 7-14 Days",
    notes: ""
  });

  const handleRfpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRfpSubmitted(true);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* 1. HERO */}
      <section className="bg-oden-navy text-white py-20 lg:py-28 relative overflow-hidden border-b border-oden-darkBorder">
        <div className="absolute inset-0 tech-grid-dark opacity-35 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
              Corporate Hardware Infrastructure
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-[1.08]">
              Enterprise Hardware Procurement, Optimized.
            </h1>
            <p className="text-base sm:text-xl text-oden-soft/80 leading-relaxed font-normal pt-2">
              Empower your workforce with certified enterprise laptops and desktop fleets at 60% lower CapEx. ODEN delivers uniform specifications, custom OS imaging, and dedicated enterprise SLA support across India.
            </p>
          </div>
        </div>
      </section>

      {/* 2. THE 4 ENTERPRISE PILLARS */}
      <section className="py-20 lg:py-24 border-b border-oden-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
              The Corporate Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-oden-navy tracking-tight mt-2 mb-4">
              Engineered for IT Directors & CFOs.
            </h2>
            <p className="text-base text-oden-graphite/80 leading-relaxed">
              Managing enterprise IT requires balancing computational muscle against rigid budgetary constraints. ODEN bridges that gap with enterprise-grade reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="p-7 bg-white border border-oden-border shadow-subtle flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-oden-soft text-oden-navy flex items-center justify-center mb-6">
                  <Building2 className="w-6 h-6 text-oden-blue" />
                </div>
                <h3 className="text-lg font-heading font-bold text-oden-navy mb-2">
                  Fleet Homogeneity
                </h3>
                <p className="text-xs text-oden-graphite/80 leading-relaxed">
                  Avoid fragmented IT chaos. Procure 50+ identical Dell Latitude or ThinkPad units with uniform chassis, keyboards, and docking solutions.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-oden-border text-[11px] font-mono text-oden-blue">
                Simplified IT Maintenance
              </div>
            </div>

            <div className="p-7 bg-white border border-oden-border shadow-subtle flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-oden-soft text-oden-navy flex items-center justify-center mb-6">
                  <Sliders className="w-6 h-6 text-oden-blue" />
                </div>
                <h3 className="text-lg font-heading font-bold text-oden-navy mb-2">
                  Pre-Deployment Staging
                </h3>
                <p className="text-xs text-oden-graphite/80 leading-relaxed">
                  We configure RAM/SSD allocations, flash custom company BIOS asset tags, and deploy standard corporate Windows/Linux images prior to dispatch.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-oden-border text-[11px] font-mono text-oden-blue">
                Zero Day-1 IT Overhead
              </div>
            </div>

            <div className="p-7 bg-white border border-oden-border shadow-subtle flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-oden-soft text-oden-navy flex items-center justify-center mb-6">
                  <FileCheck className="w-6 h-6 text-oden-blue" />
                </div>
                <h3 className="text-lg font-heading font-bold text-oden-navy mb-2">
                  Enterprise SLA & Spares
                </h3>
                <p className="text-xs text-oden-graphite/80 leading-relaxed">
                  Guaranteed 48-hour hardware replacement SLA. For large deployments (100+ units), ODEN provides on-site cold standby spares at zero extra cost.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-oden-border text-[11px] font-mono text-oden-blue">
                Uninterrupted Business Continuity
              </div>
            </div>

            <div className="p-7 bg-white border border-oden-border shadow-subtle flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-oden-soft text-oden-navy flex items-center justify-center mb-6">
                  <Award className="w-6 h-6 text-oden-blue" />
                </div>
                <h3 className="text-lg font-heading font-bold text-oden-navy mb-2">
                  Tax & CapEx Efficiency
                </h3>
                <p className="text-xs text-oden-graphite/80 leading-relaxed">
                  100% compliant GST invoicing with full input tax credit (ITC). Refurbished hardware qualifies for immediate corporate IT depreciation benefits.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-oden-border text-[11px] font-mono text-oden-blue">
                Up to 70% Budget Preserved
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. CUSTOM HARDWARE CONFIGURATOR TABLE */}
      <section className="py-20 lg:py-24 bg-oden-soft border-b border-oden-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
              Tailored Hardware Profiles
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-oden-navy tracking-tight mt-2 mb-3">
              Standard Corporate Deployment Profiles.
            </h2>
            <p className="text-sm text-oden-graphite/80 leading-relaxed">
              We align hardware specifications directly with employee job functions to prevent overspending on administrative tiers while giving developers maximum compute power.
            </p>
          </div>

          <div className="bg-white border border-oden-border shadow-subtle overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-oden-navy text-white font-mono uppercase tracking-wider text-[11px]">
                  <th className="p-4 border-r border-oden-darkBorder">Deployment Tier</th>
                  <th className="p-4 border-r border-oden-darkBorder">Recommended Models</th>
                  <th className="p-4 border-r border-oden-darkBorder">Default Specs</th>
                  <th className="p-4 border-r border-oden-darkBorder">Custom Upgrades</th>
                  <th className="p-4">Warranty SLA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-oden-border text-oden-graphite">
                <tr className="hover:bg-oden-soft/60">
                  <td className="p-4 font-heading font-bold text-oden-navy border-r border-oden-border">
                    Executive & Field Sales
                  </td>
                  <td className="p-4 border-r border-oden-border">
                    Dell Latitude 7420 / ThinkPad X1 Carbon
                  </td>
                  <td className="p-4 font-mono border-r border-oden-border">
                    Core i7 • 16GB RAM • 512GB NVMe • FHD IPS
                  </td>
                  <td className="p-4 border-r border-oden-border">
                    LTE / 4G WWAN module • Privacy Screen
                  </td>
                  <td className="p-4 font-mono text-emerald-600 font-semibold">
                    1-Year Std (Extendable to 3Y)
                  </td>
                </tr>
                <tr className="hover:bg-oden-soft/60">
                  <td className="p-4 font-heading font-bold text-oden-navy border-r border-oden-border">
                    Software Engineering & DevOps
                  </td>
                  <td className="p-4 border-r border-oden-border">
                    ThinkPad T14 Gen 2 / EliteBook 840 G8
                  </td>
                  <td className="p-4 font-mono border-r border-oden-border">
                    Ryzen 7 PRO / i7 • 32GB RAM • 1TB NVMe
                  </td>
                  <td className="p-4 border-r border-oden-border">
                    Up to 64GB DDR4 • Dual NVMe RAID
                  </td>
                  <td className="p-4 font-mono text-emerald-600 font-semibold">
                    Priority 48-Hour Replacement
                  </td>
                </tr>
                <tr className="hover:bg-oden-soft/60">
                  <td className="p-4 font-heading font-bold text-oden-navy border-r border-oden-border">
                    CAD, 3D & Data Science
                  </td>
                  <td className="p-4 border-r border-oden-border">
                    Dell Precision 5560 / HP ZBook Fury 15
                  </td>
                  <td className="p-4 font-mono border-r border-oden-border">
                    Intel Xeon / i9 • 64GB RAM • NVIDIA RTX A2000/A3000
                  </td>
                  <td className="p-4 border-r border-oden-border">
                    4K DreamColor Display • 128GB ECC RAM
                  </td>
                  <td className="p-4 font-mono text-emerald-600 font-semibold">
                    Comprehensive ISV Certified SLA
                  </td>
                </tr>
                <tr className="hover:bg-oden-soft/60">
                  <td className="p-4 font-heading font-bold text-oden-navy border-r border-oden-border">
                    Customer Support & BPO Fleets
                  </td>
                  <td className="p-4 border-r border-oden-border">
                    Lenovo ThinkCentre M70q Tiny / OptiPlex SFF
                  </td>
                  <td className="p-4 font-mono border-r border-oden-border">
                    Core i5 • 16GB RAM • 256GB SSD + 1TB HDD
                  </td>
                  <td className="p-4 border-r border-oden-border">
                    Dual 24" UltraSharp Monitor Bundles
                  </td>
                  <td className="p-4 font-mono text-emerald-600 font-semibold">
                    Cold Standby Spare On-Site
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE ENTERPRISE RFP SUBMISSION FORM */}
      <section className="py-20 lg:py-24 border-b border-oden-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
              Procurement Request Desk
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-oden-navy tracking-tight mt-1 mb-3">
              Request an Enterprise Fleet Proposal.
            </h2>
            <p className="text-sm text-oden-graphite/80 max-w-xl mx-auto leading-relaxed">
              Submit your hardware requirements below. Our commercial procurement team will provide a formal quotation, availability schedule, and volume price sheet within 2 business hours.
            </p>
          </div>

          <div className="bg-white border-2 border-oden-navy p-8 sm:p-10 shadow-premium">
            {rfpSubmitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-oden-navy">
                  Corporate RFP Registered Successfully
                </h3>
                <p className="text-sm text-oden-graphite/85 max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold text-oden-navy">{rfpData.contactPerson}</span>. An account director from ODEN Technologies Hyderabad will connect with you via <span className="font-semibold text-oden-navy">{rfpData.workEmail}</span>.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setRfpSubmitted(false)}
                    className="px-6 py-2.5 bg-oden-navy text-white text-xs font-semibold uppercase tracking-wider"
                  >
                    Submit Another Fleet Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRfpSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                      Company / Organization Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={rfpData.companyName}
                      onChange={(e) => setRfpData({ ...rfpData, companyName: e.target.value })}
                      placeholder="e.g. Infotech Solutions Ltd"
                      className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                      Contact Person & Designation *
                    </label>
                    <input
                      type="text"
                      required
                      value={rfpData.contactPerson}
                      onChange={(e) => setRfpData({ ...rfpData, contactPerson: e.target.value })}
                      placeholder="e.g. Rahul Verma (IT Director)"
                      className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                      Official Corporate Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={rfpData.workEmail}
                      onChange={(e) => setRfpData({ ...rfpData, workEmail: e.target.value })}
                      placeholder="rahul@company.com"
                      className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                      Phone / Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={rfpData.phone}
                      onChange={(e) => setRfpData({ ...rfpData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                      Estimated Fleet Quantity *
                    </label>
                    <select
                      value={rfpData.headcount}
                      onChange={(e) => setRfpData({ ...rfpData, headcount: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                    >
                      <option value="5-15 Devices">5-15 Devices</option>
                      <option value="16-40 Devices">16-40 Devices</option>
                      <option value="41-100 Devices">41-100 Devices</option>
                      <option value="100+ Large Enterprise Fleet">100+ Large Enterprise Fleet</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                      Desired Delivery Timeline
                    </label>
                    <select
                      value={rfpData.deliveryTimeline}
                      onChange={(e) => setRfpData({ ...rfpData, deliveryTimeline: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                    >
                      <option value="Immediate (Within 48-72 Hours)">Immediate (Within 48-72 Hours)</option>
                      <option value="Within 7-14 Days">Within 7-14 Days</option>
                      <option value="Planned Next Month">Planned Next Month</option>
                      <option value="Quarterly Ongoing Refresh">Quarterly Ongoing Refresh</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                    Specific Hardware Configuration & Notes
                  </label>
                  <textarea
                    rows={4}
                    value={rfpData.notes}
                    onChange={(e) => setRfpData({ ...rfpData, notes: e.target.value })}
                    placeholder="Provide details on required brands (Dell/HP/Lenovo), RAM/SSD sizes, graphics needs, OS pre-imaging preferences, or multi-city delivery locations..."
                    className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy resize-none"
                  />
                </div>

                <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-oden-border">
                  <div className="flex items-center text-xs text-oden-grey">
                    <ShieldCheck className="w-4 h-4 text-oden-blue mr-1.5 flex-shrink-0" />
                    <span>GST Invoiced • PAN-India Secure Transit Insurance</span>
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 bg-oden-navy hover:bg-oden-blue text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <span>Submit Fleet RFP</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}

