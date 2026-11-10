"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Laptop, Monitor, Cpu, Layers } from "lucide-react";
import { CATEGORIES } from "@/data/products";

export default function ProductCategoriesSection() {
  const laptopCat = CATEGORIES.find(c => c.id === "laptops")!;
  const desktopCat = CATEGORIES.find(c => c.id === "desktops")!;
  const workstationCat = CATEGORIES.find(c => c.id === "workstations")!;
  const monitorCat = CATEGORIES.find(c => c.id === "monitors")!;

  return (
    <section className="py-20 lg:py-32 bg-oden-ivory border-b border-oden-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-oden-border gap-6">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-oden-petrol font-semibold">
              02 / Product Showcase
            </span>
            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-oden-charcoal tracking-tight">
              Technology for Every Workspace.
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-xs sm:text-sm text-oden-slate leading-relaxed mb-3">
              Inspected enterprise computers, micro-desktop fleets, and color-accurate displays ready for immediate deployment.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center text-xs font-mono font-semibold uppercase tracking-wider text-oden-charcoal hover:text-oden-petrol transition-colors group"
            >
              <span>Explore Complete Hardware Inventory</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Gallery with varied image proportions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Hero Card: Business Laptops (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-[22px] border border-oden-border overflow-hidden shadow-subtle hover:shadow-elevated transition-shadow flex flex-col justify-between group">
            <div className="relative aspect-[16/10] overflow-hidden bg-oden-stone/40 border-b border-oden-border">
              <img
                src={laptopCat.image}
                alt={laptopCat.title}
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 ease-out"
              />
              <div className="absolute top-4 left-4 bg-oden-charcoal text-white text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-md">
                {laptopCat.count}
              </div>
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-oden-charcoal text-[11px] font-mono px-2.5 py-1 rounded-md border border-oden-border">
                Dell • ThinkPad • HP
              </div>
            </div>

            <div className="p-8 space-y-4">
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-widest text-oden-petrol font-semibold">
                  Category 01 • Business Laptops
                </span>
                <h3 className="text-2xl font-heading font-bold text-oden-charcoal">
                  Certified Enterprise Ultrabooks
                </h3>
              </div>
              <p className="text-sm text-oden-slate leading-relaxed">
                Dell Latitude 7000 series, Lenovo ThinkPad T/X1, and HP EliteBook machines. Magnesium-alloy bodies, FHD/4K anti-glare displays, and verified OEM battery health above 85%.
              </p>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-xs font-mono text-oden-slate">1-Year Warranty Included</span>
                <Link
                  href={laptopCat.href}
                  className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-white bg-oden-charcoal hover:bg-oden-petrol px-5 py-2.5 rounded-lg transition-colors"
                >
                  <span>Browse Laptop Fleets</span>
                  <ArrowUpRight className="w-4 h-4 ml-1.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column Stack: Desktops & Workstations (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            {/* Desktop Computers */}
            <div className="bg-white rounded-[22px] border border-oden-border p-7 shadow-subtle hover:shadow-elevated transition-shadow flex flex-col justify-between flex-1 group">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-oden-petrol uppercase tracking-widest font-semibold">
                    Category 02 • Office Desktops
                  </span>
                  <span className="text-[10px] font-mono text-oden-slate bg-oden-stone/50 px-2.5 py-0.5 rounded-md">
                    {desktopCat.count}
                  </span>
                </div>
                <h4 className="text-xl font-heading font-bold text-oden-charcoal">
                  Desktop Computers & SFF Systems
                </h4>
                <p className="text-xs text-oden-slate leading-relaxed">
                  Dell OptiPlex and Lenovo ThinkCentre Tiny form factors. High-efficiency systems designed for dense enterprise floors, call centers, and banking operations.
                </p>
              </div>

              <div className="pt-4 border-t border-oden-border mt-4 flex items-center justify-between">
                <span className="text-xs font-mono text-oden-slate">Core i5 / i7 Fleets</span>
                <Link
                  href={desktopCat.href}
                  className="inline-flex items-center text-xs font-semibold tracking-wider text-oden-charcoal hover:text-oden-petrol uppercase font-mono"
                >
                  <span>View Desktops</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </div>
            </div>

            {/* High-Performance Workstations */}
            <div className="bg-white rounded-[22px] border border-oden-border p-7 shadow-subtle hover:shadow-elevated transition-shadow flex flex-col justify-between flex-1 group">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-oden-petrol uppercase tracking-widest font-semibold">
                    Category 03 • High Compute
                  </span>
                  <span className="text-[10px] font-mono text-oden-slate bg-oden-stone/50 px-2.5 py-0.5 rounded-md">
                    {workstationCat.count}
                  </span>
                </div>
                <h4 className="text-xl font-heading font-bold text-oden-charcoal">
                  Precision Mobile Workstations
                </h4>
                <p className="text-xs text-oden-slate leading-relaxed">
                  Dell Precision and HP ZBook machines equipped with dedicated NVIDIA RTX GPUs and ECC memory support for architecture, CAD, and data engineering.
                </p>
              </div>

              <div className="pt-4 border-t border-oden-border mt-4 flex items-center justify-between">
                <span className="text-xs font-mono text-oden-slate">ISV Certified</span>
                <Link
                  href={workstationCat.href}
                  className="inline-flex items-center text-xs font-semibold tracking-wider text-oden-charcoal hover:text-oden-petrol uppercase font-mono"
                >
                  <span>View Workstations</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </div>
            </div>

          </div>

          {/* Full-width Wide Card: Monitors & Peripherals (12 cols) */}
          <div className="lg:col-span-12 bg-white rounded-[22px] border border-oden-border p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-subtle hover:shadow-elevated transition-shadow">
            <div className="flex items-start sm:items-center space-x-5">
              <div className="p-3.5 rounded-xl bg-oden-stone/60 text-oden-charcoal flex-shrink-0">
                <Layers className="w-6 h-6 text-oden-petrol" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono text-oden-petrol uppercase tracking-widest font-semibold">
                    Category 04 • Displays & Accessories
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-oden-stone/60 text-oden-slate">
                    {monitorCat.count}
                  </span>
                </div>
                <h4 className="text-xl font-heading font-bold text-oden-charcoal">
                  Enterprise Monitors & Thunderbolt Docks
                </h4>
                <p className="text-xs sm:text-sm text-oden-slate max-w-2xl leading-relaxed">
                  Dell UltraSharp 4K IPS monitors, OEM USB-C and Thunderbolt 3/4 docking hubs, original high-wattage power adapters, and enterprise input peripherals.
                </p>
              </div>
            </div>

            <div className="flex-shrink-0 w-full md:w-auto">
              <Link
                href={monitorCat.href}
                className="w-full md:w-auto inline-flex items-center justify-center px-6 py-3 bg-oden-charcoal hover:bg-oden-petrol text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors shadow-subtle"
              >
                <span>Browse Monitors & Docks</span>
                <ArrowRight className="w-3.5 h-3.5 ml-2" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
