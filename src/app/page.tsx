import DeviceCard from "@/components/DeviceCard";
import FooterSection from "@/components/FooterSection";
import HeroSection from "@/components/HeroSection";
import Navigation from "@/components/Navigation";
import SpecsTable from "@/components/SpecsTable";
import StatusTicker from "@/components/StatusTicker";
import { devices } from "@/lib/devices";

export default function Home() {
  return (
    <main style={{ background: "#050505", minHeight: "100vh" }}>
      <Navigation />

      {/* Hero — full viewport */}
      <HeroSection />

      {/* Live status ticker */}
      <StatusTicker />

      {/* Devices section */}
      <section id="dispositivos" className="py-20 px-6">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Section header */}
          <div className="text-center mb-14">
            <div className="section-label justify-center mb-4">
              HARDWARE CERTIFICADO
            </div>
            <h2
              className="text-3xl lg:text-4xl font-black tracking-tight"
              style={{
                color: "#e5e5e5",
                fontFamily: "Courier New, monospace",
              }}
            >
              Dispositivos de Campo
            </h2>
            <p className="text-sm mt-3" style={{ color: "#555" }}>
              Terminales Hytera Push-over-Cellular certificados para entornos
              críticos
            </p>
          </div>

          <DeviceCard device={devices.pnc660} reversed={false} />
          <DeviceCard device={devices.pnc560} reversed={true} />
        </div>
      </section>

      {/* Comparison table */}
      <SpecsTable />

      {/* Footer */}
      <FooterSection />
    </main>
  );
}
