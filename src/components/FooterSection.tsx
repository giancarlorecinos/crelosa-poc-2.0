"use client";

import { motion, useInView } from "framer-motion";
import { Radio } from "lucide-react";
import { useRef } from "react";

export default function FooterSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.footer
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="py-12 px-6 relative"
      style={{ borderTop: "1px solid rgba(57,255,20,0.15)" }}
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-6">
        {/* Logo row */}
        <div className="flex items-center gap-3">
          <div
            className="w-6 h-6 flex items-center justify-center"
            style={{ border: "1px solid rgba(57,255,20,0.3)" }}
          >
            <Radio size={12} style={{ color: "#39FF14" }} />
          </div>
          <span
            className="text-xs font-bold tracking-[0.25em] uppercase"
            style={{ color: "#e5e5e5", fontFamily: "Courier New, monospace" }}
          >
            CRELOSA COMMUNICATIONS
          </span>
        </div>

        {/* Divider */}
        <div className="w-24 h-px" style={{ background: "rgba(57,255,20,0.15)" }} />

        {/* Tagline */}
        <p
          className="text-xs tracking-[0.3em] uppercase text-center"
          style={{ color: "rgba(57,255,20,0.3)", fontFamily: "Courier New, monospace" }}
        >
          PUSH-OVER-CELLULAR TECHNOLOGY
        </p>

        {/* Links row */}
        <div className="flex items-center gap-8">
          {["Privacidad", "Términos", "Soporte", "Contacto"].map((link) => (
            <a
              key={link}
              href="#"
              className="text-xs tracking-widest uppercase transition-colors duration-200"
              style={{ color: "#333" }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "#39FF14")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "#333")
              }
            >
              {link}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p
          className="text-xs"
          style={{ color: "#2a2a2a", fontFamily: "Courier New, monospace" }}
        >
          © 2025 CRELOSA · POC 2.0 · ALL RIGHTS RESERVED
        </p>
      </div>
    </motion.footer>
  );
}
