"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { 
  Laptop, 
  Monitor, 
  Cpu, 
  Layers, 
  ShieldCheck, 
  Search, 
  Filter, 
  Check, 
  ArrowRight, 
  FileCheck, 
  SlidersHorizontal,
  Battery,
  HardDrive,
  Info
} from "lucide-react";
import { PRODUCTS, Product } from "@/data/products";
import { useQuote } from "@/context/QuoteContext";

function ProductsCatalogContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialBrand = searchParams.get("brand") || "all";

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProductDetails, setSelectedProductDetails] = useState<Product | null>(null);

  const { openQuoteModal } = useQuote();

  const categories = [
    { id: "all", label: "All Hardware", icon: Layers },
    { id: "laptops", label: "Enterprise Laptops", icon: Laptop },
    { id: "desktops", label: "Desktop & SFF", icon: Monitor },
    { id: "workstations", label: "Mobile Workstations", icon: Cpu },
    { id: "monitors", label: "Displays & Docks", icon: Layers },
  ];

  const brands = ["all", "Dell", "Lenovo", "HP"];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
      const matchesBrand = selectedBrand === "all" || product.brand.toLowerCase() === selectedBrand.toLowerCase();
      const matchesSearch = 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.processor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesBrand && matchesSearch;
    });
  }, [selectedCategory, selectedBrand, searchQuery]);

  return (
    <div className="bg-white min-h-screen">
      {/* Page Hero Header */}
      <div className="bg-oden-navy text-white py-16 lg:py-20 border-b border-oden-darkBorder relative overflow-hidden">
        <div className="absolute inset-0 tech-grid-dark opacity-30 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
              Certified Enterprise Catalog
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
              Enterprise Hardware Inventory.
            </h1>
            <p className="text-sm sm:text-base text-oden-soft/80 leading-relaxed max-w-2xl">
              Inspect our current stock of certified business-grade ultrabooks, SFF desktop fleets, and ISV-certified mobile workstations. Every unit passes our 35-point testing protocol and carries a 1-year comprehensive warranty.
            </p>
          </div>
        </div>
      </div>

      {/* Control Bar: Filters & Search */}
      <div className="sticky top-[73px] z-30 bg-white border-b border-oden-border shadow-subtle py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Category Pills */}
            <div className="flex items-center space-x-1 sm:space-x-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`inline-flex items-center px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                      isActive
                        ? "bg-oden-navy text-white shadow-sm"
                        : "bg-oden-soft text-oden-graphite hover:bg-oden-border/60 hover:text-oden-navy"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 mr-1.5" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Brand Filter & Search */}
            <div className="flex items-center space-x-3">
              {/* Brand Selector */}
              <div className="flex items-center space-x-1 bg-oden-soft p-1 border border-oden-border">
                {brands.map((brand) => (
                  <button
                    key={brand}
                    onClick={() => setSelectedBrand(brand)}
                    className={`px-2.5 py-1 text-xs font-mono uppercase tracking-wider transition-colors ${
                      selectedBrand === brand
                        ? "bg-white text-oden-navy font-bold shadow-xs"
                        : "text-oden-grey hover:text-oden-navy"
                    }`}
                  >
                    {brand === "all" ? "All Brands" : brand}
                  </button>
                ))}
              </div>

              {/* Search Box */}
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-oden-grey absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search model, CPU, specs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 bg-oden-soft/50 border border-oden-border text-xs text-oden-navy placeholder-oden-grey focus:outline-none focus:border-oden-blue"
                />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Main Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-oden-border text-xs text-oden-grey">
          <div>
            Showing <strong className="text-oden-navy">{filteredProducts.length}</strong> certified models matching criteria
          </div>
          <div className="hidden sm:flex items-center space-x-4">
            <span className="flex items-center text-oden-navy">
              <ShieldCheck className="w-3.5 h-3.5 text-oden-blue mr-1" />
              Grade A+ Physical Condition
            </span>
            <span>•</span>
            <span className="flex items-center text-oden-navy">
              <FileCheck className="w-3.5 h-3.5 text-oden-blue mr-1" />
              1-Year Comprehensive Warranty
            </span>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center bg-oden-soft border border-oden-border p-8">
            <Info className="w-10 h-10 text-oden-blue mx-auto mb-3" />
            <h3 className="text-lg font-heading font-bold text-oden-navy">No Exact Inventory Matches</h3>
            <p className="text-xs text-oden-graphite/80 max-w-md mx-auto mt-1 mb-5">
              We frequently receive uncatalogued corporate fleets. Contact our procurement desk with your exact specifications.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSelectedBrand("all");
                setSearchQuery("");
              }}
              className="px-4 py-2 bg-oden-navy text-white text-xs font-semibold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-white border border-oden-border shadow-subtle hover:border-oden-navy transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Image Frame */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-oden-graphite border-b border-oden-border">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                      <span className="bg-oden-navy/95 backdrop-blur-sm text-white text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 border border-white/10 font-semibold">
                        {product.condition}
                      </span>
                      {product.featured && (
                        <span className="bg-oden-blue text-white text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 font-semibold">
                          Fleet Star
                        </span>
                      )}
                    </div>

                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-0.5 text-[10px] font-mono font-bold text-oden-navy">
                      {product.brand}
                    </div>

                    {product.batteryHealth && (
                      <div className="absolute bottom-2 left-2 bg-black/75 backdrop-blur-sm text-emerald-400 text-[10px] font-mono px-2 py-0.5 flex items-center gap-1">
                        <Battery className="w-3 h-3 text-emerald-400" />
                        <span>{product.batteryHealth}</span>
                      </div>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="p-6 space-y-4">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-oden-blue font-semibold">
                        {product.category.toUpperCase()} • {product.brand}
                      </span>
                      <h3 className="text-lg font-heading font-bold text-oden-navy group-hover:text-oden-blue transition-colors mt-0.5">
                        {product.name}
                      </h3>
                    </div>

                    {/* Hardware Specifications Matrix */}
                    <div className="bg-oden-soft p-3 text-xs space-y-1.5 border border-oden-border/60 font-mono text-oden-graphite">
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="text-oden-grey">CPU:</span>
                        <span className="font-semibold text-oden-navy truncate max-w-[200px]" title={product.processor}>
                          {product.processor}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="text-oden-grey">RAM / SSD:</span>
                        <span className="font-semibold text-oden-navy">
                          {product.ram} • {product.storage}
                        </span>
                      </div>
                      {product.display && (
                        <div className="flex justify-between items-center text-[11px]">
                          <span className="text-oden-grey">Display:</span>
                          <span className="text-oden-navy truncate max-w-[200px]" title={product.display}>
                            {product.display}
                          </span>
                        </div>
                      )}
                      {product.graphics && (
                        <div className="flex justify-between items-center text-[11px]">
                          <span className="text-oden-grey">Graphics:</span>
                          <span className="text-oden-navy truncate max-w-[200px]">
                            {product.graphics}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Highlights */}
                    <div className="space-y-1 pt-1">
                      {product.specsHighlight.slice(0, 2).map((h, i) => (
                        <div key={i} className="flex items-center text-[11px] text-oden-graphite">
                          <Check className="w-3 h-3 text-oden-blue mr-1.5 flex-shrink-0" />
                          <span className="truncate">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer: Commercial Tier & Inquire Action */}
                <div className="p-6 pt-0">
                  <div className="pt-4 border-t border-oden-border flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-oden-grey block">
                        Commercial Tier
                      </span>
                      <span className="text-lg font-heading font-extrabold text-oden-navy">
                        {product.odenPriceEstimate}
                      </span>
                      <span className="text-[10px] text-oden-grey ml-1">/ unit</span>
                    </div>

                    <button
                      onClick={() => openQuoteModal(product.name)}
                      className="inline-flex items-center px-4 py-2 bg-oden-navy hover:bg-oden-blue text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                    >
                      <span>Inquire / RFP</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* Corporate Procurement Callout */}
        <div className="mt-16 p-8 bg-oden-navy text-white border border-oden-darkBorder flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-oden-blue font-semibold">
              Bulk Fleet Procurement
            </span>
            <h3 className="text-2xl font-heading font-bold text-white">
              Need 20, 50, or 200+ Identical Machines?
            </h3>
            <p className="text-xs sm:text-sm text-oden-soft/80 max-w-2xl leading-relaxed">
              We specialize in fulfilling uniform corporate fleet deployments with customized RAM/SSD allocations, client OS deployment, and corporate asset-tagging.
            </p>
          </div>

          <div className="flex-shrink-0">
            <button
              onClick={() => openQuoteModal("Bulk Fleet Procurement (20+ Units)")}
              className="inline-flex items-center px-6 py-3.5 bg-oden-blue hover:bg-oden-blueHover text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-md"
            >
              <span>Request Fleet RFP Sheet</span>
              <ArrowRight className="w-3.5 h-3.5 ml-2" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs font-mono">Loading ODEN Hardware Catalog...</div>}>
      <ProductsCatalogContent />
    </Suspense>
  );
}

