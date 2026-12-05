import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Maximize2, RotateCcw, Cpu, Eye, Layers, ChevronRight, Compass } from "lucide-react";
import VehicleViewer from "../components/VehicleViewer";
import { partsMetadata, vehicleParts } from "../data/vehicleParts";
import "../styles/vehicle.css";

export default function VehiclePage() {
  const [isExploded, setIsExploded] = useState(false);
  const [selectedPartKey, setSelectedPartKey] = useState(null);
  const [focusTarget, setFocusTarget] = useState(null);
  const [cameraPosition, setCameraPosition] = useState(null);

  // Handle selecting a component from the car or HUD
  const handleSelectPart = (partKey) => {
    setSelectedPartKey(partKey);
    const meta = partsMetadata[partKey];
    if (meta && meta.cameraTarget && meta.cameraPosition) {
      setFocusTarget(meta.cameraTarget);
      setCameraPosition(meta.cameraPosition);
    }
  };

  // Reset camera view
  const handleResetCamera = () => {
    setFocusTarget([0, 0.45, 0]);
    setCameraPosition([3.8, 1.8, 3.8]);
    setSelectedPartKey(null);
  };

  const selectedPart = selectedPartKey ? partsMetadata[selectedPartKey] : null;

  return (
    <div className="vehicle-page-container">
      {/* 3D Interactive Canvas */}
      <VehicleViewer
        isExploded={isExploded}
        viewMode="normal"
        highlightedNodeName={selectedPart ? selectedPart.nodeName : null}
        focusTarget={focusTarget}
        cameraPosition={cameraPosition}
        onSelectPart={handleSelectPart}
        accentColor="#dc2626"
        className="vehicle-main-canvas"
      />

      {/* Top Left Specifications HUD */}
      <div className="vehicle-specs-hud glass-panel">
        <div className="hud-header">
          <span className="brand-dot" />
          <span className="hud-title">VEHICLE IDENTIFICATION</span>
        </div>
        <div className="hud-spec-name">1971 HEMI CUDA DIGITAL TWIN</div>
        <div className="hud-spec-grid">
          <div className="hud-spec-item">
            <span className="spec-label">POWERTRAIN</span>
            <span className="spec-val code-font">426ci 7.0L V8</span>
          </div>
          <div className="hud-spec-item">
            <span className="spec-label">OUTPUT</span>
            <span className="spec-val code-font">425 HP @ 5000 RPM</span>
          </div>
          <div className="hud-spec-item">
            <span className="spec-label">TORQUE</span>
            <span className="spec-val code-font">490 LB-FT</span>
          </div>
          <div className="hud-spec-item">
            <span className="spec-label">CHASSIS</span>
            <span className="spec-val code-font">UNITIZED E-BODY</span>
          </div>
        </div>
      </div>

      {/* Primary Floating Controls: NORMAL / EXPLODE */}
      <div className="vehicle-controls-bar glass-panel">
        <div className="state-toggle-group">
          <button
            className={`state-toggle-btn ${!isExploded ? "active" : ""}`}
            onClick={() => setIsExploded(false)}
          >
            <span className="state-bullet" />
            <span>NORMAL</span>
          </button>

          <button
            className={`state-toggle-btn ${isExploded ? "active" : ""}`}
            onClick={() => setIsExploded(true)}
          >
            <span className="state-bullet danger" />
            <span>EXPLODE</span>
          </button>
        </div>

        <div className="control-divider" />

        <button
          className="reset-cam-btn secondary-btn"
          onClick={handleResetCamera}
          title="Reset camera distance and angle"
        >
          <RotateCcw size={14} />
          <span>RESET CAMERA</span>
        </button>

        <Link to="/diagnose" className="quick-diag-link accent-btn">
          <Cpu size={14} />
          <span>RUN DIAGNOSTIC</span>
        </Link>
      </div>

      {/* Selected Part Detail Overlay */}
      {selectedPart && (
        <div className="vehicle-part-inspect-overlay glass-panel">
          <div className="inspect-overlay-top">
            <span className="technical-badge danger">{selectedPart.system}</span>
            <button
              className="overlay-close-btn"
              onClick={() => setSelectedPartKey(null)}
            >
              ✕
            </button>
          </div>
          <h4 className="inspect-part-title">{selectedPart.name}</h4>
          <p className="inspect-part-desc">{selectedPart.description}</p>
          <div className="inspect-quick-telemetry">
            {selectedPart.specs &&
              Object.entries(selectedPart.specs).slice(0, 3).map(([k, v]) => (
                <div key={k} className="quick-spec-item">
                  <span className="quick-spec-label">
                    {k.replace(/([A-Z])/g, " $1").toUpperCase()}
                  </span>
                  <span className="quick-spec-val code-font">{v}</span>
                </div>
              ))}
          </div>
          <Link
            to="/digital-twin"
            className="deep-telemetry-btn secondary-btn"
          >
            <span>FULL DIGITAL TWIN INSPECTION</span>
            <ChevronRight size={13} />
          </Link>
        </div>
      )}

      {/* Orbit Controls Guidance */}
      <div className="vehicle-orbit-hint code-font">
        <span>LEFT CLICK + DRAG: 360° ORBIT // SCROLL: ZOOM // CLICK PART TO ISOLATE</span>
      </div>
    </div>
  );
}
