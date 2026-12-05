import React from "react";
import { Activity, ShieldCheck, Thermometer, Gauge, Zap, Crosshair, RefreshCw } from "lucide-react";
import { partsMetadata } from "../data/vehicleParts";

export default function InspectionPanel({
  selectedPartKey = "engine",
  onFocusComponent,
  onResetView
}) {
  const part = partsMetadata[selectedPartKey] || partsMetadata.engine;

  return (
    <div className="inspection-panel-card glass-panel">
      {/* Top Header */}
      <div className="inspection-header">
        <div className="inspection-live-tag">
          <span className="live-dot" />
          <span className="live-text">LIVE TELEMETRY STREAM</span>
        </div>
        <div className="inspection-sys-tag technical-badge">
          {part.system}
        </div>
      </div>

      {/* Component Title & Status */}
      <div className="inspection-title-block">
        <div className="inspection-label">SELECTED COMPONENT</div>
        <h3 className="inspection-comp-title">{part.name}</h3>
        
        <div className="inspection-status-row">
          <div className="status-badge-wrap">
            <span className="status-title">STATUS:</span>
            <span className={`status-val ${part.status === "OPTIMAL" ? "optimal" : "normal"}`}>
              {part.status}
            </span>
          </div>

          <div className="health-badge-wrap">
            <span className="health-title">HEALTH:</span>
            <span className="health-val code-font">{part.health}%</span>
          </div>
        </div>
      </div>

      {/* Health Meter Bar */}
      <div className="inspection-health-meter">
        <div className="meter-label-row">
          <span>STRUCTURAL INTEGRITY</span>
          <span className="code-font">{part.health}/100</span>
        </div>
        <div className="meter-track">
          <div
            className="meter-fill"
            style={{ width: `${part.health}%` }}
          />
        </div>
      </div>

      {/* Live Telemetry Sensor Data Grid */}
      <div className="inspection-telemetry-block">
        <div className="inspection-label">REAL-TIME SENSOR TELEMETRY</div>
        <div className="telemetry-specs-grid">
          {part.specs &&
            Object.entries(part.specs).map(([key, value]) => {
              const formattedKey = key
                .replace(/([A-Z])/g, " $1")
                .toUpperCase();
              return (
                <div key={key} className="telemetry-spec-card">
                  <span className="spec-name">{formattedKey}</span>
                  <span className="spec-value code-font">{value}</span>
                </div>
              );
            })}
        </div>
      </div>

      {/* Engineering Description */}
      <div className="inspection-desc-block">
        <div className="inspection-label">ENGINEERING SPECIFICATION</div>
        <p className="inspection-desc-text">{part.description}</p>
      </div>

      {/* Quick Action Controls */}
      <div className="inspection-actions-row">
        <button
          className="focus-part-btn secondary-btn"
          onClick={() => onFocusComponent && onFocusComponent(selectedPartKey)}
          title="Focus 3D camera onto this component"
        >
          <Crosshair size={14} />
          <span>FOCUS PART</span>
        </button>

        <button
          className="reset-part-btn secondary-btn"
          onClick={() => onResetView && onResetView()}
          title="Reset camera viewpoint"
        >
          <RefreshCw size={14} />
          <span>RESET ORBIT</span>
        </button>
      </div>
    </div>
  );
}
