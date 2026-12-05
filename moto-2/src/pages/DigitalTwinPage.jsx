import React, { useState } from "react";
import { Activity, ShieldAlert, Thermometer, Zap, Wind, Disc, Layers, Ghost, Eye } from "lucide-react";
import VehicleViewer from "../components/VehicleViewer";
import InspectionPanel from "../components/InspectionPanel";
import { digitalTwinSystems, partsMetadata, vehicleParts } from "../data/vehicleParts";
import "../styles/digitalTwin.css";

export default function DigitalTwinPage() {
  const [activeSystemId, setActiveSystemId] = useState("POWERTRAIN");
  const [selectedPartKey, setSelectedPartKey] = useState("engine");
  const [viewMode, setViewMode] = useState("normal"); // "normal" | "xray" | "exploded"
  const [focusTarget, setFocusTarget] = useState(null);
  const [cameraPosition, setCameraPosition] = useState(null);

  // Icon mapping for subsystem list
  const iconMap = {
    POWERTRAIN: Activity,
    BRAKING: ShieldAlert,
    COOLING: Thermometer,
    ELECTRICAL: Zap,
    EXHAUST: Wind,
    SUSPENSION: Disc
  };

  // Handle clicking a system on the left panel
  const handleSelectSystem = (sys) => {
    setActiveSystemId(sys.id);
    const primaryPartKey = sys.partIds[0] || "engine";
    setSelectedPartKey(primaryPartKey);

    const meta = partsMetadata[primaryPartKey];
    if (meta && meta.cameraTarget && meta.cameraPosition) {
      setFocusTarget(meta.cameraTarget);
      setCameraPosition(meta.cameraPosition);
    }
  };

  // Handle clicking a 3D component in canvas
  const handleSelect3DPart = (partKey) => {
    setSelectedPartKey(partKey);
    const meta = partsMetadata[partKey];
    if (meta) {
      setActiveSystemId(meta.system);
      if (meta.cameraTarget && meta.cameraPosition) {
        setFocusTarget(meta.cameraTarget);
        setCameraPosition(meta.cameraPosition);
      }
    }
  };

  // Focus directly on a part
  const handleFocusComponent = (partKey) => {
    const meta = partsMetadata[partKey];
    if (meta && meta.cameraTarget && meta.cameraPosition) {
      setFocusTarget(meta.cameraTarget);
      setCameraPosition(meta.cameraPosition);
    }
  };

  // Reset orbit view
  const handleResetView = () => {
    setFocusTarget([0, 0.45, 0]);
    setCameraPosition([3.8, 1.8, 3.8]);
  };

  const currentPartMeta = partsMetadata[selectedPartKey] || partsMetadata.engine;

  return (
    <div className="digital-twin-container">
      {/* 3D Vehicle Interactive Centerpiece */}
      <VehicleViewer
        isExploded={viewMode === "exploded"}
        viewMode={viewMode}
        highlightedNodeName={currentPartMeta ? currentPartMeta.nodeName : null}
        focusTarget={focusTarget}
        cameraPosition={cameraPosition}
        onSelectPart={handleSelect3DPart}
        accentColor="#dc2626"
        className="digital-twin-canvas"
      />

      {/* LEFT: SYSTEMS LIST */}
      <aside className="systems-sidebar glass-panel">
        <div className="systems-sidebar-header">
          <span className="systems-title">SYSTEMS ARCHITECTURE</span>
          <span className="systems-count code-font">06 SUBSYSTEMS</span>
        </div>

        <div className="systems-list">
          {digitalTwinSystems.map((sys) => {
            const Icon = iconMap[sys.id] || Activity;
            const isActive = activeSystemId === sys.id;

            return (
              <div
                key={sys.id}
                className={`system-nav-card ${isActive ? "active" : ""}`}
                onClick={() => handleSelectSystem(sys)}
              >
                <div className="system-card-top">
                  <div className="system-icon-title">
                    <Icon size={16} className="system-icon" />
                    <span className="system-name">{sys.name}</span>
                  </div>
                  <span className="system-health-badge code-font">
                    {sys.health}%
                  </span>
                </div>
                <p className="system-card-summary">{sys.summary}</p>
                <div className="system-status-indicator">
                  <span className={`status-dot ${sys.status.toLowerCase()}`} />
                  <span className="status-label">{sys.status}</span>
                </div>
              </div>
            );
          })}
        </div>
      </aside>

      {/* CENTER TOP: VIEW MODES CONTROLS (NORMAL / X-RAY / EXPLODED) */}
      <div className="view-modes-control glass-panel">
        <span className="view-mode-label">VIEW MODE:</span>
        <div className="view-mode-buttons">
          <button
            className={`view-mode-btn ${viewMode === "normal" ? "active" : ""}`}
            onClick={() => setViewMode("normal")}
          >
            <Layers size={13} />
            <span>NORMAL</span>
          </button>

          <button
            className={`view-mode-btn ${viewMode === "xray" ? "active" : ""}`}
            onClick={() => setViewMode("xray")}
          >
            <Eye size={13} />
            <span>X-RAY</span>
          </button>

          <button
            className={`view-mode-btn ${viewMode === "exploded" ? "active" : ""}`}
            onClick={() => setViewMode("exploded")}
          >
            <Ghost size={13} />
            <span>EXPLODED</span>
          </button>
        </div>
      </div>

      {/* RIGHT: LIVE INSPECTION PANEL */}
      <aside className="inspection-sidebar">
        <InspectionPanel
          selectedPartKey={selectedPartKey}
          onFocusComponent={handleFocusComponent}
          onResetView={handleResetView}
        />
      </aside>
    </div>
  );
}
