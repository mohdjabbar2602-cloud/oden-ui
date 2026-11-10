import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import QuoteModal from "@/components/layout/QuoteModal";
import { QuoteProvider } from "@/context/QuoteContext";

export const metadata: Metadata = {
  title: "ODEN Technologies | Certified Refurbished Enterprise Hardware & IT Solutions",
  description: "ODEN Technologies delivers certified refurbished enterprise laptops, desktops, and workstations. 35-point inspected, 1-year comprehensive warranty, PAN-India dispatch.",
  keywords: "refurbished laptops, enterprise IT procurement, certified refurbished computers, Dell Latitude, ThinkPad, HP EliteBook, Hyderabad, ODEN Techno",
  openGraph: {
    title: "ODEN Technologies | Re-Engineered Enterprise Hardware",
    description: "Certified Refurbished Business Laptops, Desktops & Workstations. 35-point testing, 1-year warranty, PAN-India delivery.",
    url: "https://odentechno.com",
    siteName: "ODEN Technologies",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased text-oden-graphite bg-white min-h-screen flex flex-col selection:bg-oden-blue selection:text-white">
        <QuoteProvider>
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          <QuoteModal />
        </QuoteProvider>
      </body>
    </html>
  );
}
