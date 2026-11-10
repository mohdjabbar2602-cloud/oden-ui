"use client";

import React, { useState } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageSquare, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Building2,
  ExternalLink
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "Bulk Enterprise Procurement",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* 1. HERO */}
      <section className="bg-oden-navy text-white py-20 lg:py-24 relative overflow-hidden border-b border-oden-darkBorder">
        <div className="absolute inset-0 tech-grid-dark opacity-35 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
              Connect With ODEN Technologies
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-[1.08]">
              Contact Our Engineering & Procurement Team.
            </h1>
            <p className="text-base sm:text-xl text-oden-soft/80 leading-relaxed font-normal pt-2">
              Visit our Hyderabad Experience Center & Diagnostic Facility or reach out to our commercial procurement directors for hardware quotations, fleet evaluations, or partnership inquiries.
            </p>
          </div>
        </div>
      </section>

      {/* 2. CONTACT DETAILS & INTERACTIVE FORM */}
      <section className="py-20 lg:py-24 border-b border-oden-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Left Column: Direct Contact Info (5 cols) */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
                  Direct Communications
                </span>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-oden-navy tracking-tight mt-1 mb-4">
                  Hyderabad Headquarters & Lab
                </h2>
                <p className="text-sm text-oden-graphite/85 leading-relaxed">
                  Our facility houses our executive inventory showroom, diagnostic benches, thermal burn-in racks, and dispatch packaging logistics.
                </p>
              </div>

              {/* Verified Details Cards */}
              <div className="space-y-4 text-xs">
                
                {/* Physical Location */}
                <div className="p-5 bg-oden-soft border border-oden-border flex items-start space-x-4">
                  <div className="p-2.5 bg-oden-navy text-white flex-shrink-0">
                    <MapPin className="w-5 h-5 text-oden-blue" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-heading font-bold text-oden-navy text-sm">Physical Address</h4>
                    <p className="text-oden-graphite leading-relaxed">
                      {COMPANY_INFO.address.street}<br />
                      <span className="text-oden-navy font-semibold">{COMPANY_INFO.address.landmark}</span><br />
                      {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} - {COMPANY_INFO.address.zip}, {COMPANY_INFO.address.country}
                    </p>
                    <a
                      href={COMPANY_INFO.address.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-oden-blue font-medium hover:underline pt-1"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  </div>
                </div>

                {/* Telephone & WhatsApp */}
                <div className="p-5 bg-oden-soft border border-oden-border flex items-start space-x-4">
                  <div className="p-2.5 bg-oden-navy text-white flex-shrink-0">
                    <Phone className="w-5 h-5 text-oden-blue" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-heading font-bold text-oden-navy text-sm">Phone & WhatsApp Desk</h4>
                    <p className="text-oden-graphite leading-relaxed">
                      Call our direct desk for real-time stock inquiries and immediate quotations:
                    </p>
                    <div className="pt-1 flex flex-col gap-1">
                      <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="text-sm font-mono font-bold text-oden-navy hover:text-oden-blue">
                        {COMPANY_INFO.phone}
                      </a>
                      <a
                        href={COMPANY_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-emerald-600 font-semibold hover:underline"
                      >
                        <MessageSquare className="w-3.5 h-3.5 mr-1" />
                        <span>Chat Directly on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Emails */}
                <div className="p-5 bg-oden-soft border border-oden-border flex items-start space-x-4">
                  <div className="p-2.5 bg-oden-navy text-white flex-shrink-0">
                    <Mail className="w-5 h-5 text-oden-blue" />
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <h4 className="font-heading font-bold text-oden-navy text-sm">Department Inboxes</h4>
                    <div className="space-y-1 text-oden-graphite">
                      <div className="flex justify-between">
                        <span className="text-oden-grey">General Inquiries:</span>
                        <a href={`mailto:${COMPANY_INFO.emails.general}`} className="font-mono text-oden-navy hover:underline">
                          {COMPANY_INFO.emails.general}
                        </a>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-oden-grey">Corporate Sales:</span>
                        <a href={`mailto:${COMPANY_INFO.emails.sales}`} className="font-mono text-oden-navy hover:underline">
                          {COMPANY_INFO.emails.sales}
                        </a>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-oden-grey">Enterprise RFP:</span>
                        <a href={`mailto:${COMPANY_INFO.emails.enterprise}`} className="font-mono text-oden-navy hover:underline">
                          {COMPANY_INFO.emails.enterprise}
                        </a>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-oden-grey">Warranty & RMA:</span>
                        <a href={`mailto:${COMPANY_INFO.emails.support}`} className="font-mono text-oden-navy hover:underline">
                          {COMPANY_INFO.emails.support}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="p-5 bg-oden-soft border border-oden-border flex items-start space-x-4">
                  <div className="p-2.5 bg-oden-navy text-white flex-shrink-0">
                    <Clock className="w-5 h-5 text-oden-blue" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-oden-navy text-sm">Showroom & Lab Hours</h4>
                    <p className="text-oden-graphite mt-0.5 leading-relaxed">
                      {COMPANY_INFO.hours}
                    </p>
                    <span className="inline-block mt-1 text-[11px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 border border-emerald-200">
                      Walk-ins & Hardware Inspections Welcome
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Column: Clean Interactive Form (7 cols) */}
            <div className="lg:col-span-7">
              <div className="bg-white border-2 border-oden-navy p-8 sm:p-10 shadow-premium">
                
                <div className="mb-6 pb-4 border-b border-oden-border">
                  <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
                    Inquiry Form
                  </span>
                  <h3 className="text-2xl font-heading font-bold text-oden-navy mt-1">
                    Send Us a Message
                  </h3>
                  <p className="text-xs text-oden-grey mt-1">
                    Fill out the form below. Inquiries are routed directly to the designated department specialist.
                  </p>
                </div>

                {submitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <h3 className="text-2xl font-heading font-bold text-oden-navy">
                      Message Transmitted Successfully
                    </h3>
                    <p className="text-sm text-oden-graphite/85 max-w-md mx-auto leading-relaxed">
                      Thank you, <span className="font-semibold text-oden-navy">{formData.name}</span>. Your inquiry regarding <span className="font-semibold text-oden-navy">{formData.category}</span> has been logged. Our team will contact you shortly.
                    </p>
                    <div className="pt-4">
                      <button
                        onClick={() => setSubmitted(false)}
                        className="px-6 py-2.5 bg-oden-navy text-white text-xs font-semibold uppercase tracking-wider"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your full name"
                          className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@company.com"
                          className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                          Department / Inquiry Type
                        </label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-white border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                        >
                          <option value="Bulk Enterprise Procurement">Bulk Enterprise Procurement</option>
                          <option value="Individual / Executive Hardware">Individual / Executive Hardware</option>
                          <option value="Franchise & Dealership Inquiry">Franchise & Dealership Inquiry</option>
                          <option value="Warranty Registration & Support">Warranty Registration & Support</option>
                          <option value="Technical Lab Benchmarking Visit">Technical Lab Benchmarking Visit</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                        Subject
                      </label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="e.g. Requirement for 25 Dell Latitude 7420 units"
                        className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                        Message Details *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Detail your requirements, preferred hardware models, memory/storage needs, or timeline..."
                        className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy resize-none"
                      />
                    </div>

                    <div className="pt-2 flex items-center justify-between">
                      <span className="text-xs text-oden-grey hidden sm:inline">
                        Average response time: &lt; 2 business hours
                      </span>
                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 bg-oden-navy hover:bg-oden-blue text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                      >
                        <span>Send Transmission</span>
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </button>
                    </div>
                  </form>
                )}

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. EXPERIENCE CENTER MAP SECTION */}
      <section className="py-16 bg-oden-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-oden-border p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
                Location & Accessibility
              </span>
              <h3 className="text-xl font-heading font-bold text-oden-navy">
                Visit ODEN Experience Center in Attapur, Hyderabad
              </h3>
              <p className="text-xs sm:text-sm text-oden-graphite/80 max-w-2xl leading-relaxed">
                Located conveniently on the Attapur Ring Road, right beside Ohri's Cake Nation at Pillar No. 109. Ample parking and immediate testing benches available.
              </p>
            </div>

            <div className="flex-shrink-0 flex gap-3">
              <a
                href={COMPANY_INFO.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 bg-oden-navy hover:bg-oden-blue text-white text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Navigate via GPS</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
              </a>
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>WhatsApp Location</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

