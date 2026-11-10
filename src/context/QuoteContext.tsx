"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface QuoteContextType {
  isOpen: boolean;
  productContext: string | null;
  openQuoteModal: (productName?: string) => void;
  closeQuoteModal: () => void;
}

const QuoteContext = createContext<QuoteContextType | undefined>(undefined);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [productContext, setProductContext] = useState<string | null>(null);

  const openQuoteModal = (productName?: string) => {
    setProductContext(productName || null);
    setIsOpen(true);
  };

  const closeQuoteModal = () => {
    setIsOpen(false);
    setProductContext(null);
  };

  return (
    <QuoteContext.Provider value={{ isOpen, productContext, openQuoteModal, closeQuoteModal }}>
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const context = useContext(QuoteContext);
  if (!context) {
    throw new Error("useQuote must be used within a QuoteProvider");
  }
  return context;
}

