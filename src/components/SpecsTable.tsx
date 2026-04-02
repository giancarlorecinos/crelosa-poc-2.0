"use client";

import { motion, useInView } from "framer-motion";
import { Check, Minus } from "lucide-react";
import { useRef } from "react";
import { specRows } from "@/lib/devices";

const ROW_VARIANTS = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, delay: i * 0.04 },
  }),
};

function CellValue({ value }: { value: string | boolean }) {
  if (typeof value === "boolean") {
    return value ? (
      <Check size={16} style={{ color: "#39FF14", margin: "0 auto" }} aria-label="Yes" />
    ) : (
      <Minus size={16} style={{ color: "#333", margin: "0 auto" }} aria-label="No" />
    );
  }
  return <span>{value}</span>;
}

export default function SpecsTable() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="especificaciones" className="py-24 px-6">
      <div className="max-w-5xl mx-auto" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <div className="section-label justify-center mb-4">
            MATRIZ DE COMPARACIÓN TÉCNICA
          </div>
          <h2
            className="text-3xl lg:text-4xl font-black tracking-tight"
            style={{ color: "#e5e5e5", fontFamily: "Courier New, monospace" }}
          >
            Especificaciones
          </h2>
          <p className="text-sm mt-3" style={{ color: "#555" }}>
            Comparativa detallada entre modelos de la serie Hytera PoC
          </p>
        </motion.div>

        {/* Table */}
        <div
          className="overflow-x-auto"
          style={{ border: "1px solid rgba(57,255,20,0.15)" }}
        >
          <table className="w-full text-xs" style={{ fontFamily: "Courier New, monospace" }}>
            <thead>
              <tr style={{ background: "rgba(57,255,20,0.06)" }}>
                <th
                  className="text-left px-6 py-4 font-bold tracking-[0.15em] uppercase text-xs"
                  style={{
                    color: "rgba(57,255,20,0.5)",
                    borderBottom: "1px solid rgba(57,255,20,0.2)",
                    width: "35%",
                  }}
                >
                  PARÁMETRO
                </th>
                <th
                  className="px-6 py-4 font-black tracking-[0.15em] uppercase text-sm text-center"
                  style={{
                    color: "#39FF14",
                    borderBottom: "1px solid rgba(57,255,20,0.2)",
                    borderLeft: "1px solid rgba(57,255,20,0.1)",
                  }}
                >
                  PNC660
                  <div
                    className="text-xs font-normal mt-0.5"
                    style={{ color: "rgba(57,255,20,0.4)" }}
                  >
                    FLAGSHIP
                  </div>
                </th>
                <th
                  className="px-6 py-4 font-black tracking-[0.15em] uppercase text-sm text-center"
                  style={{
                    color: "#39FF14",
                    borderBottom: "1px solid rgba(57,255,20,0.2)",
                    borderLeft: "1px solid rgba(57,255,20,0.1)",
                  }}
                >
                  PNC560
                  <div
                    className="text-xs font-normal mt-0.5"
                    style={{ color: "rgba(57,255,20,0.4)" }}
                  >
                    VERSATILE
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {specRows.map((row, i) => (
                <motion.tr
                  key={row.label}
                  custom={i}
                  variants={ROW_VARIANTS}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  style={{
                    background: i % 2 === 0 ? "#070707" : "#0a0a0a",
                    borderBottom: "1px solid rgba(57,255,20,0.06)",
                  }}
                >
                  <td
                    className="px-6 py-3.5 font-medium tracking-wider uppercase"
                    style={{ color: "#666" }}
                  >
                    {row.label}
                  </td>
                  <td
                    className="px-6 py-3.5 text-center"
                    style={{
                      color: "#e5e5e5",
                      borderLeft: "1px solid rgba(57,255,20,0.06)",
                    }}
                  >
                    <CellValue value={row.pnc660} />
                  </td>
                  <td
                    className="px-6 py-3.5 text-center"
                    style={{
                      color: "#e5e5e5",
                      borderLeft: "1px solid rgba(57,255,20,0.06)",
                    }}
                  >
                    <CellValue value={row.pnc560} />
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table footer note */}
        <p className="text-xs mt-4 text-right" style={{ color: "#333" }}>
          * Especificaciones sujetas a cambios sin previo aviso · Rev. 2025-Q1
        </p>
      </div>
    </section>
  );
}
