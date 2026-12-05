import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X, Layers, Cpu, Shield, Activity, History as HistoryIcon, ArrowRight } from "lucide-react";
import { partsMetadata } from "../data/vehicleParts";
import { diagnosticRules } from "../data/diagnosticRules";

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(false); // Can trigger toggle
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const quickLinks = [
    { label: "3D Vehicle Showroom", path: "/vehicle", icon: Layers, type: "View" },
    { label: "AI Problem Diagnosis", path: "/diagnose", icon: Cpu, type: "AI Tool" },
    { label: "Digital Twin Telemetry", path: "/digital-twin", icon: Shield, type: "Inspection" },
    { label: "Vehicle Health Audit", path: "/health", icon: Activity, type: "Telemetry" },
    { label: "Diagnostics History Logs", path: "/history", icon: HistoryIcon, type: "Archive" }
  ];

  const partResults = Object.values(partsMetadata).filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.system.toLowerCase().includes(query.toLowerCase())
  );

  const diagResults = diagnosticRules.filter((d) =>
    d.result.affectedSystem.toLowerCase().includes(query.toLowerCase()) ||
    d.result.dtcCode.toLowerCase().includes(query.toLowerCase()) ||
    d.result.problemType.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelectLink = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="search-modal-backdrop" onClick={onClose}>
      <div className="search-modal-box glass-panel" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-header">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search systems, components, fault codes, or routes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="search-palette-input"
          />
          <button className="search-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="search-results-body">
          {/* Main Navigation Destinations */}
          <div className="search-group">
            <span className="search-group-title">NAVIGATION</span>
            <div className="search-group-items">
              {quickLinks
                .filter((l) => l.label.toLowerCase().includes(query.toLowerCase()))
                .map((link) => {
                  const Icon = link.icon;
                  return (
                    <div
                      key={link.path}
                      className="search-item"
                      onClick={() => handleSelectLink(link.path)}
                    >
                      <div className="search-item-left">
                        <Icon size={16} className="search-item-icon" />
                        <span className="search-item-label">{link.label}</span>
                      </div>
                      <span className="search-item-type technical-badge">{link.type}</span>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* 3D Vehicle Components */}
          {partResults.length > 0 && (
            <div className="search-group">
              <span className="search-group-title">3D DIGITAL TWIN PARTS</span>
              <div className="search-group-items">
                {partResults.slice(0, 4).map((p) => (
                  <div
                    key={p.id}
                    className="search-item"
                    onClick={() => handleSelectLink("/digital-twin")}
                  >
                    <div className="search-item-left">
                      <span className="bullet-dot" />
                      <span className="search-item-label">{p.name}</span>
                    </div>
                    <span className="search-item-type code-font">{p.system}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Diagnostic Fault Rules */}
          {diagResults.length > 0 && (
            <div className="search-group">
              <span className="search-group-title">FAULT CODES & SYSTEMS</span>
              <div className="search-group-items">
                {diagResults.slice(0, 3).map((d) => (
                  <div
                    key={d.id}
                    className="search-item"
                    onClick={() => handleSelectLink("/diagnose")}
                  >
                    <div className="search-item-left">
                      <span className="bullet-dot danger" />
                      <span className="search-item-label">{d.result.problemType}</span>
                    </div>
                    <span className="search-item-type code-font danger">
                      {d.result.dtcCode}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="search-modal-footer">
          <span className="code-font">ESC TO CLOSE // PRESS ENTER TO SELECT</span>
        </div>
      </div>
    </div>
  );
}
