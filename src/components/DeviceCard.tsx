"use client";

import { motion, useInView } from "framer-motion";
import {
  Activity,
  Battery,
  Cpu,
  Monitor,
  Radio,
  Shield,
  Video,
  Wifi,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import type { Device } from "@/lib/devices";
import PNC660Illustration from "@/components/PNC660Illustration";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  Monitor,
  Video,
  Shield,
  Battery,
  Radio,
  Zap,
  Cpu,
  Wifi,
  Activity,
};

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

const FEATURE_VARIANTS = {
  hidden: { opacity: 0, x: -16 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, delay: i * 0.08 },
  }),
};

interface DeviceCardProps {
  device: Device;
  reversed?: boolean;
}

export default function DeviceCard({ device, reversed = false }: DeviceCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      variants={CARD_VARIANTS}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="group relative"
      style={{
        border: "1px solid rgba(57,255,20,0.15)",
        transition: "border-color 0.3s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(57,255,20,0.4)";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px rgba(57,255,20,0.06)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(57,255,20,0.15)";
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
      }}
    >
      <div
        className={`flex flex-col ${reversed ? "lg:flex-row-reverse" : "lg:flex-row"}`}
      >
        {/* ── Image panel ── */}
        <div
          className="corner-frame relative lg:w-5/12 min-h-64 lg:min-h-auto flex items-center justify-center overflow-hidden"
          style={{ background: "#080808" }}
        >
          <span className="corner-bl" aria-hidden="true" />
          <span className="corner-tr" aria-hidden="true" />

          {/* Scan line overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)",
            }}
          />

          {/* Badge */}
          <div
            className="absolute top-4 left-4 z-10 px-2 py-1 text-xs tracking-[0.2em] uppercase font-bold"
            style={{
              background: "rgba(57,255,20,0.1)",
              border: "1px solid rgba(57,255,20,0.4)",
              color: "#39FF14",
              fontFamily: "Courier New, monospace",
            }}
          >
            {device.badge}
          </div>

          {device.model === "PNC660" ? (
            <PNC660Illustration className="relative z-[1] w-full h-full p-4" />
          ) : (
            <Image
              src={device.image}
              alt={`Hytera ${device.model}`}
              width={320}
              height={400}
              className="relative z-[1] w-auto max-h-72 lg:max-h-full object-contain p-8"
              priority
            />
          )}
        </div>

        {/* ── Info panel ── */}
        <div className="lg:w-7/12 p-8 lg:p-12 flex flex-col justify-center">
          {/* Model header */}
          <div className="section-label mb-4">HYTERA {device.model}</div>

          <h2
            className="text-3xl lg:text-4xl font-black mb-2 tracking-tight"
            style={{ color: "#e5e5e5", fontFamily: "Courier New, monospace" }}
          >
            {device.tagline}
          </h2>

          <p
            className="text-sm leading-relaxed mb-8 max-w-lg"
            style={{ color: "#666" }}
          >
            {device.description}
          </p>

          {/* Features grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {device.features.map((feat, i) => {
              const Icon = ICON_MAP[feat.icon];
              return (
                <motion.div
                  key={feat.title}
                  custom={i}
                  variants={FEATURE_VARIANTS}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  className="flex items-start gap-3 p-3"
                  style={{ borderLeft: "1px solid rgba(57,255,20,0.2)" }}
                >
                  {Icon !== undefined ? (
                    <Icon size={14} style={{ color: "#39FF14", marginTop: 2, flexShrink: 0 }} />
                  ) : null}
                  <div>
                    <div
                      className="text-xs font-bold tracking-wider uppercase mb-0.5"
                      style={{ color: "#e5e5e5" }}
                    >
                      {feat.title}
                    </div>
                    <div className="text-xs" style={{ color: "#555" }}>
                      {feat.detail}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Model CTA */}
          <div className="mt-8">
            <button className="btn-neon text-xs">
              <span>Ver Ficha Técnica Completa</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
