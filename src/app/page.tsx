import React from "react";
import HeroSection from "@/components/home/HeroSection";
import BrandIntroSection from "@/components/home/BrandIntroSection";
import ProductCategoriesSection from "@/components/home/ProductCategoriesSection";
import WhyChooseOdenSection from "@/components/home/WhyChooseOdenSection";
import RefurbishmentProcessSection from "@/components/home/RefurbishmentProcessSection";
import QualityCertificationSection from "@/components/home/QualityCertificationSection";
import EnterpriseSolutionsSection from "@/components/home/EnterpriseSolutionsSection";
import WarrantyConfidenceSection from "@/components/home/WarrantyConfidenceSection";
import PartnershipOpportunitiesSection from "@/components/home/PartnershipOpportunitiesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FinalCtaSection from "@/components/home/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      {/* SECTION 2: Hero Experience */}
      <HeroSection />

      {/* SECTION 3: Brand Introduction */}
      <BrandIntroSection />

      {/* SECTION 4: Product Categories */}
      <ProductCategoriesSection />

      {/* SECTION 5: Why Choose ODEN */}
      <WhyChooseOdenSection />

      {/* SECTION 6: Refurbishment Process */}
      <RefurbishmentProcessSection />

      {/* SECTION 7: Quality and Certification */}
      <QualityCertificationSection />

      {/* SECTION 8: Enterprise Solutions */}
      <EnterpriseSolutionsSection />

      {/* SECTION 9: Warranty and Customer Confidence */}
      <WarrantyConfidenceSection />

      {/* SECTION 10: Partnership Opportunities */}
      <PartnershipOpportunitiesSection />

      {/* Corporate Validations & Testimonials */}
      <TestimonialsSection />

      {/* SECTION 11: Final CTA */}
      <FinalCtaSection />
    </>
  );
}
