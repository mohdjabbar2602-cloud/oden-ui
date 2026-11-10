"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Menu, 
  X, 
  ChevronDown, 
  ArrowUpRight, 
  Laptop, 
  Monitor, 
  Cpu, 
  Layers,
  Building2,
  Server,
  Package,
  Store,
  Users,
  Share2,
  ShieldCheck,
  FileCheck
} from "lucide-react";
import { useQuote } from "@/context/QuoteContext";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const { openQuoteModal } = useQuote();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { 
      name: "Products", 
      href: "/products",
      dropdownKey: "products",
      items: [
        { title: "Laptops", desc: "Certified enterprise ultrabooks (Dell, HP, Lenovo)", href: "/products?category=laptops", icon: Laptop },
        { title: "Desktops", desc: "Compact micro towers & Small Form Factor fleets", href: "/products?category=desktops", icon: Monitor },
        { title: "Workstations", desc: "ISV-certified RTX mobile & desktop compute power", href: "/products?category=workstations", icon: Cpu },
        { title: "Monitors & Accessories", desc: "4K displays, Thunderbolt docks & OEM adapters", href: "/products?category=monitors", icon: Layers },
      ]
    },
    { 
      name: "Solutions", 
      href: "/enterprise-solutions",
      dropdownKey: "solutions",
      items: [
        { title: "Enterprise Procurement", desc: "Standardized fleet hardware with corporate SLA", href: "/enterprise-solutions", icon: Building2 },
        { title: "Corporate IT Solutions", desc: "Custom pre-imaging, BIOS tagging & staging", href: "/enterprise-solutions#deployment", icon: Server },
        { title: "Bulk Hardware Orders", desc: "Tiered wholesale pricing for 20 to 500+ systems", href: "/enterprise-solutions#bulk", icon: Package },
      ]
    },
    { name: "Our Process", href: "/refurbishment-process" },
    { 
      name: "Partnerships", 
      href: "/partner-with-us",
      dropdownKey: "partnerships",
      items: [
        { title: "Franchise", desc: "Establish an ODEN Experience Center in your city", href: "/partner-with-us#franchise", icon: Store },
        { title: "Reseller & Dealer", desc: "Direct central B2B inventory with wholesale margins", href: "/partner-with-us#resellers", icon: Users },
        { title: "Referral Programme", desc: "Earn commission introducing enterprise procurement deals", href: "/partner-with-us#referral", icon: Share2 },
      ]
    },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header 
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        isScrolled 
          ? "bg-[#FAF9F6]/95 backdrop-blur-md border-b border-oden-border shadow-subtle py-3" 
          : "bg-[#FAF9F6] border-b border-oden-border/60 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo with official company emblem */}
          <Link href="/" className="flex items-center group">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-white border border-oden-border p-1 flex items-center justify-center shadow-subtle group-hover:border-oden-petrol transition-colors">
                <img
                  src="/images/oden-emblem.png"
                  alt="ODEN Technologies Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-xl tracking-tight text-oden-charcoal leading-none">
                  ODEN<span className="text-oden-petrol font-light ml-0.5">.</span>
                </span>
                <span className="text-[9px] font-mono tracking-widest text-oden-slate uppercase mt-0.5">
                  Technologies
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-1.5">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

              if (item.dropdownKey) {
                return (
                  <div 
                    key={item.name} 
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(item.dropdownKey!)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link
                      href={item.href}
                      className={`inline-flex items-center px-3 py-2 text-xs font-semibold tracking-wide rounded-lg transition-colors ${
                        isActive 
                          ? "text-oden-petrol bg-oden-petrolTint font-bold" 
                          : "text-oden-charcoal hover:text-oden-petrol hover:bg-oden-stone/40"
                      }`}
                    >
                      <span>{item.name}</span>
                      <ChevronDown className="w-3.5 h-3.5 ml-1 text-oden-slate transition-transform duration-200" />
                    </Link>

                    {/* Refined Dropdown Menu */}
                    {activeDropdown === item.dropdownKey && (
                      <div className="absolute top-full left-0 w-80 bg-white border border-oden-border rounded-xl shadow-elevated p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                        <div className="space-y-1">
                          {item.items?.map((sub) => {
                            const IconComp = sub.icon;
                            return (
                              <Link
                                key={sub.title}
                                href={sub.href}
                                className="flex items-start p-2.5 rounded-lg hover:bg-oden-stone/40 transition-colors group/sub"
                              >
                                <div className="p-2 rounded-md bg-oden-stone/60 text-oden-charcoal group-hover/sub:bg-oden-petrol group-hover/sub:text-white mr-3 transition-colors">
                                  <IconComp className="w-4 h-4" />
                                </div>
                                <div>
                                  <div className="text-xs font-heading font-semibold text-oden-charcoal flex items-center">
                                    <span>{sub.title}</span>
                                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover/sub:opacity-100 text-oden-petrol transition-opacity" />
                                  </div>
                                  <p className="text-[11px] text-oden-slate mt-0.5 leading-snug">
                                    {sub.desc}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-2 text-xs font-semibold tracking-wide rounded-lg transition-colors ${
                    isActive 
                      ? "text-oden-petrol bg-oden-petrolTint font-bold" 
                      : "text-oden-charcoal hover:text-oden-petrol hover:bg-oden-stone/40"
                  }`}
                >
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link
              href="/warranty-registration"
              className="text-xs font-mono text-oden-slate hover:text-oden-charcoal px-2 py-1 transition-colors flex items-center"
            >
              <FileCheck className="w-3.5 h-3.5 mr-1 text-oden-petrol" />
              <span>Warranty</span>
            </Link>

            <button
              onClick={() => openQuoteModal()}
              className="inline-flex items-center px-4 py-2 bg-oden-charcoal hover:bg-oden-petrol text-white text-xs font-semibold tracking-wide rounded-lg transition-all duration-200 shadow-subtle"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1.5 opacity-80" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={() => openQuoteModal()}
              className="px-3 py-1.5 bg-oden-charcoal text-white text-[11px] font-semibold rounded-md"
            >
              Quote
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-oden-charcoal rounded-md hover:bg-oden-stone transition-colors"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-oden-border bg-[#FAF9F6] animate-in slide-in-from-top-2 duration-150">
          <div className="px-4 py-4 space-y-1 divide-y divide-oden-border/60">
            <div className="space-y-1 pb-3">
              {navItems.map((item) => (
                <div key={item.name}>
                  <Link
                    href={item.href}
                    className={`block py-2 px-3 text-sm font-heading font-semibold rounded-md transition-colors ${
                      pathname === item.href 
                        ? "bg-oden-petrolTint text-oden-petrol font-bold" 
                        : "text-oden-charcoal hover:bg-oden-stone/50"
                    }`}
                  >
                    {item.name}
                  </Link>
                  {item.items && (
                    <div className="pl-6 pr-2 py-1 space-y-1 border-l-2 border-oden-petrol/30 ml-3">
                      {item.items.map((sub) => (
                        <Link
                          key={sub.title}
                          href={sub.href}
                          className="block py-1 text-xs text-oden-slate hover:text-oden-petrol"
                        >
                          • {sub.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                href="/warranty-registration"
                className="block py-2 px-3 text-xs font-mono text-oden-slate hover:text-oden-charcoal"
              >
                Device Warranty Registration Desk →
              </Link>
            </div>

            <div className="pt-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openQuoteModal();
                }}
                className="w-full py-2.5 bg-oden-charcoal hover:bg-oden-petrol text-white text-xs font-semibold rounded-lg text-center shadow-subtle"
              >
                Request Enterprise Quotation
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
