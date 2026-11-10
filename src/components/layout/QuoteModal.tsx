"use client";

import React, { useState, useEffect } from "react";
import { useQuote } from "@/context/QuoteContext";
import { X, CheckCircle2, ShieldCheck, ArrowRight, MessageSquare, PhoneCall } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export default function QuoteModal() {
  const { isOpen, productContext, closeQuoteModal } = useQuote();
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    type: "Enterprise Bulk Order (5+ Units)",
    product: "",
    quantity: "5-20 Units",
    notes: "",
  });

  useEffect(() => {
    if (productContext) {
      setFormData((prev) => ({
        ...prev,
        product: productContext,
        type: "Single / Multi Unit Direct Inquiry",
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        product: "",
      }));
    }
    setSubmitted(false);
  }, [productContext, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `ODN-${Math.floor(100000 + Math.random() * 900000)}`;
    setRefId(generatedId);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    closeQuoteModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-oden-navy/70 backdrop-blur-md transition-all duration-300">
      <div 
        className="relative w-full max-w-2xl bg-white border border-oden-border shadow-premium rounded-[22px] overflow-hidden max-h-[92vh] flex flex-col animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-5 bg-gradient-to-r from-oden-navy via-oden-cardDark to-oden-navy text-white border-b border-oden-darkBorder">
          <div className="flex items-center space-x-3.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 p-1 flex items-center justify-center">
              <img
                src="/images/oden-emblem.png"
                alt="ODEN Technologies"
                className="w-full h-full object-contain filter drop-shadow-[0_0_6px_rgba(67,137,216,0.6)]"
              />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
                ODEN Procurement Desk
              </span>
              <h3 className="text-lg font-heading font-semibold text-white tracking-tight mt-0.5">
                {productContext ? `Direct Inquiry: ${productContext}` : "Request Enterprise Hardware Quotation"}
              </h3>
            </div>
          </div>
          <button
            onClick={closeQuoteModal}
            className="p-2 text-oden-silver hover:text-white rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Close quote modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto">
          {submitted ? (
            <div className="py-6 text-center">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-5 border border-emerald-200 shadow-sm">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-oden-soft text-oden-navy text-xs font-mono font-medium mb-3">
                Reference ID: {refId}
              </span>
              <h4 className="text-2xl font-heading font-bold text-oden-navy mb-2">
                Quotation Request Received
              </h4>
              <p className="text-sm text-oden-graphite/80 max-w-md mx-auto mb-6 leading-relaxed">
                Thank you, <span className="font-semibold text-oden-navy">{formData.name}</span>. An ODEN enterprise solutions specialist will contact you with a customized spec and commercial sheet within 2 business hours.
              </p>

              <div className="bg-oden-soft/80 border border-oden-border rounded-xl p-4 mb-6 text-left max-w-md mx-auto text-xs space-y-1.5 text-oden-graphite">
                <div className="flex justify-between">
                  <span className="text-oden-grey">Company / Client:</span>
                  <span className="font-semibold">{formData.company || "Direct Individual"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-oden-grey">Email:</span>
                  <span className="font-medium">{formData.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-oden-grey">Requirement:</span>
                  <span className="font-medium">{formData.product || formData.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-oden-grey">Quantity Tier:</span>
                  <span className="font-medium">{formData.quantity}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={`https://wa.me/919390062886?text=Hello%20ODEN%20Technologies%2C%20I%20just%20submitted%20inquiry%20reference%20${refId}%20for%20${encodeURIComponent(formData.product || formData.type)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors shadow-sm"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Fast Track via WhatsApp
                </a>
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-5 py-2.5 bg-oden-navy hover:bg-oden-graphite text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Vikram Sharma"
                    className="w-full px-3.5 py-2.5 bg-oden-soft/50 border border-oden-border rounded-xl focus:border-oden-blue focus:outline-none text-sm text-oden-navy transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Alpha Technologies Pvt Ltd"
                    className="w-full px-3.5 py-2.5 bg-oden-soft/50 border border-oden-border rounded-xl focus:border-oden-blue focus:outline-none text-sm text-oden-navy transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                    Official Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 bg-oden-soft/50 border border-oden-border rounded-xl focus:border-oden-blue focus:outline-none text-sm text-oden-navy transition-colors"
                  />
                </div>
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
                    className="w-full px-3.5 py-2.5 bg-oden-soft/50 border border-oden-border rounded-xl focus:border-oden-blue focus:outline-none text-sm text-oden-navy transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                    Procurement Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-oden-border rounded-xl focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                  >
                    <option value="Enterprise Bulk Order (5+ Units)">Enterprise Bulk Order (5+ Units)</option>
                    <option value="Corporate Fleet Refresh">Corporate Fleet Refresh</option>
                    <option value="Single Workstation / Laptop">Single Workstation / Laptop</option>
                    <option value="Reseller / Dealer Bulk Tier">Reseller / Dealer Bulk Tier</option>
                    <option value="Custom Hardware Configuration">Custom Hardware Configuration</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                    Estimated Quantity
                  </label>
                  <select
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-oden-border rounded-xl focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                  >
                    <option value="1-4 Units (Evaluation / Executive)">1-4 Units (Evaluation / Executive)</option>
                    <option value="5-20 Units (Startup / Branch)">5-20 Units (Startup / Branch)</option>
                    <option value="21-50 Units (Mid-size Department)">21-50 Units (Mid-size Department)</option>
                    <option value="50-200+ Units (Large Enterprise)">50-200+ Units (Large Enterprise)</option>
                  </select>
                </div>
              </div>

              {formData.product && (
                <div className="p-3 bg-oden-icy/60 rounded-xl border border-oden-blue/30 text-xs text-oden-navy">
                  <span className="font-semibold">Selected Equipment:</span> {formData.product}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                  Specification Requirements or Notes
                </label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Mention preferred brands (Dell/Lenovo/HP), minimum RAM/SSD specifications, delivery deadline, or any OS pre-configuration requirements..."
                  className="w-full px-3.5 py-2.5 bg-oden-soft/50 border border-oden-border rounded-xl focus:border-oden-blue focus:outline-none text-sm text-oden-navy transition-colors resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-oden-border mt-4">
                <div className="flex items-center text-xs text-oden-grey">
                  <ShieldCheck className="w-4 h-4 text-oden-blue mr-1.5 flex-shrink-0" />
                  <span>35-Point Certified • 1-Year Hardware Warranty</span>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={closeQuoteModal}
                    className="w-1/2 sm:w-auto px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-oden-grey hover:text-oden-navy transition-colors rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 sm:w-auto inline-flex items-center justify-center px-6 py-2.5 bg-oden-navy hover:bg-oden-blue text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors duration-200 shadow-sm"
                  >
                    <span>Submit RFP</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-2" />
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Modal Footer Callout */}
        <div className="px-6 py-3.5 bg-oden-soft border-t border-oden-border flex items-center justify-between text-xs text-oden-graphite">
          <span className="flex items-center gap-1.5">
            <PhoneCall className="w-3.5 h-3.5 text-oden-blue" />
            <span>Direct Enterprise Line: <strong className="text-oden-navy">{COMPANY_INFO.phone}</strong></span>
          </span>
          <span className="hidden sm:inline text-oden-grey">Hyderabad Hub • PAN India Dispatch</span>
        </div>
      </div>
    </div>
  );
}
