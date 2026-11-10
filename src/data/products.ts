export interface Product {
  id: string;
  name: string;
  brand: "Dell" | "Lenovo" | "HP" | "Apple";
  category: "laptops" | "desktops" | "workstations" | "monitors";
  condition: "Certified Grade A+" | "Certified Grade A";
  processor: string;
  ram: string;
  storage: string;
  display?: string;
  graphics?: string;
  batteryHealth?: string;
  originalPriceEstimate?: string;
  odenPriceEstimate: string;
  warranty: string;
  featured?: boolean;
  image: string;
  specsHighlight: string[];
  description: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "dell-latitude-7420",
    name: "Dell Latitude 7420 Ultrabook",
    brand: "Dell",
    category: "laptops",
    condition: "Certified Grade A+",
    processor: "Intel Core i7-1185G7 (11th Gen vPro, up to 4.80 GHz)",
    ram: "16GB DDR4 3200MHz",
    storage: "512GB PCIe NVMe M.2 SSD",
    display: "14.0\" FHD (1920x1080) Anti-Glare IPS 400 nits",
    graphics: "Intel Iris Xe Graphics",
    batteryHealth: "94% OEM Health (6+ hrs tested)",
    odenPriceEstimate: "₹28,500",
    warranty: "1 Year Comprehensive Warranty included",
    featured: true,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80",
    specsHighlight: ["Carbon Fiber & Aluminum Chassis", "Thunderbolt 4 / USB-C PD", "IR Camera with Windows Hello", "Weighs only 1.22 kg"],
    description: "Enterprise flagship ultrabook built for executive reliability. Fully cleaned, thermally re-pasted, and stress-tested over 72 hours."
  },
  {
    id: "lenovo-thinkpad-t14-gen2",
    name: "Lenovo ThinkPad T14 Gen 2",
    brand: "Lenovo",
    category: "laptops",
    condition: "Certified Grade A+",
    processor: "AMD Ryzen 7 PRO 5850U (8 Cores / 16 Threads)",
    ram: "32GB DDR4 High-Frequency",
    storage: "1TB PCIe NVMe SSD",
    display: "14.0\" FHD (1920x1080) Low Power IPS Display",
    graphics: "AMD Radeon Graphics",
    batteryHealth: "92% OEM Health",
    odenPriceEstimate: "₹34,000",
    warranty: "1 Year Comprehensive Warranty included",
    featured: true,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80",
    specsHighlight: ["MIL-STD-810H Military Spec Tested", "Legendary Spill-Resistant Keyboard", "Dual Far-Field Microphones", "Hardware TPM 2.0 Security"],
    description: "The gold standard for corporate engineering and software development teams. Maximum performance and extreme durability."
  },
  {
    id: "hp-elitebook-840-g8",
    name: "HP EliteBook 840 G8",
    brand: "HP",
    category: "laptops",
    condition: "Certified Grade A+",
    processor: "Intel Core i5-1145G7 vPro (Quad Core)",
    ram: "16GB DDR4 (Expandable to 64GB)",
    storage: "512GB PCIe NVMe SSD",
    display: "14.0\" FHD Anti-Glare Sure View Privacy Screen",
    graphics: "Intel Iris Xe Graphics",
    batteryHealth: "90% OEM Health",
    odenPriceEstimate: "₹26,900",
    warranty: "1 Year Comprehensive Warranty included",
    featured: true,
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80",
    specsHighlight: ["All-Aluminum Precision CNC Chassis", "Bang & Olufsen Tuned Audio", "HP Sure Start BIOS Protection", "Wi-Fi 6 + Bluetooth 5.0"],
    description: "Sleek enterprise mobility with premium build quality and hardware security suited for consulting and financial enterprises."
  },
  {
    id: "dell-precision-5560",
    name: "Dell Precision 5560 Workstation",
    brand: "Dell",
    category: "workstations",
    condition: "Certified Grade A+",
    processor: "Intel Core i7-11800H (8 Cores / 16 Threads, 4.6GHz)",
    ram: "32GB DDR4 ECC Supported",
    storage: "1TB Ultra-Fast NVMe SSD",
    display: "15.6\" UltraSharp 4K UHD+ (3840x2400) 500 nits 100% AdobeRGB",
    graphics: "NVIDIA RTX A2000 4GB GDDR6 Dedicated",
    batteryHealth: "89% OEM Health",
    odenPriceEstimate: "₹58,000",
    warranty: "1 Year Comprehensive Warranty included",
    featured: true,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
    specsHighlight: ["ISV Certified for AutoCAD / Revit / Premiere", "Dual Fan Vapor Chamber Cooling", "InfinityEdge 16:10 Display", "CNC Machined Aluminum & Carbon Fiber"],
    description: "High-end mobile workstation engineered for CAD architects, 3D artists, machine learning, and video post-production."
  },
  {
    id: "hp-zbook-fury-15-g8",
    name: "HP ZBook Fury 15 G8 Workstation",
    brand: "HP",
    category: "workstations",
    condition: "Certified Grade A+",
    processor: "Intel Xeon W-11955M / i9-11950H (8 Cores, 5.0GHz)",
    ram: "64GB DDR4 (Supports up to 128GB)",
    storage: "2TB Dual NVMe RAID Ready",
    display: "15.6\" FHD 100% DCI-P3 Anti-Glare DreamColor",
    graphics: "NVIDIA RTX A3000 6GB GDDR6",
    batteryHealth: "91% OEM Health",
    odenPriceEstimate: "₹69,500",
    warranty: "1 Year Comprehensive Warranty included",
    featured: false,
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80",
    specsHighlight: ["Desktop-Class Thermal Cooling System", "Tool-less Chassis Access for Upgrades", "HP ZCentral Remote Boost Ready", "Dual Thunderbolt 4 Ports"],
    description: "Desktop replacement power in a rugged, certified mobile workstation for complex computational simulation and rendering."
  },
  {
    id: "lenovo-thinkcentre-m70q-tiny",
    name: "Lenovo ThinkCentre M70q Tiny Gen 2 Desktop",
    brand: "Lenovo",
    category: "desktops",
    condition: "Certified Grade A+",
    processor: "Intel Core i5-11500T (6 Cores / 12 Threads)",
    ram: "16GB DDR4 (Expandable)",
    storage: "512GB PCIe M.2 SSD + 1TB HDD Slot",
    graphics: "Intel UHD Graphics 750 (Dual DP + HDMI)",
    odenPriceEstimate: "₹21,500",
    warranty: "1 Year Comprehensive Warranty included",
    featured: true,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
    specsHighlight: ["Compact 1-Liter Form Factor", "VESA Mountable Behind Any Monitor", "Whisper-Quiet ICE 4.0 Cooling", "Low Power 65W Consumption"],
    description: "Ultra-compact corporate desktop engineered for maximum space-efficiency in banking, customer care, and office environments."
  },
  {
    id: "dell-optiplex-7090-sff",
    name: "Dell OptiPlex 7090 SFF Desktop",
    brand: "Dell",
    category: "desktops",
    condition: "Certified Grade A+",
    processor: "Intel Core i7-10700 (8 Cores / 16 Threads, 4.8GHz)",
    ram: "16GB DDR4 Dual-Channel",
    storage: "512GB NVMe SSD + 1TB Secondary HDD",
    graphics: "Intel UHD Graphics 630 / PCIe Low Profile Card Ready",
    odenPriceEstimate: "₹24,900",
    warranty: "1 Year Comprehensive Warranty included",
    featured: false,
    image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=800&q=80",
    specsHighlight: ["Tool-less Serviceable Design", "Intel vPro Out-of-band Management", "Dual DisplayPort 1.4 Native Support", "High-efficiency 80 PLUS Bronze PSU"],
    description: "Enterprise workhorse designed for corporate fleets demanding 24/7 uptime, ease of IT deployment, and modular serviceability."
  },
  {
    id: "dell-ultrasharp-u2720q",
    name: "Dell UltraSharp U2720Q 27\" 4K USB-C Monitor",
    brand: "Dell",
    category: "monitors",
    condition: "Certified Grade A+",
    processor: "N/A",
    ram: "N/A",
    storage: "N/A",
    display: "27.0\" IPS 4K UHD (3840x2160) 99% sRGB 95% DCI-P3",
    odenPriceEstimate: "₹18,500",
    warranty: "1 Year ODEN Warranty",
    featured: true,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
    specsHighlight: ["90W USB-C Single-Cable Power Delivery", "Fully Ergonomic Height/Tilt/Pivot Stand", "Zero Dead Pixel Guarantee", "Ultra-thin Bezel for Dual Monitor Setup"],
    description: "Premier corporate 4K monitor with integrated USB-C docking hub, perfect for modern clutter-free laptop desk setups."
  },
  {
    id: "lenovo-thinkpad-x1-carbon-gen8",
    name: "Lenovo ThinkPad X1 Carbon Gen 8",
    brand: "Lenovo",
    category: "laptops",
    condition: "Certified Grade A+",
    processor: "Intel Core i7-10610U vPro (Quad Core)",
    ram: "16GB LPDDR3",
    storage: "512GB PCIe High-Speed SSD",
    display: "14.0\" FHD (1920x1080) Anti-glare Low Power 400 nits",
    graphics: "Intel UHD Graphics",
    batteryHealth: "93% OEM Health",
    odenPriceEstimate: "₹36,500",
    warranty: "1 Year Comprehensive Warranty included",
    featured: false,
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    specsHighlight: ["Featherlight 1.09 kg Carbon Fiber Body", "Dolby Atmos 4-Speaker Sound System", "Match-on-Chip Fingerprint Sensor", "Rapid Charge Technology (80% in 60m)"],
    description: "The pinnacle of executive mobility. Ultra-lightweight construction with the legendary ThinkPad typing experience."
  }
];

export const CATEGORIES = [
  {
    id: "laptops",
    title: "Refurbished Enterprise Laptops",
    shortTitle: "Laptops",
    tagline: "Corporate Fleet Grade A+ Ultrabooks & Notebooks",
    count: "450+ Units Available",
    description: "Premium business laptops from Dell Latitude, HP EliteBook, and Lenovo ThinkPad. Fully diagnostic-tested with new battery thresholds.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
    href: "/products?category=laptops",
  },
  {
    id: "desktops",
    title: "Desktop Computers & SFF Systems",
    shortTitle: "Desktops",
    tagline: "High-Efficiency Tiny & Small Form Factor Fleets",
    count: "280+ Units Available",
    description: "Space-saving Dell OptiPlex and Lenovo ThinkCentre desktops engineered for high density office deployments, call centres and banking.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
    href: "/products?category=desktops",
  },
  {
    id: "workstations",
    title: "High-Performance Workstations",
    shortTitle: "Workstations",
    tagline: "ISV-Certified Mobile & Tower Powerhouses",
    count: "120+ Units Available",
    description: "Heavy compute machines with dedicated NVIDIA RTX GPUs and ECC memory for 3D engineering, AI development, and post-production.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
    href: "/products?category=workstations",
  },
  {
    id: "monitors",
    title: "Enterprise Monitors & Accessories",
    shortTitle: "Monitors & Accessories",
    tagline: "UltraSharp Displays & OEM Thunderbolt Docks",
    count: "350+ Units Available",
    description: "Certified Grade A color-calibrated displays, Thunderbolt 3/4 docking stations, original OEM chargers and enterprise peripherals.",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
    href: "/products?category=monitors",
  },
];

