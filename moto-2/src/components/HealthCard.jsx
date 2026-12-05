import React from "react";
import { Activity, ShieldCheck, AlertCircle, CheckCircle2 } from "lucide-react";

export default function HealthCard({
  title,
  percentage,
  status = "GOOD",
  metrics = [],
  description,
  icon: Icon = Activity
}) {
  const getStatusColor = (pct) => {
    if (pct >= 95) return "optimal";
    if (pct >= 90) return "good";
    if (pct >= 80) return "warning";
    return "danger";
  };

  const statusClass = getStatusColor(percentage);

  return (
    <div className="health-card glass-panel">
      {/* Card Header */}
      <div className="health-card-top">
        <div className="health-card-icon-wrap">
          <Icon size={18} className="health-card-icon" />
          <span className="health-card-title">{title}</span>
        </div>
        <span className={`health-status-pill ${statusClass}`}>
          {status}
        </span>
      </div>

      {/* Percentage Readout */}
      <div className="health-score-row">
        <div className="health-number code-font">{percentage}%</div>
        <div className="health-label-wrap">
          <span className="health-sublabel">SYSTEM EFFICIENCY</span>
          <span className="health-rating code-font">GRADE A-1</span>
        </div>
      </div>

      {/* Engineering Gauge Bar */}
      <div className="health-gauge-track">
        <div
          className={`health-gauge-fill ${statusClass}`}
          style={{ width: `${percentage}%` }}
        />
        <div className="gauge-markers">
          <span style={{ left: "25%" }} />
          <span style={{ left: "50%" }} />
          <span style={{ left: "75%" }} />
        </div>
      </div>

      {/* Sub-Metrics List */}
      {metrics && metrics.length > 0 && (
        <div className="health-metrics-list">
          {metrics.map((m, idx) => (
            <div key={idx} className="health-metric-row">
              <span className="m-label">{m.label}</span>
              <span className="m-val code-font">{m.value}</span>
            </div>
          ))}
        </div>
      )}

      {/* Description */}
      {description && (
        <p className="health-card-desc">{description}</p>
      )}
    </div>
  );
}
