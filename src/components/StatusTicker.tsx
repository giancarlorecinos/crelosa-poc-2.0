"use client";

import { motion } from "framer-motion";
import { Activity, Lock, Radio, Server, Signal, Wifi } from "lucide-react";

const ITEMS = [
  { icon: Signal, text: "SEÑAL: 4G LTE ACTIVA" },
  { icon: Activity, text: "UPTIME: 99.97%" },
  { icon: Lock, text: "CIFRADO: AES-256" },
  { icon: Server, text: "NODOS: 847 EN LÍNEA" },
  { icon: Radio, text: "PTT LATENCIA: < 300ms" },
  { icon: Wifi, text: "COBERTURA: NACIONAL" },
  { icon: Activity, text: "LLAMADAS ACTIVAS: 12,440" },
  { icon: Lock, text: "PROTOCOLO: MCPTT 3GPP" },
];

// Duplicate for seamless loop
const TICKER_ITEMS = [...ITEMS, ...ITEMS];

export default function StatusTicker() {
  return (
    <div
      className="overflow-hidden py-3 relative"
      style={{
        borderTop: "1px solid rgba(57,255,20,0.15)",
        borderBottom: "1px solid rgba(57,255,20,0.15)",
        background: "rgba(57,255,20,0.02)",
      }}
    >
      {/* Left fade */}
      <div
        className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{
          background: "linear-gradient(to right, #050505, transparent)",
        }}
      />
      {/* Right fade */}
      <div
        className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{
          background: "linear-gradient(to left, #050505, transparent)",
        }}
      />

      <motion.div
        className="flex items-center gap-10 w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
      >
        {TICKER_ITEMS.map(({ icon: Icon, text }, i) => (
          <div
            key={i}
            className="flex items-center gap-2 whitespace-nowrap text-xs tracking-widest uppercase shrink-0"
            style={{ color: "rgba(57,255,20,0.6)", fontFamily: "Courier New, monospace" }}
          >
            <Icon size={10} style={{ color: "#39FF14" }} />
            {text}
            <span
              className="mx-4"
              style={{ color: "rgba(57,255,20,0.2)" }}
              aria-hidden="true"
            >
              ·
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
