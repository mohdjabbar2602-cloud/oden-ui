"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Store, 
  Users, 
  Share2, 
  Check, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  TrendingUp, 
  Package, 
  Headphones,
  Award
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export default function PartnerWithUsPage() {
  const [partnerSubmitted, setPartnerSubmitted] = useState(false);
  const [partnerType, setPartnerType] = useState("Reseller & Regional IT Dealer");
  const [partnerForm, setPartnerForm] = useState({
    fullName: "",
    businessName: "",
    city: "",
    state: "",
    phone: "",
    email: "",
    experience: "Established IT Retailer / Dealer (3+ Years)",
    notes: ""
  });

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPartnerSubmitted(true);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* 1. HERO */}
      <section className="bg-oden-navy text-white py-20 lg:py-28 relative overflow-hidden border-b border-oden-darkBorder">
        <div className="absolute inset-0 tech-grid-dark opacity-35 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
              Commercial Partner Network
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-[1.08]">
              Expand Your Business With ODEN.
            </h1>
            <p className="text-base sm:text-xl text-oden-soft/80 leading-relaxed font-normal pt-2">
              Partner with India’s leading certified refurbished enterprise hardware provider. Whether you manage a computer dealership, advise enterprise clients, or seek an exclusive territorial franchise, ODEN provides the inventory, technical backing, and brand authority to accelerate your growth.
            </p>
          </div>
        </div>
      </section>

      {/* 2. THE THREE ROUTES */}
      <section className="py-20 lg:py-28 border-b border-oden-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
              Strategic Collaboration Models
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-oden-navy tracking-tight mt-2 mb-4">
              Select Your Collaboration Model.
            </h2>
            <p className="text-base text-oden-graphite/80 leading-relaxed">
              We structure our partnership agreements with clear commercial terms, transparent tier pricing, and direct access to our central Hyderabad logistics hub.
            </p>
          </div>

          <div className="space-y-16">
            
            {/* Model 1: Franchise Partner */}
            <div id="franchise" className="border-2 border-oden-navy bg-white shadow-premium p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-white bg-oden-navy px-3 py-1 font-semibold">
                  <span>Programme 01 • Territorial Exclusivity</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-oden-navy">
                  ODEN Experience Center Franchise
                </h3>
                <p className="text-sm sm:text-base text-oden-graphite/85 leading-relaxed">
                  Establish an official ODEN showroom and customer experience center in high-potential urban districts. Provide local corporate clients, professionals, and institutions with physical access to certified enterprise hardware.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-oden-navy">
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-oden-blue mr-2 mt-0.5 flex-shrink-0" />
                    <span>Turnkey retail visual merchandising & signage</span>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-oden-blue mr-2 mt-0.5 flex-shrink-0" />
                    <span>Territorial protection across assigned postal zones</span>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-oden-blue mr-2 mt-0.5 flex-shrink-0" />
                    <span>Centralized warranty repair & diagnostics backing</span>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-oden-blue mr-2 mt-0.5 flex-shrink-0" />
                    <span>Digital lead forwarding for your regional territory</span>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => {
                      setPartnerType("Franchise Experience Center");
                      const formEl = document.getElementById("partner-form-section");
                      formEl?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex items-center px-6 py-3 bg-oden-navy hover:bg-oden-blue text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <span>Apply for City Franchise</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-2" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 bg-oden-soft border border-oden-border p-6 space-y-4 text-xs">
                <h4 className="font-heading font-bold text-oden-navy text-sm uppercase tracking-wide">
                  Franchise Prerequisites
                </h4>
                <div className="space-y-2 text-oden-graphite">
                  <div className="p-3 bg-white border border-oden-border/60">
                    <strong className="text-oden-navy block">Commercial Space:</strong>
                    Minimum 400 - 800 sq.ft retail or commercial space with convenient parking.
                  </div>
                  <div className="p-3 bg-white border border-oden-border/60">
                    <strong className="text-oden-navy block">Industry Background:</strong>
                    Prior background in computer hardware sales or consumer electronics is preferred.
                  </div>
                  <div className="p-3 bg-white border border-oden-border/60">
                    <strong className="text-oden-navy block">Stock Commitment:</strong>
                    Initial revolving display and inventory allocation aligned with market size.
                  </div>
                </div>
              </div>
            </div>

            {/* Model 2: Reseller and IT Dealer */}
            <div id="resellers" className="border border-oden-border bg-white shadow-subtle p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
                  <span>Programme 02 • Wholesale Volume</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-oden-navy">
                  Authorized Dealer & Reseller Network
                </h3>
                <p className="text-sm sm:text-base text-oden-graphite/85 leading-relaxed">
                  Join hundreds of established IT dealers across India who source their pre-owned laptop and workstation stock directly from ODEN. Receive wholesale tier pricing, transparent condition grading, and zero supply uncertainty.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-oden-navy">
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-oden-blue mr-2 mt-0.5 flex-shrink-0" />
                    <span>Aggressive volume margins on 10, 25, 50+ units</span>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-oden-blue mr-2 mt-0.5 flex-shrink-0" />
                    <span>Daily live WhatsApp stock manifest & incoming arrivals</span>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-oden-blue mr-2 mt-0.5 flex-shrink-0" />
                    <span>1-Year warranty transferable to end customers</span>
                  </div>
                  <div className="flex items-start">
                    <Check className="w-4 h-4 text-oden-blue mr-2 mt-0.5 flex-shrink-0" />
                    <span>Pre-tested Grade A+ stock ready for immediate resale</span>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => {
                      setPartnerType("Reseller & Regional IT Dealer");
                      const formEl = document.getElementById("partner-form-section");
                      formEl?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex items-center px-6 py-3 bg-oden-navy hover:bg-oden-blue text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <span>Register as Reseller</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-2" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 bg-oden-navy text-white p-6 space-y-4 text-xs border border-oden-darkBorder">
                <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wide">
                  Dealer Operational Advantages
                </h4>
                <div className="space-y-2.5 text-oden-soft/80">
                  <div className="p-3 bg-oden-graphite border border-white/5">
                    <strong className="text-white block mb-0.5">Zero Dead Inventory:</strong>
                    Because every unit is 35-point tested, your return rate drops below 1%.
                  </div>
                  <div className="p-3 bg-oden-graphite border border-white/5">
                    <strong className="text-white block mb-0.5">Expedited Dispatch:</strong>
                    Orders confirmed before 2:00 PM IST dispatch same-day from Hyderabad.
                  </div>
                </div>
              </div>
            </div>

            {/* Model 3: Referral Partner */}
            <div id="referral" className="border border-oden-border bg-oden-soft p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
                  <span>Programme 03 • Advisory & Referral</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-oden-navy">
                  Corporate IT Referral Partner
                </h3>
                <p className="text-sm sm:text-base text-oden-graphite/85 leading-relaxed">
                  Designed for corporate IT procurement advisors, freelance CIOs, and managed service providers (MSPs). Connect enterprise accounts seeking 20 to 500+ laptops with ODEN and earn structured referral compensation without managing logistics or inventory.
                </p>

                <div className="space-y-2 pt-2 text-xs text-oden-navy">
                  <div className="flex items-center">
                    <Check className="w-4 h-4 text-oden-blue mr-2 flex-shrink-0" />
                    <span>Clear deal registration and account ownership protection</span>
                  </div>
                  <div className="flex items-center">
                    <Check className="w-4 h-4 text-oden-blue mr-2 flex-shrink-0" />
                    <span>Transparent commercial fee disbursements upon contract execution</span>
                  </div>
                  <div className="flex items-center">
                    <Check className="w-4 h-4 text-oden-blue mr-2 flex-shrink-0" />
                    <span>End-to-end client handling by ODEN enterprise account directors</span>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => {
                      setPartnerType("Corporate Referral Partner");
                      const formEl = document.getElementById("partner-form-section");
                      formEl?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex items-center px-6 py-3 bg-white border border-oden-border hover:bg-oden-navy hover:text-white text-oden-navy text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <span>Register Corporate Lead</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-2" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 bg-white border border-oden-border p-6 space-y-3 text-xs text-oden-graphite">
                <div className="p-2.5 bg-oden-soft text-oden-blue inline-block">
                  <Share2 className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-bold text-oden-navy text-sm">
                  Ideal For Technology Consultancies
                </h4>
                <p className="leading-relaxed">
                  Help your enterprise consulting clients modernize hardware while cutting IT expenditure. ODEN provides the complete collateral, proposal decks, and technical spec sheets.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. APPLICATION FORM */}
      <section id="partner-form-section" className="py-20 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
              Partner Registration Portal
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-oden-navy tracking-tight mt-1 mb-3">
              Apply for the ODEN Partner Network.
            </h2>
            <p className="text-sm text-oden-graphite/80 max-w-lg mx-auto leading-relaxed">
              Complete the commercial registration form below. A senior channel manager will review your submission and contact you within 24 business hours.
            </p>
          </div>

          <div className="bg-white border-2 border-oden-navy p-8 sm:p-10 shadow-premium">
            {partnerSubmitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-oden-navy">
                  Partner Application Registered
                </h3>
                <p className="text-sm text-oden-graphite/85 max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold text-oden-navy">{partnerForm.fullName}</span> ({partnerForm.businessName}). Your application for the <span className="font-semibold text-oden-navy">{partnerType}</span> program is being reviewed by our partnerships desk.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setPartnerSubmitted(false)}
                    className="px-6 py-2.5 bg-oden-navy text-white text-xs font-semibold uppercase tracking-wider"
                  >
                    Submit Another Application
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePartnerSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                    Select Partnership Route *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {["Franchise Experience Center", "Reseller & Regional IT Dealer", "Corporate Referral Partner"].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setPartnerType(type)}
                        className={`p-3 text-xs font-medium text-left border transition-all ${
                          partnerType === type
                            ? "bg-oden-navy text-white border-oden-navy shadow-sm"
                            : "bg-oden-soft text-oden-graphite border-oden-border hover:bg-white"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={partnerForm.fullName}
                      onChange={(e) => setPartnerForm({ ...partnerForm, fullName: e.target.value })}
                      placeholder="e.g. Anand Reddy"
                      className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                      Business / Store Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={partnerForm.businessName}
                      onChange={(e) => setPartnerForm({ ...partnerForm, businessName: e.target.value })}
                      placeholder="e.g. CyberTech Solutions"
                      className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={partnerForm.email}
                      onChange={(e) => setPartnerForm({ ...partnerForm, email: e.target.value })}
                      placeholder="anand@cybertech.com"
                      className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={partnerForm.phone}
                      onChange={(e) => setPartnerForm({ ...partnerForm, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                      City & Operating Area *
                    </label>
                    <input
                      type="text"
                      required
                      value={partnerForm.city}
                      onChange={(e) => setPartnerForm({ ...partnerForm, city: e.target.value })}
                      placeholder="e.g. Bangalore / Chennai / Pune"
                      className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                      Current IT Hardware Experience
                    </label>
                    <select
                      value={partnerForm.experience}
                      onChange={(e) => setPartnerForm({ ...partnerForm, experience: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                    >
                      <option value="Established IT Retailer / Dealer (3+ Years)">Established IT Retailer / Dealer (3+ Years)</option>
                      <option value="Corporate IT System Integrator">Corporate IT System Integrator</option>
                      <option value="New Entrepreneur Entering Refurbished Tech">New Entrepreneur Entering Refurbished Tech</option>
                      <option value="Freelance IT Consultant / Procurement Advisor">Freelance IT Consultant / Procurement Advisor</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                    Brief Background & Planned Volume
                  </label>
                  <textarea
                    rows={3}
                    value={partnerForm.notes}
                    onChange={(e) => setPartnerForm({ ...partnerForm, notes: e.target.value })}
                    placeholder="Tell us about your existing client base, estimated monthly laptop volume, or preferred showroom location..."
                    className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy resize-none"
                  />
                </div>

                <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-oden-border">
                  <div className="text-xs text-oden-grey">
                    Direct Partner Desk: <strong className="text-oden-navy font-mono">{COMPANY_INFO.phone}</strong>
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 bg-oden-navy hover:bg-oden-blue text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <span>Submit Partner Application</span>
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

