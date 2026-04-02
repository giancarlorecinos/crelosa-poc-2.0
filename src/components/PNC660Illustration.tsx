"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

type ScreenState = "off" | "boot" | "active";

interface PNC660IllustrationProps {
  className?: string;
}

export default function PNC660Illustration({ className }: PNC660IllustrationProps) {
  const [screenState, setScreenState] = useState<ScreenState>("active");
  const [isPTTPressed, setIsPTTPressed] = useState(false);
  const [isVibrating, setIsVibrating] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  // Auto-advance boot → active after 2s
  useEffect(() => {
    if (screenState !== "boot") return;
    const timer = setTimeout(() => setScreenState("active"), 2000);
    return () => clearTimeout(timer);
  }, [screenState]);

  const cycleScreen = useCallback(() => {
    setScreenState((prev) => {
      if (prev === "active") return "off";
      if (prev === "off") return "boot";
      return "active";
    });
  }, []);

  const handlePTTDown = useCallback((e: React.PointerEvent) => {
    (e.currentTarget as SVGElement).setPointerCapture(e.pointerId);
    setIsPTTPressed(true);
    setIsVibrating(true);
    setTimeout(() => setIsVibrating(false), 300);
  }, []);

  const handlePTTUp = useCallback(() => {
    setIsPTTPressed(false);
  }, []);

  const handleKeyDown = useCallback(
    (action: () => void) => (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        action();
      }
    },
    []
  );

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 520 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      className={`${className ?? ""} ${isVibrating ? "pnc660-vibrating" : ""}`}
    >
      <title>Hytera PNC660 Technical Illustration</title>

      {/* ── DEFS ── */}
      <defs>
        <linearGradient id="pnc660-body-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#111" />
          <stop offset="100%" stopColor="#080808" />
        </linearGradient>
        <linearGradient id="pnc660-screen-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#060606" />
          <stop offset="100%" stopColor="#020202" />
        </linearGradient>
        <filter id="pnc660-glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="pnc660-led-glow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id="pnc660-screen-clip">
          <rect x="148" y="58" width="164" height="270" rx="4" />
        </clipPath>
      </defs>

      {/* ════════════════════════════════════════════
          LEFT PROFILE — PTT focus
          ════════════════════════════════════════════ */}
      <g id="pnc660-left" transform="translate(10, 30)">
        {/* View label */}
        <text x="20" y="0" fill="#39FF14" fillOpacity={0.3} fontSize="6" fontFamily="Courier New, monospace" letterSpacing="2">LEFT</text>

        {/* Side body */}
        <rect x="16" y="10" width="28" height="370" rx="6" fill="url(#pnc660-body-grad)" stroke="#39FF14" strokeWidth="0.8" strokeOpacity={0.4} />

        {/* Inner edge line */}
        <line x1="44" y1="18" x2="44" y2="372" stroke="#39FF14" strokeWidth="0.4" strokeOpacity={0.15} />

        {/* PTT BUTTON — Interactive */}
        <g
          id="ptt-btn"
          role="button"
          tabIndex={0}
          aria-label="Push to Talk button"
          style={{ cursor: "pointer" }}
          onPointerDown={handlePTTDown}
          onPointerUp={handlePTTUp}
          onPointerLeave={handlePTTUp}
          onKeyDown={handleKeyDown(() => {
            setIsPTTPressed((p) => !p);
            setIsVibrating(true);
            setTimeout(() => setIsVibrating(false), 300);
          })}
        >
          <motion.rect
            x="6" y="100" width="14" height="70" rx="4"
            fill="#39FF14"
            animate={{
              fillOpacity: isPTTPressed ? 0.6 : 0.12,
            }}
            transition={{ duration: 0.15 }}
            stroke="#39FF14"
            strokeWidth="1"
            strokeOpacity={isPTTPressed ? 1 : 0.5}
          />
          {/* PTT texture lines */}
          <line x1="8" y1="115" x2="18" y2="115" stroke="#050505" strokeWidth="0.5" strokeOpacity={0.4} />
          <line x1="8" y1="120" x2="18" y2="120" stroke="#050505" strokeWidth="0.5" strokeOpacity={0.4} />
          <line x1="8" y1="125" x2="18" y2="125" stroke="#050505" strokeWidth="0.5" strokeOpacity={0.4} />
          <line x1="8" y1="130" x2="18" y2="130" stroke="#050505" strokeWidth="0.5" strokeOpacity={0.4} />
          <line x1="8" y1="135" x2="18" y2="135" stroke="#050505" strokeWidth="0.5" strokeOpacity={0.4} />
          <line x1="8" y1="140" x2="18" y2="140" stroke="#050505" strokeWidth="0.5" strokeOpacity={0.4} />
          <line x1="8" y1="145" x2="18" y2="145" stroke="#050505" strokeWidth="0.5" strokeOpacity={0.4} />
          <line x1="8" y1="150" x2="18" y2="150" stroke="#050505" strokeWidth="0.5" strokeOpacity={0.4} />
          <text x="13" y="163" textAnchor="middle" fill="#39FF14" fillOpacity={0.6} fontSize="5" fontFamily="Courier New, monospace" transform="rotate(-90,13,163)">PTT</text>
        </g>

        {/* SOS button */}
        <rect x="8" y="200" width="10" height="30" rx="3" fill="none" stroke="#39FF14" strokeWidth="0.8" strokeOpacity={0.35} />
        <text x="13" y="218" textAnchor="middle" fill="#39FF14" fillOpacity={0.3} fontSize="4.5" fontFamily="Courier New, monospace" transform="rotate(-90,13,218)">SOS</text>

        {/* Programmable keys */}
        <rect x="8" y="260" width="10" height="16" rx="2" fill="none" stroke="#39FF14" strokeWidth="0.6" strokeOpacity={0.25} />
        <rect x="8" y="282" width="10" height="16" rx="2" fill="none" stroke="#39FF14" strokeWidth="0.6" strokeOpacity={0.25} />
        <text x="13" y="270" textAnchor="middle" fill="#39FF14" fillOpacity={0.2} fontSize="4" fontFamily="Courier New, monospace">P1</text>
        <text x="13" y="292" textAnchor="middle" fill="#39FF14" fillOpacity={0.2} fontSize="4" fontFamily="Courier New, monospace">P2</text>
      </g>

      {/* ════════════════════════════════════════════
          FRONT VIEW — Primary, large
          ════════════════════════════════════════════ */}
      <g id="pnc660-front" transform="translate(70, 10)">
        {/* View label */}
        <text x="120" y="0" textAnchor="middle" fill="#39FF14" fillOpacity={0.3} fontSize="6" fontFamily="Courier New, monospace" letterSpacing="2">FRONT</text>

        {/* Device body */}
        <rect id="pnc660-body" x="60" y="10" width="190" height="390" rx="18" fill="url(#pnc660-body-grad)" stroke="#39FF14" strokeWidth="1" strokeOpacity={0.4} />

        {/* Inner bezel */}
        <rect x="68" y="18" width="174" height="374" rx="14" fill="none" stroke="#39FF14" strokeWidth="0.4" strokeOpacity={0.12} />

        {/* Speaker grille */}
        <line x1="120" y1="34" x2="170" y2="34" stroke="#39FF14" strokeWidth="1.2" strokeOpacity={0.3} strokeLinecap="round" />
        <line x1="125" y1="38" x2="165" y2="38" stroke="#39FF14" strokeWidth="0.8" strokeOpacity={0.15} strokeLinecap="round" />

        {/* Front camera */}
        <circle cx="185" cy="36" r="5" fill="#050505" stroke="#39FF14" strokeWidth="0.8" strokeOpacity={0.4} />
        <circle cx="185" cy="36" r="2.2" fill="#39FF14" fillOpacity={0.1} />

        {/* LED INDICATOR — Interactive */}
        <g id="led-indicator">
          <motion.circle
            cx="125" cy="36" r="3"
            fill="#39FF14"
            animate={{
              fillOpacity: isPTTPressed ? [0.6, 1, 0.6] : 0.25,
              r: isPTTPressed ? [3, 3.8, 3] : 3,
            }}
            transition={
              isPTTPressed
                ? { duration: 0.5, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.3 }
            }
            filter={isPTTPressed ? "url(#pnc660-led-glow)" : "url(#pnc660-glow)"}
          />
        </g>

        {/* ── SCREEN ── */}
        <g
          id="radio-screen"
          className={`screen-${screenState}`}
          clipPath="url(#pnc660-screen-clip)"
          role="button"
          tabIndex={0}
          aria-label={`Device screen — ${screenState}`}
          style={{ cursor: "pointer" }}
          onClick={cycleScreen}
          onKeyDown={handleKeyDown(cycleScreen)}
        >
          {/* Screen background */}
          <rect className="screen-bg" x="148" y="58" width="164" height="270" rx="4" fill={screenState === "off" ? "#020202" : "#050505"} stroke="#39FF14" strokeWidth="0.8" strokeOpacity={0.45} />

          {/* Corner accents */}
          <path d="M148 58 L148 72 M148 58 L162 58" stroke="#39FF14" strokeWidth="1.5" strokeOpacity={0.8} />
          <path d="M312 58 L312 72 M312 58 L298 58" stroke="#39FF14" strokeWidth="1.5" strokeOpacity={0.8} />
          <path d="M148 328 L148 314 M148 328 L162 328" stroke="#39FF14" strokeWidth="1.5" strokeOpacity={0.8} />
          <path d="M312 328 L312 314 M312 328 L298 328" stroke="#39FF14" strokeWidth="1.5" strokeOpacity={0.8} />

          {/* Scanline overlay */}
          <rect x="148" y="58" width="164" height="270" fill="none" style={{
            backgroundImage: "repeating-linear-gradient(to bottom, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)",
          }} />

          {/* ── SCREEN-OFF CONTENT ── */}
          {screenState === "off" && (
            <g className="power-icon">
              <circle cx="230" cy="193" r="12" fill="none" stroke="#39FF14" strokeWidth="1" strokeOpacity={0.12} />
              <line x1="230" y1="181" x2="230" y2="190" stroke="#39FF14" strokeWidth="1.2" strokeOpacity={0.12} />
            </g>
          )}

          {/* ── SCREEN-BOOT CONTENT ── */}
          {screenState === "boot" && (
            <g className="boot-overlay">
              {/* Scan sweep */}
              <rect className="boot-scanline" x="148" y="58" width="164" height="40" fill="url(#pnc660-screen-grad)" opacity={0.6}>
                <animate attributeName="y" from="58" to="288" dur="1.5s" fill="freeze" />
                <animate attributeName="opacity" from="0.6" to="0" dur="1.5s" fill="freeze" />
              </rect>
              {/* Logo */}
              <text className="boot-logo" x="230" y="188" textAnchor="middle" fill="#39FF14" fillOpacity={0} fontSize="14" fontFamily="Courier New, monospace" fontWeight="bold" letterSpacing="4">
                HYTERA
                <animate attributeName="fill-opacity" from="0" to="0.7" dur="2s" fill="freeze" />
              </text>
              <text x="230" y="206" textAnchor="middle" fill="#39FF14" fillOpacity={0} fontSize="7" fontFamily="Courier New, monospace" letterSpacing="3">
                PNC660
                <animate attributeName="fill-opacity" from="0" to="0.4" begin="0.8s" dur="1.2s" fill="freeze" />
              </text>
            </g>
          )}

          {/* ── SCREEN-ACTIVE CONTENT ── */}
          {screenState === "active" && (
            <g className="screen-content">
              {/* Status bar */}
              <rect x="148" y="58" width="164" height="20" fill="rgba(57,255,20,0.03)" />
              <circle cx="160" cy="68" r="2.5" fill="#39FF14" fillOpacity={0.8} />
              <text x="166" y="71" fill="#39FF14" fillOpacity={0.5} fontSize="5.5" fontFamily="Courier New, monospace">LTE</text>
              {/* Signal bars */}
              <rect x="186" y="68" width="2" height="3" fill="#39FF14" fillOpacity={0.4} />
              <rect x="190" y="67" width="2" height="4" fill="#39FF14" fillOpacity={0.5} />
              <rect x="194" y="66" width="2" height="5" fill="#39FF14" fillOpacity={0.6} />
              <rect x="198" y="65" width="2" height="6" fill="#39FF14" fillOpacity={0.8} />
              {/* Battery */}
              <text x="296" y="71" textAnchor="end" fill="#39FF14" fillOpacity={0.4} fontSize="5.5" fontFamily="Courier New, monospace">99%</text>
              <rect x="298" y="65" width="10" height="6" rx="1" fill="none" stroke="#39FF14" strokeWidth="0.6" strokeOpacity={0.4} />
              <rect x="299" y="66" width="7" height="4" rx="0.5" fill="#39FF14" fillOpacity={0.3} />

              {/* Divider */}
              <line x1="152" y1="82" x2="308" y2="82" stroke="#39FF14" strokeWidth="0.4" strokeOpacity={0.15} />

              {/* Channel display */}
              <text x="158" y="100" fill="#39FF14" fillOpacity={0.3} fontSize="5" fontFamily="Courier New, monospace" letterSpacing="2">CHANNEL</text>
              <text x="158" y="120" fill="#39FF14" fillOpacity={0.8} fontSize="18" fontFamily="Courier New, monospace" fontWeight="bold">CH 01</text>
              <text x="158" y="134" fill="#39FF14" fillOpacity={0.3} fontSize="5.5" fontFamily="Courier New, monospace">DISPATCH GROUP ALPHA</text>

              {/* Divider */}
              <line x1="152" y1="144" x2="308" y2="144" stroke="#39FF14" strokeWidth="0.4" strokeOpacity={0.15} />

              {/* Audio waveform */}
              <text x="158" y="158" fill="#39FF14" fillOpacity={0.25} fontSize="5" fontFamily="Courier New, monospace" letterSpacing="1">AUDIO</text>
              {[0, 8, 16, 24, 32, 40, 48, 56, 64, 72, 80, 88, 96, 104, 112, 120].map((offset, i) => {
                const h = isPTTPressed
                  ? [18, 28, 22, 35, 30, 20, 32, 26, 18, 30, 25, 34, 22, 28, 20, 26][i]
                  : [8, 12, 10, 6, 14, 8, 11, 9, 7, 13, 10, 8, 12, 6, 9, 11][i];
                return (
                  <motion.rect
                    key={offset}
                    x={160 + offset}
                    y={185 - h / 2}
                    width="5"
                    height={h}
                    rx="1"
                    fill="#39FF14"
                    animate={{ height: h, y: 185 - h / 2 }}
                    transition={{ duration: 0.2 }}
                    fillOpacity={isPTTPressed ? 0.5 : 0.15}
                  />
                );
              })}

              {/* Divider */}
              <line x1="152" y1="205" x2="308" y2="205" stroke="#39FF14" strokeWidth="0.4" strokeOpacity={0.15} />

              {/* PTT Status */}
              <text x="158" y="222" fill="#39FF14" fillOpacity={0.25} fontSize="5" fontFamily="Courier New, monospace" letterSpacing="1">PTT STATUS</text>
              <motion.rect
                x="156" y="228" width="100" height="26" rx="2"
                fill="#39FF14"
                animate={{ fillOpacity: isPTTPressed ? 0.15 : 0.04 }}
                transition={{ duration: 0.15 }}
                stroke="#39FF14" strokeWidth="0.6" strokeOpacity={isPTTPressed ? 0.6 : 0.2}
              />
              <motion.text
                x="206" y="245"
                textAnchor="middle"
                fill="#39FF14"
                fontSize="10"
                fontFamily="Courier New, monospace"
                fontWeight="bold"
                letterSpacing="3"
                animate={{ fillOpacity: isPTTPressed ? 1 : 0.4 }}
                transition={{ duration: 0.15 }}
              >
                {isPTTPressed ? "TX" : "IDLE"}
              </motion.text>

              {/* GPS & Encryption indicators */}
              <text x="158" y="275" fill="#39FF14" fillOpacity={0.2} fontSize="5" fontFamily="Courier New, monospace" letterSpacing="1">
                GPS: 14.6349° N, 90.5069° W
              </text>
              <text x="158" y="286" fill="#39FF14" fillOpacity={0.2} fontSize="5" fontFamily="Courier New, monospace" letterSpacing="1">
                ENC: AES-256 ● ACTIVE
              </text>

              {/* Crosshair mini-map */}
              <circle cx="290" cy="270" r="18" fill="none" stroke="#39FF14" strokeWidth="0.4" strokeOpacity={0.15} />
              <circle cx="290" cy="270" r="8" fill="none" stroke="#39FF14" strokeWidth="0.4" strokeOpacity={0.25} />
              <circle cx="290" cy="270" r="2" fill="#39FF14" fillOpacity={0.4} />
              <line x1="272" y1="270" x2="308" y2="270" stroke="#39FF14" strokeWidth="0.3" strokeOpacity={0.15} />
              <line x1="290" y1="252" x2="290" y2="288" stroke="#39FF14" strokeWidth="0.3" strokeOpacity={0.15} />
            </g>
          )}
        </g>

        {/* Home bar */}
        <rect x="120" y="342" width="70" height="4" rx="2" fill="#39FF14" fillOpacity={0.15} />

        {/* Bottom speaker */}
        <line x1="110" y1="375" x2="200" y2="375" stroke="#39FF14" strokeWidth="0.8" strokeOpacity={0.2} strokeLinecap="round" />
        <line x1="115" y1="380" x2="195" y2="380" stroke="#39FF14" strokeWidth="0.6" strokeOpacity={0.12} strokeLinecap="round" />

        {/* Model label */}
        <text x="155" y="362" textAnchor="middle" fill="#39FF14" fillOpacity={0.7} fontSize="11" fontFamily="Courier New, monospace" fontWeight="bold" letterSpacing="3" filter="url(#pnc660-glow)">PNC660</text>

        {/* IP/MIL badges */}
        <rect x="90" y="390" width="40" height="14" rx="2" fill="none" stroke="#39FF14" strokeWidth="0.5" strokeOpacity={0.3} />
        <text x="110" y="400" textAnchor="middle" fill="#39FF14" fillOpacity={0.3} fontSize="6" fontFamily="Courier New, monospace" letterSpacing="1">IP68</text>
        <rect x="136" y="390" width="56" height="14" rx="2" fill="none" stroke="#39FF14" strokeWidth="0.5" strokeOpacity={0.3} />
        <text x="164" y="400" textAnchor="middle" fill="#39FF14" fillOpacity={0.3} fontSize="6" fontFamily="Courier New, monospace" letterSpacing="1">MIL-810H</text>
        <rect x="198" y="390" width="40" height="14" rx="2" fill="none" stroke="#39FF14" strokeWidth="0.5" strokeOpacity={0.3} />
        <text x="218" y="400" textAnchor="middle" fill="#39FF14" fillOpacity={0.3} fontSize="6" fontFamily="Courier New, monospace" letterSpacing="1">6000mA</text>
      </g>

      {/* ════════════════════════════════════════════
          RIGHT PROFILE — Volume / SIM
          ════════════════════════════════════════════ */}
      <g id="pnc660-right" transform="translate(370, 30)">
        {/* View label */}
        <text x="20" y="0" fill="#39FF14" fillOpacity={0.3} fontSize="6" fontFamily="Courier New, monospace" letterSpacing="2">RIGHT</text>

        {/* Side body */}
        <rect x="6" y="10" width="28" height="370" rx="6" fill="url(#pnc660-body-grad)" stroke="#39FF14" strokeWidth="0.8" strokeOpacity={0.4} />

        {/* Inner edge line */}
        <line x1="6" y1="18" x2="6" y2="372" stroke="#39FF14" strokeWidth="0.4" strokeOpacity={0.15} />

        {/* Volume up */}
        <rect x="30" y="110" width="10" height="30" rx="3" fill="none" stroke="#39FF14" strokeWidth="0.8" strokeOpacity={0.4} />
        <text x="35" y="128" textAnchor="middle" fill="#39FF14" fillOpacity={0.25} fontSize="5" fontFamily="Courier New, monospace">+</text>

        {/* Volume down */}
        <rect x="30" y="148" width="10" height="24" rx="3" fill="none" stroke="#39FF14" strokeWidth="0.8" strokeOpacity={0.35} />
        <text x="35" y="163" textAnchor="middle" fill="#39FF14" fillOpacity={0.25} fontSize="5" fontFamily="Courier New, monospace">−</text>

        {/* SIM / MicroSD tray */}
        <rect x="30" y="210" width="10" height="50" rx="2" fill="none" stroke="#39FF14" strokeWidth="0.6" strokeOpacity={0.2} strokeDasharray="3 2" />
        <text x="35" y="233" textAnchor="middle" fill="#39FF14" fillOpacity={0.15} fontSize="4" fontFamily="Courier New, monospace" transform="rotate(-90,35,233)">SIM / SD</text>

        {/* Power button */}
        <rect x="30" y="290" width="10" height="18" rx="3" fill="none" stroke="#39FF14" strokeWidth="0.8" strokeOpacity={0.3} />
        <circle cx="35" cy="299" r="2.5" fill="none" stroke="#39FF14" strokeWidth="0.6" strokeOpacity={0.3} />
        <line x1="35" y1="296" x2="35" y2="298" stroke="#39FF14" strokeWidth="0.6" strokeOpacity={0.3} />
      </g>

      {/* ════════════════════════════════════════════
          REAR VIEW — Camera & Speaker
          ════════════════════════════════════════════ */}
      <g id="pnc660-rear" transform="translate(420, 20)">
        {/* View label */}
        <text x="45" y="0" textAnchor="middle" fill="#39FF14" fillOpacity={0.3} fontSize="6" fontFamily="Courier New, monospace" letterSpacing="2">REAR</text>

        {/* Back panel */}
        <rect x="0" y="10" width="90" height="190" rx="10" fill="url(#pnc660-body-grad)" stroke="#39FF14" strokeWidth="0.8" strokeOpacity={0.35} />

        {/* Camera module */}
        <rect x="12" y="22" width="30" height="46" rx="6" fill="#030303" stroke="#39FF14" strokeWidth="0.6" strokeOpacity={0.35} />
        <circle cx="27" cy="36" r="8" fill="#020202" stroke="#39FF14" strokeWidth="0.6" strokeOpacity={0.4} />
        <circle cx="27" cy="36" r="4" fill="#050505" stroke="#39FF14" strokeWidth="0.4" strokeOpacity={0.25} />
        <circle cx="27" cy="36" r="1.5" fill="#39FF14" fillOpacity={0.08} />
        {/* Flash */}
        <circle cx="27" cy="58" r="3" fill="#39FF14" fillOpacity={0.06} stroke="#39FF14" strokeWidth="0.4" strokeOpacity={0.25} />
        <text x="27" y="60" textAnchor="middle" fill="#39FF14" fillOpacity={0.15} fontSize="3">●</text>

        {/* 13MP label */}
        <text x="55" y="40" fill="#39FF14" fillOpacity={0.15} fontSize="5" fontFamily="Courier New, monospace" letterSpacing="1">13MP</text>
        <text x="55" y="50" fill="#39FF14" fillOpacity={0.1} fontSize="4" fontFamily="Courier New, monospace">AF · LED</text>

        {/* Rear speaker grille */}
        <rect x="20" y="100" width="50" height="40" rx="4" fill="none" stroke="#39FF14" strokeWidth="0.5" strokeOpacity={0.2} />
        {/* Speaker dots */}
        {[0, 1, 2, 3, 4].map((row) =>
          [0, 1, 2, 3, 4, 5, 6, 7].map((col) => (
            <circle
              key={`${row}-${col}`}
              cx={26 + col * 6}
              cy={108 + row * 6.5}
              r="1.2"
              fill="#39FF14"
              fillOpacity={0.08}
            />
          ))
        )}
        <text x="45" y="95" textAnchor="middle" fill="#39FF14" fillOpacity={0.15} fontSize="4" fontFamily="Courier New, monospace" letterSpacing="1">SPEAKER</text>

        {/* Fingerprint / NFC zone */}
        <circle cx="45" cy="160" r="10" fill="none" stroke="#39FF14" strokeWidth="0.4" strokeOpacity={0.12} strokeDasharray="2 2" />
        <text x="45" y="163" textAnchor="middle" fill="#39FF14" fillOpacity={0.1} fontSize="4" fontFamily="Courier New, monospace">NFC</text>

        {/* Battery latch */}
        <rect x="10" y="180" width="70" height="14" rx="3" fill="none" stroke="#39FF14" strokeWidth="0.5" strokeOpacity={0.2} />
        <text x="45" y="190" textAnchor="middle" fill="#39FF14" fillOpacity={0.12} fontSize="4.5" fontFamily="Courier New, monospace" letterSpacing="1">BATTERY LATCH</text>

        {/* HYTERA branding */}
        <text x="45" y="78" textAnchor="middle" fill="#39FF14" fillOpacity={0.15} fontSize="8" fontFamily="Courier New, monospace" fontWeight="bold" letterSpacing="3">HYTERA</text>
      </g>

      {/* ════════════════════════════════════════════
          ISOMETRIC 3/4 VIEW
          ════════════════════════════════════════════ */}
      <g id="pnc660-iso" transform="translate(420, 260)">
        {/* View label */}
        <text x="45" y="0" textAnchor="middle" fill="#39FF14" fillOpacity={0.3} fontSize="6" fontFamily="Courier New, monospace" letterSpacing="2">3/4 VIEW</text>

        {/* Front face */}
        <polygon
          points="10,30 80,15 80,185 10,200"
          fill="#0a0a0a"
          stroke="#39FF14"
          strokeWidth="0.8"
          strokeOpacity={0.35}
        />
        {/* Screen on front face */}
        <polygon
          points="16,48 74,35 74,145 16,158"
          fill="#030303"
          stroke="#39FF14"
          strokeWidth="0.6"
          strokeOpacity={0.35}
        />
        {/* Screen glow when active */}
        {screenState === "active" && (
          <polygon
            points="16,48 74,35 74,145 16,158"
            fill="#39FF14"
            fillOpacity={0.03}
          />
        )}

        {/* Side face (darker) */}
        <polygon
          points="80,15 100,25 100,195 80,185"
          fill="#060606"
          stroke="#39FF14"
          strokeWidth="0.6"
          strokeOpacity={0.25}
        />

        {/* PTT button on side */}
        <polygon
          points="82,55 98,62 98,92 82,85"
          fill="#39FF14"
          fillOpacity={isPTTPressed ? 0.3 : 0.06}
          stroke="#39FF14"
          strokeWidth="0.5"
          strokeOpacity={0.4}
        />

        {/* Top face */}
        <polygon
          points="10,30 80,15 100,25 30,40"
          fill="#0e0e0e"
          stroke="#39FF14"
          strokeWidth="0.6"
          strokeOpacity={0.2}
        />

        {/* Reinforced corners */}
        <line x1="10" y1="30" x2="10" y2="42" stroke="#39FF14" strokeWidth="1.2" strokeOpacity={0.5} />
        <line x1="10" y1="200" x2="10" y2="188" stroke="#39FF14" strokeWidth="1.2" strokeOpacity={0.5} />
        <line x1="80" y1="185" x2="80" y2="173" stroke="#39FF14" strokeWidth="1.2" strokeOpacity={0.5} />

        {/* Thickness label */}
        <line x1="105" y1="25" x2="105" y2="195" stroke="#39FF14" strokeWidth="0.3" strokeOpacity={0.2} />
        <text x="108" y="115" fill="#39FF14" fillOpacity={0.15} fontSize="4" fontFamily="Courier New, monospace" transform="rotate(-90,108,115)">14.2mm</text>
      </g>
    </svg>
  );
}
