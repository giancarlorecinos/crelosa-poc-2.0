"use client";

import { motion } from "framer-motion";
import { Radio, Signal } from "lucide-react";
import Link from "next/link";

export default function Navigation() {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: "rgba(5,5,5,0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(57,255,20,0.2)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div
            className="w-7 h-7 flex items-center justify-center"
            style={{ border: "1px solid rgba(57,255,20,0.4)" }}
          >
            <Radio
              size={14}
              style={{ color: "#39FF14" }}
              className="group-hover:animate-pulse"
            />
          </div>
          <span
            className="text-sm font-bold tracking-[0.2em] uppercase"
            style={{ color: "#e5e5e5", fontFamily: "Courier New, monospace" }}
          >
            CRELOSA
          </span>
          <span
            className="text-xs tracking-widest hidden sm:block"
            style={{ color: "rgba(57,255,20,0.5)" }}
          >
            / POC 2.0
          </span>
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          {["Soluciones", "Dispositivos", "Especificaciones", "Contacto"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-xs tracking-[0.15em] uppercase transition-colors duration-200"
                style={{ color: "#555" }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "#39FF14")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "#555")
                }
              >
                {item}
              </a>
            )
          )}
        </div>

        {/* Status badge */}
        <div className="flex items-center gap-2">
          <motion.div
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: "#39FF14" }}
          />
          <span
            className="text-xs tracking-[0.15em] uppercase hidden sm:block"
            style={{ color: "#39FF14", fontFamily: "Courier New, monospace" }}
          >
            SYSTEM STATUS:{" "}
            <span style={{ color: "#39FF14", fontWeight: 700 }}>ONLINE</span>
          </span>
          <Signal size={12} style={{ color: "rgba(57,255,20,0.6)" }} />
        </div>
      </div>
    </motion.nav>
  );
}
