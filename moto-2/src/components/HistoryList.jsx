import React, { useState } from "react";
import { Calendar, AlertTriangle, CheckCircle, Clock, ChevronRight, FileText, Download, Filter } from "lucide-react";

export const initialHistoryData = [
  {
    id: "diag-001",
    date: "07 OCT 2026",
    title: "Engine starting issue & solenoid impedance",
    system: "Powertrain",
    severity: "WARNING",
    status: "RESOLVED",
    code: "DTC P0335",
    odometer: "48,210 KM",
    technician: "AI Unit 09-Core",
    summary: "Engine starter solenoid exhibited transient contact drop. Solenoid terminal harness cleaned and torque retorqued to 18 Nm. Cranking voltage restored to 11.4V.",
    telemetry: {
      batteryResting: "12.6V",
      crankVoltage: "11.4V",
      starterDraw: "220A",
      cylinderCompression: "175 PSI Avg"
    }
  },
  {
    id: "diag-002",
    date: "04 OCT 2026",
    title: "Brake inspection & friction pad wear",
    system: "Braking",
    severity: "NORMAL",
    status: "COMPLETED",
    code: "DTC C0035-CLEAR",
    odometer: "47,950 KM",
    technician: "Precision Dyno B",
    summary: "Routine 45,000 KM telemetry inspection. Rotor lateral runout measured 0.012 mm (within OEM tolerance < 0.02 mm). Front ceramic pads at 82% remaining life.",
    telemetry: {
      padThicknessFL: "9.2 mm",
      padThicknessFR: "9.1 mm",
      fluidBoilingPoint: "235°C",
      absCycleTime: "12 ms"
    }
  },
  {
    id: "diag-003",
    date: "28 SEP 2026",
    title: "Coolant temperature spike anomaly",
    system: "Cooling",
    severity: "CRITICAL",
    status: "RESOLVED",
    code: "DTC P0117",
    odometer: "47,400 KM",
    technician: "AI Unit 09-Core",
    summary: "Auxiliary radiator airflow obstructed by debris. Core cleaned and dual electric fans tested. Thermal delta recovered to optimal -18°C differential.",
    telemetry: {
      peakCoolantTemp: "108°C",
      stabilizedTemp: "88°C",
      pressureRelief: "16.1 PSI",
      flowRate: "34 L/min"
    }
  },
  {
    id: "diag-004",
    date: "15 SEP 2026",
    title: "Transmission solenoid hydraulic scan",
    system: "Powertrain",
    severity: "NORMAL",
    status: "COMPLETED",
    code: "DTC P0700-CLEAR",
    odometer: "46,820 KM",
    technician: "Diagnostic Pod 3",
    summary: "Transmission line pressure test verified across all gear shifts. Fluid thermal degradation index 4.2% (healthy). Clutch pack slip below 0.8%.",
    telemetry: {
      linePressureIdle: "75 PSI",
      linePressureWOT: "210 PSI",
      fluidTemp: "78°C",
      shiftLatency: "180 ms"
    }
  },
  {
    id: "diag-005",
    date: "01 SEP 2026",
    title: "Electrical bus alternator ripple variance",
    system: "Electrical",
    severity: "WARNING",
    status: "COMPLETED",
    code: "DTC U0100",
    odometer: "46,110 KM",
    technician: "AI Unit 04-Telemetry",
    summary: "Alternator diode ripple detected during high auxiliary light load. Chassis grounding strap cleaned and secondary regulator calibrated. Ripple suppressed under 120 mV.",
    telemetry: {
      alternatorOutput: "14.2V",
      rippleVoltage: "115 mV",
      busLoad: "64%",
      canBusLatency: "2.1 ms"
    }
  }
];

export default function HistoryList() {
  const [historyItems, setHistoryItems] = useState(initialHistoryData);
  const [selectedItem, setSelectedItem] = useState(initialHistoryData[0]);
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");

  const filterCategories = ["ALL", "POWERTRAIN", "BRAKING", "COOLING", "ELECTRICAL"];

  const filteredItems = historyItems.filter((item) => {
    const matchesFilter =
      activeFilter === "ALL" ||
      item.system.toUpperCase() === activeFilter;
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.system.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.date.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="history-container">
      {/* Search & Filter Toolbar */}
      <div className="history-toolbar glass-panel">
        <div className="history-filter-tabs">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              className={`filter-tab-btn ${activeFilter === cat ? "active" : ""}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="history-search-wrap">
          <input
            type="text"
            placeholder="Search diagnostic logs, fault codes, dates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="history-search-input"
          />
        </div>
      </div>

      {/* Main Split: Left list, Right Detail */}
      <div className="history-split-grid">
        {/* Left List of Past Diagnostics */}
        <div className="history-list-pane">
          <div className="history-list-header">
            <span className="history-count">RECORDED SESSIONS ({filteredItems.length})</span>
            <span className="history-sys-id code-font">VIN: AD-71CUDA-HEMI99</span>
          </div>

          <div className="history-cards-scroll">
            {filteredItems.map((item) => {
              const isSelected = selectedItem?.id === item.id;
              const isWarning = item.severity === "WARNING";
              const isCritical = item.severity === "CRITICAL";

              return (
                <div
                  key={item.id}
                  className={`history-item-card glass-panel ${isSelected ? "selected" : ""}`}
                  onClick={() => setSelectedItem(item)}
                >
                  <div className="item-top-row">
                    <div className="item-date code-font">
                      <Calendar size={13} className="date-icon" />
                      <span>{item.date}</span>
                    </div>

                    <div className="item-badges">
                      <span className={`technical-badge ${isCritical ? "danger" : isWarning ? "warning" : "success"}`}>
                        {item.severity}
                      </span>
                      <span className="technical-badge success">
                        {item.status}
                      </span>
                    </div>
                  </div>

                  <h4 className="item-title">{item.title}</h4>

                  <div className="item-bottom-row">
                    <span className="item-system">{item.system}</span>
                    <span className="item-code code-font">{item.code}</span>
                  </div>
                </div>
              );
            })}

            {filteredItems.length === 0 && (
              <div className="history-empty glass-panel">
                <AlertTriangle size={24} className="empty-icon" />
                <p>No historical records matching criteria.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Detail Pane */}
        {selectedItem && (
          <div className="history-detail-pane glass-panel">
            <div className="detail-header">
              <div>
                <div className="detail-date code-font">{selectedItem.date}</div>
                <h3 className="detail-title">{selectedItem.title}</h3>
              </div>
              <div className="detail-actions">
                <button
                  className="secondary-btn download-btn"
                  onClick={() => alert(`Exporting official report for ${selectedItem.code}...`)}
                >
                  <Download size={14} />
                  <span>EXPORT LOG</span>
                </button>
              </div>
            </div>

            <div className="detail-meta-grid">
              <div className="meta-item">
                <span className="meta-label">SUBSYSTEM</span>
                <span className="meta-value">{selectedItem.system}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">FAULT CODE</span>
                <span className="meta-value code-font">{selectedItem.code}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">ODOMETER</span>
                <span className="meta-value code-font">{selectedItem.odometer}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">DISPATCHED TECH</span>
                <span className="meta-value">{selectedItem.technician}</span>
              </div>
            </div>

            <div className="detail-section">
              <div className="detail-section-title">SERVICE SUMMARY & RESOLUTION</div>
              <p className="detail-summary-text">{selectedItem.summary}</p>
            </div>

            {selectedItem.telemetry && (
              <div className="detail-section">
                <div className="detail-section-title">SENSOR CALIBRATION SNAPSHOT</div>
                <div className="detail-telemetry-grid">
                  {Object.entries(selectedItem.telemetry).map(([k, v]) => (
                    <div key={k} className="dt-telemetry-box">
                      <span className="dt-key">{k.replace(/([A-Z])/g, " $1").toUpperCase()}</span>
                      <span className="dt-val code-font">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="detail-footer">
              <div className="cert-badge">
                <CheckCircle size={15} className="cert-icon" />
                <span>CRYPTOGRAPHIC LOG SIGNATURE VERIFIED: SHA-256</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
