"use client";

import { motion } from "framer-motion";
import { ChevronRight, Shield, Wifi, Zap } from "lucide-react";

const HEADLINE = "THE FUTURE OF CRITICAL COMMUNICATIONS";
const HEADLINE_WORDS = HEADLINE.split(" ");

const PILLS = [
  { icon: Wifi, label: "Push-over-Cellular" },
  { icon: Shield, label: "AES-256 Encryption" },
  { icon: Zap, label: "Sub-300ms PTT" },
];

const CONTAINER_VARIANTS = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const WORD_VARIANTS = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const FADE_UP = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay },
  }),
};

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 scanlines grid-bg overflow-x-hidden"
    >
      {/* Radial green glow origin */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(57,255,20,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Horizontal rule lines */}
      <div
        className="absolute left-0 right-0 pointer-events-none"
        style={{ top: "20%", borderTop: "1px solid rgba(57,255,20,0.06)" }}
      />
      <div
        className="absolute left-0 right-0 pointer-events-none"
        style={{ top: "80%", borderTop: "1px solid rgba(57,255,20,0.06)" }}
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center">
        {/* Top label — symmetric lines on both sides to stay optically centered */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={FADE_UP}
          className="flex items-center justify-center gap-3 mb-8"
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "var(--neon-dim)",
          }}
        >
          <span
            style={{
              display: "block",
              width: 64,
              height: 1,
              background: "var(--neon-border)",
              flexShrink: 0,
            }}
          />
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: "#39FF14" }}
          />
          CRELOSA PUSH-TO-TALK · SOLUCIÓN CELULAR CRÍTICA
          <span
            style={{
              display: "block",
              width: 64,
              height: 1,
              background: "var(--neon-border)",
              flexShrink: 0,
            }}
          />
        </motion.div>

        {/* Animated headline — word-level stagger so the browser can
            wrap naturally at word boundaries. No mid-word clipping. */}
        <motion.h1
          variants={CONTAINER_VARIANTS}
          initial="hidden"
          animate="visible"
          className="mb-6 w-full"
          style={{
            fontFamily: "var(--font-hero), 'Exo 2', sans-serif",
            fontWeight: 200,
            fontSize: "clamp(2.4rem, 6vw, 5.5rem)",
            lineHeight: 1.15,
            letterSpacing: "0.06em",
            textAlign: "center",
            color: "#e5e5e5",
          }}
          aria-label={HEADLINE}
        >
          {HEADLINE_WORDS.map((word, i) => (
            <motion.span
              key={word + i}
              variants={WORD_VARIANTS}
              style={{ display: "inline-block" }}
            >
              {word}
              {i < HEADLINE_WORDS.length - 1 && (
                <span style={{ display: "inline-block", width: "0.4em" }} aria-hidden="true" />
              )}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          custom={0.8}
          initial="hidden"
          animate="visible"
          variants={FADE_UP}
          className="text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-10"
          style={{ color: "#888", fontFamily: "Courier New, monospace" }}
        >
          Comunicaciones de misión crítica sobre redes LTE/5G comerciales.
          Infraestructura robusta, cifrado de extremo a extremo y
          disponibilidad garantizada para equipos en campo.
        </motion.p>

        {/* Feature pills */}
        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={FADE_UP}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
        >
          {PILLS.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 px-4 py-2 text-xs tracking-widest uppercase"
              style={{
                border: "1px solid rgba(57,255,20,0.25)",
                color: "rgba(57,255,20,0.8)",
                fontFamily: "Courier New, monospace",
              }}
            >
              <Icon size={12} />
              {label}
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          custom={1.2}
          initial="hidden"
          animate="visible"
          variants={FADE_UP}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#dispositivos" className="btn-neon">
            <span>Ver Dispositivos</span>
            <ChevronRight size={14} className="relative z-10" />
          </a>
          <a
            href="#especificaciones"
            className="btn-neon"
            style={{ borderColor: "rgba(57,255,20,0.3)", color: "#888" }}
          >
            <span>Tabla de Especificaciones</span>
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          custom={1.6}
          initial="hidden"
          animate="visible"
          variants={FADE_UP}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <span
            className="text-xs tracking-widest uppercase"
            style={{ color: "rgba(57,255,20,0.3)" }}
          >
            SCROLL
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="w-px h-10"
            style={{ background: "linear-gradient(to bottom, rgba(57,255,20,0.4), transparent)" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
