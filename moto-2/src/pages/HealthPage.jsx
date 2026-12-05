import React, { useState } from "react";
import { Activity, ShieldCheck, Thermometer, Zap, Disc, RefreshCw, CheckCircle2, AlertTriangle, Cpu, Gauge } from "lucide-react";
import HealthCard from "../components/HealthCard";
import "../styles/health.css";

export default function HealthPage() {
  const [isScanning, setIsScanning] = useState(false);
  const [lastScanned, setLastScanned] = useState("JUST NOW");

  const handleRunScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setLastScanned("JUST NOW");
    }, 1200);
  };

  const systemsData = [
    {
      title: "POWERTRAIN",
      percentage: 96,
      status: "OPTIMAL",
      icon: Activity,
      metrics: [
        { label: "Cylinder Compression", value: "175 PSI (Nominal)" },
        { label: "Oil Pressure @ 2500 RPM", value: "44 PSI" },
        { label: "Combustion Timing Drift", value: "< 0.4°" }
      ],
      description: "Combustion chambers, timing chains, and valve clearances operating at factory tolerances."
    },
    {
      title: "BRAKING",
      percentage: 91,
      status: "GOOD",
      icon: ShieldCheck,
      metrics: [
        { label: "Front Pad Lining Life", value: "82% Remaining" },
        { label: "Rotor Runout Tolerance", value: "0.012 mm" },
        { label: "Hydraulic Split Ratio", value: "62/38 Front/Rear" }
      ],
      description: "Hydraulic 4-piston calipers balanced. DOT 5.1 brake fluid boiling threshold above 230°C."
    },
    {
      title: "COOLING",
      percentage: 88,
      status: "ATTENTION",
      icon: Thermometer,
      metrics: [
        { label: "Operating Coolant Temp", value: "88°C (Nominal)" },
        { label: "Thermal Exchanger Delta", value: "-18°C" },
        { label: "Auxiliary Radiator Fin Flow", value: "92% Core Integrity" }
      ],
      description: "Cooling jackets stable. Auxiliary heat exchanger minor exterior debris detected on lower fin quadrant."
    },
    {
      title: "ELECTRICAL",
      percentage: 94,
      status: "OPTIMAL",
      icon: Zap,
      metrics: [
        { label: "Regulated Rail Voltage", value: "14.2V Stable" },
        { label: "CAN-FD Bus Error Rate", value: "0.00% Frame Drop" },
        { label: "Starter Battery Health", value: "98% SOH" }
      ],
      description: "Primary 12V DC bus ripple suppressed. ECU gateway nodes responding within 2.1 ms latency."
    },
    {
      title: "SUSPENSION",
      percentage: 90,
      status: "GOOD",
      icon: Disc,
      metrics: [
        { label: "Front Double Wishbone Play", value: "< 0.05 mm" },
        { label: "Damper Rebound Decay", value: "1.2s Settle" },
        { label: "Geometric Wheel Alignment", value: "Within Spec ±0.05°" }
      ],
      description: "Coilover dampers and polyurethane control arm bushings exhibiting uniform load dissipation."
    }
  ];

  return (
    <div className="health-page-container">
      {/* Top Banner & Overall Score */}
      <div className="health-hero-section glass-panel">
        <div className="health-hero-content">
          <div className="health-hero-left">
            <span className="technical-badge success">SYSTEM AUDIT COMPLETE</span>
            <h1 className="health-hero-title">VEHICLE HEALTH</h1>
            <p className="health-hero-subtitle">
              REAL-TIME INTEGRITY SCAN // DIGITAL TWIN TELEMETRY MAPPING
            </p>
            <div className="health-meta-tags">
              <span>VIN: AD-71CUDA-HEMI99</span>
              <span className="sep">•</span>
              <span>LAST AUDIT: {lastScanned}</span>
              <span className="sep">•</span>
              <span>PROTOCOL: ISO 14229 / UDS</span>
            </div>
          </div>

          {/* Large Overall Engineering Dial 92% */}
          <div className="health-hero-score-ring">
            <div className="ring-dial-container">
              <svg className="ring-dial-svg" viewBox="0 0 160 160">
                <circle
                  className="dial-track"
                  cx="80"
                  cy="80"
                  r="68"
                />
                <circle
                  className="dial-progress"
                  cx="80"
                  cy="80"
                  r="68"
                  style={{ strokeDashoffset: 427 - (427 * 0.92) }}
                />
              </svg>
              <div className="ring-score-inner">
                <span className="ring-number code-font">92%</span>
                <span className="ring-label">OVERALL HEALTH</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scan Actions */}
        <div className="health-hero-actions">
          <button
            onClick={handleRunScan}
            disabled={isScanning}
            className="scan-trigger-btn accent-btn"
          >
            <RefreshCw size={14} className={isScanning ? "spin" : ""} />
            <span>{isScanning ? "POLLING 48 SENSOR BUSES..." : "RUN FULL DIAGNOSTIC AUDIT"}</span>
          </button>
        </div>
      </div>

      {/* Subsystem Health Cards Grid */}
      <div className="health-grid-section">
        <div className="health-section-heading">
          <h3>PRIMARY SUBSYSTEM INTEGRITY</h3>
          <span className="code-font">5 CRITICAL SYSTEMS MONITORED</span>
        </div>

        <div className="health-cards-grid">
          {systemsData.map((sys) => (
            <HealthCard
              key={sys.title}
              title={sys.title}
              percentage={sys.percentage}
              status={sys.status}
              metrics={sys.metrics}
              description={sys.description}
              icon={sys.icon}
            />
          ))}
        </div>
      </div>

      {/* Auxiliary Engineering Diagnostics: Tire Telemetry & Fluid Status */}
      <div className="aux-health-grid">
        {/* Tire Pressure & Thermal Status */}
        <div className="aux-health-card glass-panel">
          <div className="aux-card-header">
            <h4>TPMS & WHEEL TEMPERATURE TELEMETRY</h4>
            <span className="technical-badge">ALL CORNERS BALANCED</span>
          </div>
          <div className="tpms-chassis-layout">
            <div className="tpms-wheel front-left">
              <span className="wheel-pos">FRONT LEFT</span>
              <span className="wheel-val code-font">32.4 PSI</span>
              <span className="wheel-temp code-font">41°C // 6.8mm</span>
            </div>
            <div className="tpms-wheel front-right">
              <span className="wheel-pos">FRONT RIGHT</span>
              <span className="wheel-val code-font">32.2 PSI</span>
              <span className="wheel-temp code-font">40°C // 6.9mm</span>
            </div>
            <div className="tpms-axle-graphic">
              <div className="axle-line" />
            </div>
            <div className="tpms-wheel rear-left">
              <span className="wheel-pos">REAR LEFT</span>
              <span className="wheel-val code-font">35.1 PSI</span>
              <span className="wheel-temp code-font">44°C // 6.2mm</span>
            </div>
            <div className="tpms-wheel rear-right">
              <span className="wheel-pos">REAR RIGHT</span>
              <span className="wheel-val code-font">35.0 PSI</span>
              <span className="wheel-temp code-font">45°C // 6.1mm</span>
            </div>
          </div>
        </div>

        {/* Fluid Degradation Index */}
        <div className="aux-health-card glass-panel">
          <div className="aux-card-header">
            <h4>FLUID DEGRADATION & FILTER STATUS</h4>
            <span className="technical-badge">SPECTROMETRIC ANALYSIS</span>
          </div>
          <div className="fluids-list">
            <div className="fluid-row">
              <div className="fluid-info">
                <span className="fluid-name">Synthetic Engine Oil (10W-40)</span>
                <span className="fluid-pct code-font">89% Life</span>
              </div>
              <div className="fluid-bar-track">
                <div className="fluid-bar-fill optimal" style={{ width: "89%" }} />
              </div>
            </div>

            <div className="fluid-row">
              <div className="fluid-info">
                <span className="fluid-name">High-Temp Brake Fluid (DOT 5.1)</span>
                <span className="fluid-pct code-font">92% Life</span>
              </div>
              <div className="fluid-bar-track">
                <div className="fluid-bar-fill optimal" style={{ width: "92%" }} />
              </div>
            </div>

            <div className="fluid-row">
              <div className="fluid-info">
                <span className="fluid-name">Ethylene Glycol Radiator Coolant</span>
                <span className="fluid-pct code-font">88% Life</span>
              </div>
              <div className="fluid-bar-track">
                <div className="fluid-bar-fill good" style={{ width: "88%" }} />
              </div>
            </div>

            <div className="fluid-row">
              <div className="fluid-info">
                <span className="fluid-name">Differential & Gear Lube (75W-90)</span>
                <span className="fluid-pct code-font">94% Life</span>
              </div>
              <div className="fluid-bar-track">
                <div className="fluid-bar-fill optimal" style={{ width: "94%" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
