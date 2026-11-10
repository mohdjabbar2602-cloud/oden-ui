export interface ProcessStep {
  number: string;
  title: string;
  tagline: string;
  description: string;
  details: string[];
  image: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Hardware Sourcing",
    tagline: "Direct Corporate Tier-1 Asset Sourcing",
    description: "We source exclusively from multinational corporate refresh cycles, verified enterprise leasing firms, and certified OEM partners. We never source consumer-grade retail castoffs.",
    details: [
      "Solely enterprise-grade models (Latitude, EliteBook, ThinkPad)",
      "Strict chain-of-custody verification and legal clearance",
      "Immediate barcoding and enterprise inventory serialization"
    ],
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
  },
  {
    number: "02",
    title: "Initial Inspection & Sanitization",
    tagline: "DoD 5220.22-M Compliant Data Sanitization",
    description: "Every unit undergoes physical triage to assess structural integrity, hinge tension, and chassis health, followed by cryptographic military-grade data erasure.",
    details: [
      "Certified NIST 800-88 / DoD 5220.22-M 3-pass wipe",
      "Detailed visual inspection for micro-cracks or structural fatigue",
      "Port, hinge, and latch physical tolerance calibration"
    ],
    image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80"
  },
  {
    number: "03",
    title: "Component Diagnostics",
    tagline: "Hardware-Level Diagnostic Benchmarking",
    description: "Our certified technicians execute comprehensive hardware-level diagnostics on motherboards, memory channels, VRMs, battery cells, and storage controllers.",
    details: [
      "MemTest86+ full multi-pass memory validation",
      "S.M.A.R.T. disk sector analysis and NVMe throughput testing",
      "Motherboard capacitor, MOSFET, and thermal probe verification"
    ],
    image: "https://images.unsplash.com/photo-1597733336794-12d05021d510?auto=format&fit=crop&w=800&q=80"
  },
  {
    number: "04",
    title: "Cleaning & Optimisation",
    tagline: "Thermal Re-Pasting & Cleanroom Restoration",
    description: "Devices are completely disassembled for sonic cleaning, dust extraction, fan lubrication, and application of premium Arctic MX-4 thermal compound.",
    details: [
      "Disassembly down to bare chassis for ultrasonic air cleaning",
      "Application of high-thermal-conductivity compound to CPU/GPU",
      "Full keyboard key-switch ultrasonic sanitization and testing"
    ],
    image: "https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=800&q=80"
  },
  {
    number: "05",
    title: "Performance Testing",
    tagline: "72-Hour Continuous Load Stress Testing",
    description: "Hardware is placed in our thermal test chambers and subjected to 72 continuous hours of Prime95, FurMark, and battery burn-in cycles under real-world workloads.",
    details: [
      "Battery charge/discharge cycle validation (Guaranteed >85% OEM health)",
      "Continuous display test for dead pixels, backlight bleed, and color accuracy",
      "All I/O ports (Thunderbolt, HDMI, USB-C, Audio) tested under load"
    ],
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80"
  },
  {
    number: "06",
    title: "Quality Certification",
    tagline: "ODEN 35-Point Certification & Tamper Packaging",
    description: "Only devices that pass all 35 inspection checkpoints without error receive the ODEN Certified seal, custom diagnostic printout, and 1-Year Comprehensive Warranty.",
    details: [
      "Issuance of serialized ODEN Certificate of Authenticity",
      "Clean OS deployment (Windows 11 Pro Enterprise OEM licensed)",
      "Secure ESD anti-static packaging with custom molded protective foam"
    ],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
  }
];

export const INSPECTION_POINTS_35 = [
  { category: "Physical & Chassis", points: ["Hinge tension & smoothness", "Base & top cover cosmetic integrity", "Chassis alignment & screw threading", "Rubber footings & base ventilation", "Bezel fitment & structural seal"] },
  { category: "Display & Visuals", points: ["Zero dead pixel validation", "Uniform backlight & zero pressure spots", "Color gamut & brightness calibration", "IPS viewing angle integrity", "Webcam & IR sensor clarity"] },
  { category: "Processing & Thermal", points: ["CPU peak frequency boost validation", "Thermal paste application & heat pipe conductivity", "Fan bearing noise & RPM curve under load", "VRM power delivery stability", "72-hour Prime95 burn-in stability"] },
  { category: "Memory & Storage", points: ["MemTest86+ full multi-pass zero-error test", "NVMe PCIe sequential read/write speed verification", "S.M.A.R.T. health & sector integrity > 98%", "DoD 5220.22-M sanitized data wipe log", "Dual-channel memory parity verification"] },
  { category: "Power & Battery", points: ["Battery capacity > 85% original OEM design", "Charge cycle count within enterprise safety limits", "Fast charging / USB-PD curve validation", "Original OEM power brick wattage testing", "DC jack / USB-C port mechanical firmness"] },
  { category: "I/O & Connectivity", points: ["Thunderbolt / USB-C display & data bandwidth", "All USB Type-A data transmission test", "HDMI / DisplayPort 4K 60Hz video output", "Wi-Fi 6 signal strength & dual-band throughput", "Bluetooth 5.x peripheral pairing & low latency"] },
  { category: "Audio & Input", points: ["Individual key switch response & tactile feel", "Keyboard backlighting uniformity", "Precision touchpad gesture tracking & click feel", "Dual microphone array voice capture test", "Stereo speaker balance & distortion-free output"] }
];

