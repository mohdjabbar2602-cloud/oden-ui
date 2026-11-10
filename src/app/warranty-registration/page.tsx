"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  ShieldCheck, 
  FileCheck, 
  CheckCircle2, 
  Clock, 
  HelpCircle, 
  ArrowRight, 
  Printer, 
  AlertCircle,
  Laptop,
  Check
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export default function WarrantyRegistrationPage() {
  const [submitted, setSubmitted] = useState(false);
  const [certData, setCertData] = useState<any>(null);

  const [formData, setFormData] = useState({
    customerName: "",
    companyName: "",
    email: "",
    phone: "",
    productModel: "Dell Latitude 7420",
    serialNumber: "",
    invoiceRef: "",
    purchaseDate: "",
    purchaseChannel: "ODEN Direct (Hyderabad Hub)",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Calculate 1-year warranty expiry date
    const pDate = formData.purchaseDate ? new Date(formData.purchaseDate) : new Date();
    const expiryDate = new Date(pDate);
    expiryDate.setFullYear(expiryDate.getFullYear() + 1);

    const certificate = {
      ...formData,
      regId: `ODN-WAR-${Math.floor(100000 + Math.random() * 900000)}`,
      regTimestamp: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
      warrantyValidUntil: expiryDate.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
      status: "Active - 1 Year Comprehensive Coverage"
    };

    setCertData(certificate);
    setSubmitted(true);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white min-h-screen">
      {/* 1. HERO */}
      <section className="bg-oden-navy text-white py-16 lg:py-24 relative overflow-hidden border-b border-oden-darkBorder">
        <div className="absolute inset-0 tech-grid-dark opacity-35 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
              Official ODEN Hardware Protection
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight leading-[1.08]">
              Device Warranty Registration Desk.
            </h1>
            <p className="text-sm sm:text-base text-oden-soft/80 leading-relaxed max-w-2xl">
              Register your serialized ODEN enterprise laptop, desktop, or workstation to activate your 1-Year Comprehensive Hardware Warranty and ensure seamless RMA priority support.
            </p>
          </div>
        </div>
      </section>

      {/* 2. REGISTRATION BODY */}
      <section className="py-16 lg:py-24 border-b border-oden-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {submitted && certData ? (
            /* Digital Certificate Confirmation View */
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="bg-white border-4 border-oden-navy p-8 sm:p-12 shadow-premium relative">
                
                {/* Official Stamp Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b-2 border-oden-navy gap-4">
                  <div className="flex items-center space-x-3.5">
                    <img
                      src="/images/oden-emblem.png"
                      alt="ODEN Technologies Emblem"
                      className="w-12 h-12 object-contain"
                    />
                    <div>
                      <h3 className="font-heading font-extrabold text-xl text-oden-navy tracking-tight">
                        ODEN TECHNOLOGIES
                      </h3>
                      <p className="text-[10px] font-mono text-oden-grey uppercase tracking-widest">
                        Official Certified Hardware Warranty Certificate
                      </p>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-mono font-bold">
                      STATUS: ACTIVE COVERAGE
                    </span>
                    <p className="text-[11px] font-mono text-oden-grey mt-1">
                      Certificate ID: {certData.regId}
                    </p>
                  </div>
                </div>

                {/* Certificate Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-oden-graphite mb-8">
                  <div className="p-4 bg-oden-soft/60 border border-oden-border/60 space-y-2">
                    <div className="font-mono uppercase text-oden-blue text-[10px] font-semibold">
                      Owner & Registered Entity
                    </div>
                    <div className="text-sm font-heading font-bold text-oden-navy">
                      {certData.customerName}
                    </div>
                    {certData.companyName && (
                      <div className="text-oden-graphite font-medium">
                        Entity: {certData.companyName}
                      </div>
                    )}
                    <div>Email: <span className="font-mono">{certData.email}</span></div>
                    <div>Contact: <span className="font-mono">{certData.phone}</span></div>
                  </div>

                  <div className="p-4 bg-oden-soft/60 border border-oden-border/60 space-y-2">
                    <div className="font-mono uppercase text-oden-blue text-[10px] font-semibold">
                      Hardware Identity & Serial
                    </div>
                    <div className="text-sm font-heading font-bold text-oden-navy">
                      {certData.productModel}
                    </div>
                    <div>Serial / Service Tag: <span className="font-mono font-bold text-oden-navy">{certData.serialNumber}</span></div>
                    <div>Invoice Ref: <span className="font-mono">{certData.invoiceRef}</span></div>
                    <div>Channel: {certData.purchaseChannel}</div>
                  </div>
                </div>

                {/* Coverage Terms Box */}
                <div className="p-5 bg-oden-navy text-white mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-oden-blue uppercase tracking-widest font-semibold">
                      Warranty Coverage Period
                    </div>
                    <div className="text-base font-heading font-bold text-white">
                      Effective Until: {certData.warrantyValidUntil}
                    </div>
                    <p className="text-xs text-oden-soft/70">
                      Covers full motherboard, processor, display matrix, memory, and NVMe hardware components.
                    </p>
                  </div>
                  <ShieldCheck className="w-12 h-12 text-oden-blue flex-shrink-0" />
                </div>

                {/* Print and Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-oden-border">
                  <button
                    onClick={handlePrint}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-2.5 bg-oden-navy hover:bg-oden-blue text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <Printer className="w-4 h-4 mr-2" />
                    <span>Print / Save Certificate PDF</span>
                  </button>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="w-full sm:w-auto px-6 py-2.5 bg-oden-soft hover:bg-oden-border text-oden-navy text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    Register Another Device
                  </button>
                </div>
              </div>

              {/* Developer Architecture Disclaimer Note */}
              <div className="p-4 bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start space-x-3">
                <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-semibold">Frontend Architecture Integration Note:</strong>
                  <span>
                    This interactive registration validates state and generates certificate serials client-side. To integrate with your production ERP or CRM database, hook this form handler into <code>/api/warranty/register</code>.
                  </span>
                </div>
              </div>
            </div>
          ) : (
            /* Registration Form View */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Guidance Column (4 cols) */}
              <div className="lg:col-span-4 space-y-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
                    Registration Guide
                  </span>
                  <h3 className="text-2xl font-heading font-bold text-oden-navy tracking-tight mt-1 mb-3">
                    Locating Your Serial Number
                  </h3>
                  <p className="text-xs text-oden-graphite/80 leading-relaxed">
                    Every ODEN certified laptop or workstation includes two identifying serials: the original manufacturer Service Tag and the serialized ODEN inspection barcode label located on the bottom chassis.
                  </p>
                </div>

                <div className="p-4 bg-oden-soft border border-oden-border text-xs space-y-3 text-oden-graphite">
                  <div className="flex items-start space-x-2.5">
                    <Check className="w-4 h-4 text-oden-blue flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-oden-navy block">Dell Machines:</strong>
                      7-character alphanumeric Service Tag (e.g. <code>7XYZ991</code>).
                    </div>
                  </div>
                  <div className="flex items-start space-x-2.5">
                    <Check className="w-4 h-4 text-oden-blue flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-oden-navy block">Lenovo ThinkPads:</strong>
                      8-character Serial Number on the base door barcode.
                    </div>
                  </div>
                  <div className="flex items-start space-x-2.5">
                    <Check className="w-4 h-4 text-oden-blue flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-oden-navy block">HP EliteBooks:</strong>
                      10-character Serial on the laser-engraved bottom panel.
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-oden-navy text-white text-xs space-y-2 border border-oden-darkBorder">
                  <div className="font-heading font-bold text-white text-sm">Need Warranty Support?</div>
                  <p className="text-oden-soft/80 leading-relaxed">
                    Have an active machine experiencing an anomaly? Contact our technical bench directly:
                  </p>
                  <div className="font-mono text-oden-blue font-bold">{COMPANY_INFO.phone}</div>
                  <div className="text-[11px] text-oden-soft/60">support@odentechno.com</div>
                </div>
              </div>

              {/* Form Column (8 cols) */}
              <div className="lg:col-span-8">
                <div className="bg-white border-2 border-oden-navy p-8 sm:p-10 shadow-premium">
                  
                  <div className="mb-6 pb-4 border-b border-oden-border">
                    <h3 className="text-2xl font-heading font-bold text-oden-navy">
                      Activate 1-Year Comprehensive Warranty
                    </h3>
                    <p className="text-xs text-oden-grey mt-1">
                      Registration takes under 2 minutes. Please verify all serial numbers accurately.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                          Owner / Customer Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.customerName}
                          onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                          placeholder="e.g. Arjun Mehta"
                          className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                          Company / Organization (Optional)
                        </label>
                        <input
                          type="text"
                          value={formData.companyName}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          placeholder="e.g. Vertex Labs Pvt Ltd"
                          className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="arjun@company.com"
                          className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                          Phone Number *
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
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                          Product Model *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.productModel}
                          onChange={(e) => setFormData({ ...formData, productModel: e.target.value })}
                          placeholder="e.g. Dell Latitude 7420 / ThinkPad T14"
                          className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                          Device Serial / Service Tag *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.serialNumber}
                          onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
                          placeholder="e.g. 7XYZ991 or ODN-2026-441"
                          className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                          Invoice Reference / Order ID *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.invoiceRef}
                          onChange={(e) => setFormData({ ...formData, invoiceRef: e.target.value })}
                          placeholder="e.g. ODN-INV-48291"
                          className="w-full px-3.5 py-2.5 bg-oden-soft/40 border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                          Purchase Date *
                        </label>
                        <input
                          type="date"
                          required
                          value={formData.purchaseDate}
                          onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-white border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-oden-navy mb-1.5">
                        Purchase Channel
                      </label>
                      <select
                        value={formData.purchaseChannel}
                        onChange={(e) => setFormData({ ...formData, purchaseChannel: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white border border-oden-border focus:border-oden-blue focus:outline-none text-sm text-oden-navy"
                      >
                        <option value="ODEN Direct (Hyderabad Experience Center)">ODEN Direct (Hyderabad Experience Center)</option>
                        <option value="ODEN Enterprise Procurement Direct">ODEN Enterprise Procurement Direct</option>
                        <option value="Authorized ODEN Franchise Partner Store">Authorized ODEN Franchise Partner Store</option>
                        <option value="Authorized Regional IT Dealer / Reseller">Authorized Regional IT Dealer / Reseller</option>
                        <option value="Official Online Dispatch / WhatsApp Desk">Official Online Dispatch / WhatsApp Desk</option>
                      </select>
                    </div>

                    <div className="pt-4 flex items-center justify-between border-t border-oden-border">
                      <div className="flex items-center text-xs text-oden-grey">
                        <FileCheck className="w-4 h-4 text-oden-blue mr-1.5 flex-shrink-0" />
                        <span>Instant Serialized Digital Certificate</span>
                      </div>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center px-8 py-3.5 bg-oden-navy hover:bg-oden-blue text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                      >
                        <span>Activate Warranty</span>
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </button>
                    </div>
                  </form>

                </div>
              </div>

            </div>
          )}

        </div>
      </section>
    </div>
  );
}

