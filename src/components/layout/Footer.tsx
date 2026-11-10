"use client";

import React from "react";
import Link from "next/link";
import { 
  ShieldCheck, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ArrowUpRight, 
  FileCheck,
  CheckCircle2,
  ExternalLink
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export default function Footer() {
  return (
    <footer className="bg-ambient-dark text-white border-t border-oden-darkBorder pt-16 pb-12 relative overflow-hidden">
      {/* Ambient footer glow */}
      <div className="glow-orb w-[700px] h-[700px] bg-oden-blue/10 bottom-[-200px] left-[50%] -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Trust Bar with 18px rounded cards */}
        <div className="pb-12 border-b border-oden-darkBorder/80 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex items-start space-x-3.5 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="p-2.5 rounded-xl bg-oden-navy text-oden-blue border border-white/10 shadow-xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-heading font-semibold text-sm text-white">35-Point Certification</h5>
              <p className="text-xs text-oden-silver mt-0.5 leading-relaxed">Rigorous hardware diagnostics, thermal benchmarks, and cleanroom servicing.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="p-2.5 rounded-xl bg-oden-navy text-oden-blue border border-white/10 shadow-xs">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-heading font-semibold text-sm text-white">1-Year Warranty</h5>
              <p className="text-xs text-oden-silver mt-0.5 leading-relaxed">Standard free comprehensive warranty on every device, extendable to 3 years.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="p-2.5 rounded-xl bg-oden-navy text-oden-blue border border-white/10 shadow-xs">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-heading font-semibold text-sm text-white">100% OEM Original</h5>
              <p className="text-xs text-oden-silver mt-0.5 leading-relaxed">Genuine business-grade laptops from Dell, HP, and Lenovo with OEM power bricks.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="p-2.5 rounded-xl bg-oden-navy text-oden-blue border border-white/10 shadow-xs">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-heading font-semibold text-sm text-white">PAN-India Dispatch</h5>
              <p className="text-xs text-oden-silver mt-0.5 leading-relaxed">Secure anti-static packaging, transit insurance, and expedited delivery.</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links & Directory */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative w-10 h-10 flex items-center justify-center p-0.5 rounded-xl bg-white/10 border border-white/10">
                <img
                  src="/images/oden-emblem.png"
                  alt="ODEN Technologies Logo"
                  className="w-8 h-8 object-contain filter drop-shadow-[0_0_10px_rgba(67,137,216,0.6)]"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-xl tracking-tight text-white leading-none">
                  ODEN<span className="text-oden-blue font-light ml-0.5">.</span>
                </span>
                <span className="text-[9px] font-mono tracking-widest text-oden-silver uppercase mt-0.5">
                  Technologies
                </span>
              </div>
            </Link>

            <p className="text-xs text-oden-silver leading-relaxed max-w-sm">
              ODEN Technologies is a premier international-standard enterprise hardware provider specializing in certified refurbished commercial laptops, desktop fleets, and high-performance workstations for corporations, IT companies, and authorized regional resellers.
            </p>

            <div className="pt-2 text-xs space-y-2 text-oden-silverLight">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-oden-blue mt-0.5 flex-shrink-0" />
                <span>{COMPANY_INFO.address.full}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-oden-blue flex-shrink-0" />
                <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="hover:text-white font-mono transition-colors">
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-oden-blue flex-shrink-0" />
                <a href={`mailto:${COMPANY_INFO.emails.general}`} className="hover:text-white transition-colors">
                  {COMPANY_INFO.emails.general}
                </a>
              </div>
              <div className="flex items-center space-x-2.5">
                <Clock className="w-4 h-4 text-oden-blue flex-shrink-0" />
                <span>{COMPANY_INFO.hours}</span>
              </div>
            </div>
          </div>

          {/* Product Navigation */}
          <div>
            <h4 className="text-xs font-mono font-semibold uppercase tracking-widest text-oden-blue mb-4">
              Hardware Catalog
            </h4>
            <ul className="space-y-2.5 text-xs text-oden-silver">
              <li>
                <Link href="/products?category=laptops" className="hover:text-white transition-colors flex items-center">
                  <span>Refurbished Laptops</span>
                </Link>
              </li>
              <li>
                <Link href="/products?category=desktops" className="hover:text-white transition-colors flex items-center">
                  <span>Desktop Computers & SFF</span>
                </Link>
              </li>
              <li>
                <Link href="/products?category=workstations" className="hover:text-white transition-colors flex items-center">
                  <span>Precision Workstations</span>
                </Link>
              </li>
              <li>
                <Link href="/products?category=monitors" className="hover:text-white transition-colors flex items-center">
                  <span>Monitors & Docking Stations</span>
                </Link>
              </li>
              <li>
                <Link href="/products?brand=Dell" className="hover:text-white transition-colors">
                  Dell Latitude & Precision Fleets
                </Link>
              </li>
              <li>
                <Link href="/products?brand=Lenovo" className="hover:text-white transition-colors">
                  Lenovo ThinkPad Series
                </Link>
              </li>
              <li>
                <Link href="/products?brand=HP" className="hover:text-white transition-colors">
                  HP EliteBook & ZBook Series
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions & Engineering */}
          <div>
            <h4 className="text-xs font-mono font-semibold uppercase tracking-widest text-oden-blue mb-4">
              Solutions & Engineering
            </h4>
            <ul className="space-y-2.5 text-xs text-oden-silver">
              <li>
                <Link href="/refurbishment-process" className="hover:text-white transition-colors">
                  Refurbishment Methodology
                </Link>
              </li>
              <li>
                <Link href="/refurbishment-process#inspection-35" className="hover:text-white transition-colors">
                  35-Point Diagnostic Protocol
                </Link>
              </li>
              <li>
                <Link href="/enterprise-solutions" className="hover:text-white transition-colors">
                  Enterprise Bulk Procurement
                </Link>
              </li>
              <li>
                <Link href="/enterprise-solutions#deployment" className="hover:text-white transition-colors">
                  Corporate IT Deployment
                </Link>
              </li>
              <li>
                <Link href="/enterprise-solutions#custom-config" className="hover:text-white transition-colors">
                  Custom Hardware Configuration
                </Link>
              </li>
              <li>
                <Link href="/warranty-registration" className="hover:text-white transition-colors">
                  Warranty Registration Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Partnerships & Company */}
          <div>
            <h4 className="text-xs font-mono font-semibold uppercase tracking-widest text-oden-blue mb-4">
              Partners & Company
            </h4>
            <ul className="space-y-2.5 text-xs text-oden-silver">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About ODEN Technologies
                </Link>
              </li>
              <li>
                <Link href="/partner-with-us" className="hover:text-white transition-colors">
                  Franchise Opportunities
                </Link>
              </li>
              <li>
                <Link href="/partner-with-us#resellers" className="hover:text-white transition-colors">
                  Resellers & Dealer Network
                </Link>
              </li>
              <li>
                <Link href="/partner-with-us#referral" className="hover:text-white transition-colors">
                  Referral Partner Program
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Hyderabad Experience Center
                </Link>
              </li>
              <li>
                <a 
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 transition-colors inline-flex items-center"
                >
                  <span>WhatsApp Business Desk</span>
                  <ArrowUpRight className="w-3 h-3 ml-1" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Legal & Attribution */}
        <div className="pt-8 mt-4 border-t border-oden-darkBorder/60 flex flex-col md:flex-row items-center justify-between text-xs text-oden-silver space-y-4 md:space-y-0">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {new Date().getFullYear()} ODEN Technologies. All rights reserved.</span>
            <span className="text-oden-darkBorder">|</span>
            <span>Certified Enterprise Refurbished Hardware</span>
          </div>

          <div className="flex items-center space-x-6 text-[11px]">
            <Link href="/contact" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Terms of Supply
            </Link>
            <Link href="/warranty-registration" className="hover:text-white transition-colors">
              Warranty Terms & SLA
            </Link>
            <a 
              href="https://odentechno.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-oden-silver/60 hover:text-white transition-colors inline-flex items-center"
            >
              <span>odentechno.com</span>
              <ExternalLink className="w-2.5 h-2.5 ml-1" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
