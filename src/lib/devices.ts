export interface DeviceSpec {
  label: string;
  pnc660: string | boolean;
  pnc560: string | boolean;
}

export interface Device {
  model: string;
  badge: string;
  tagline: string;
  description: string;
  image: string;
  accentColor: string;
  features: { icon: string; title: string; detail: string }[];
}

export const devices: Record<"pnc660" | "pnc560", Device> = {
  pnc660: {
    model: "PNC660",
    badge: "FLAGSHIP",
    tagline: "Rugged Command Terminal",
    description:
      "Purpose-built for high-stakes command operations. The PNC660 combines an expansive display with military-grade durability, enabling real-time video dispatch and full situational awareness in the most demanding environments.",
    image: "/images/pnc660-placeholder.svg",
    accentColor: "#39FF14",
    features: [
      {
        icon: "Monitor",
        title: "6\" HD+ Display",
        detail: "Sunlight-readable IPS panel, 1080×2160 resolution",
      },
      {
        icon: "Video",
        title: "Video Dispatch",
        detail: "Full HD video streaming over LTE/Wi-Fi with sub-200ms latency",
      },
      {
        icon: "Shield",
        title: "IP68 / MIL-STD-810H",
        detail: "Waterproof, dustproof, drop-tested to 1.8m on concrete",
      },
      {
        icon: "Battery",
        title: "6000 mAh Battery",
        detail: "36-hour standby · 14h active PTT with GPS on",
      },
      {
        icon: "Radio",
        title: "Broadband PTT",
        detail: "Sub-300ms call setup · AES-256 end-to-end encryption",
      },
      {
        icon: "Zap",
        title: "Snapdragon 6 Gen 1",
        detail: "Octa-core 2.2GHz · 6GB RAM · 128GB storage",
      },
    ],
  },
  pnc560: {
    model: "PNC560",
    badge: "VERSATILE",
    tagline: "Professional Field Unit",
    description:
      "The definitive tool for versatile field operations. The PNC560 delivers exceptional multi-band scanning, compact ergonomics, and the full MCPTT feature set — engineered for personnel who need professional capabilities without the bulk.",
    image: "/images/pnc560-placeholder.svg",
    accentColor: "#39FF14",
    features: [
      {
        icon: "Cpu",
        title: "5\" FHD Display",
        detail: "1080×1920 IPS, Gorilla Glass 5 protection",
      },
      {
        icon: "Wifi",
        title: "Multi-Band Scanning",
        detail: "LTE B1/B3/B7/B8/B20/B28 · 4×4 MIMO antenna array",
      },
      {
        icon: "Shield",
        title: "IP67 / MIL-STD-810G",
        detail: "Water immersion to 1m · shock and vibration resistant",
      },
      {
        icon: "Battery",
        title: "4500 mAh Battery",
        detail: "30-hour standby · 12h active PTT with location tracking",
      },
      {
        icon: "Radio",
        title: "PoC + LMR Bridge",
        detail: "Seamless bridge to legacy DMR/P25/TETRA networks",
      },
      {
        icon: "Activity",
        title: "Emergency SOS",
        detail: "One-touch lone-worker alert with GPS beacon",
      },
    ],
  },
};

export const specRows: DeviceSpec[] = [
  { label: "Display Size", pnc660: '6" HD+ (1080×2160)', pnc560: '5" FHD (1080×1920)' },
  { label: "Processor", pnc660: "Snapdragon 6 Gen 1 · 2.2GHz", pnc560: "Snapdragon 4 Gen 2 · 2.0GHz" },
  { label: "RAM / Storage", pnc660: "6 GB / 128 GB", pnc560: "4 GB / 64 GB" },
  { label: "Battery Capacity", pnc660: "6000 mAh", pnc560: "4500 mAh" },
  { label: "Active PTT Life", pnc660: "14 hours", pnc560: "12 hours" },
  { label: "IP Rating", pnc660: "IP68", pnc560: "IP67" },
  { label: "MIL-STD Rating", pnc660: "MIL-STD-810H", pnc560: "MIL-STD-810G" },
  { label: "Video Dispatch", pnc660: true, pnc560: false },
  { label: "Multi-Band Scan", pnc660: false, pnc560: true },
  { label: "LMR Bridge", pnc660: false, pnc560: true },
  { label: "PTT Latency", pnc660: "< 300ms", pnc560: "< 400ms" },
  { label: "Encryption", pnc660: "AES-256 E2E", pnc560: "AES-256 E2E" },
  { label: "Weight", pnc660: "298 g", pnc560: "218 g" },
  { label: "Network", pnc660: "4G LTE Cat-12", pnc560: "4G LTE Cat-9" },
];
