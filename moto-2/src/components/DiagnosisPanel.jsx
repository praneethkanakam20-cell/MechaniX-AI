
import React from "react";
import {
  RotateCcw,
  ChevronRight
} from "lucide-react";

export default function DiagnosisPanel({
  diagnosis,
  onReset,
  isLoading = false
}) {
  if (!diagnosis) return null;

  const isCritical = diagnosis.severity === "CRITICAL";
  const isWarning = diagnosis.severity === "WARNING";

  return (
    <div className="diagnosis-panel-card glass-panel">

      {/* Header */}
      <div className="diag-card-header">
        <div className="diag-status-indicator">
          <span
            className={`pulse-dot ${
              isCritical ? "critical" : "warning"
            }`}
          />

          <span className="diag-header-title">
            DIAGNOSTIC TELEMETRY REPORT
          </span>
        </div>

        <div className="diag-header-badges">
          <span
            className={`technical-badge ${
              isCritical
                ? "danger"
                : isWarning
                ? "warning"
                : "success"
            }`}
          >
            {diagnosis.severity}
          </span>

          <span className="technical-badge">
            CONFIDENCE: {diagnosis.confidence}
          </span>
        </div>
      </div>

      {/* Affected Component */}
      <div className="diag-primary-section">
        <div className="diag-title-row">
          <div className="diag-system-label">
            AFFECTED SYSTEM
          </div>

          <h3 className="diag-system-name">
            {diagnosis.affectedSystem}
          </h3>
        </div>

        <div className="diag-component-highlight">
          <div className="diag-sub-label">
            IDENTIFIED COMPONENT
          </div>

          <div className="diag-comp-name">
            {diagnosis.affectedPart}
          </div>

          {diagnosis.dtcCode && (
            <div className="diag-dtc-tag code-font">
              FAULT CODE: {diagnosis.dtcCode}
            </div>
          )}
        </div>

        {!diagnosis.visualMappingAvailable && (
          <p className="diag-explanation-text">
            This component does not have a matching 3D
            model node yet. The diagnosis is displayed
            without a component highlight.
          </p>
        )}
      </div>

      {/* Explanation */}
      <div className="diag-explanation-section">
        <div className="diag-sub-label">
          AI DIAGNOSTIC EXPLANATION
        </div>

        <p className="diag-explanation-text">
          {diagnosis.explanation}
        </p>
      </div>

      {/* Possible Causes */}
      {diagnosis.possibleCauses?.length > 0 && (
        <div className="diag-recs-section">
          <div className="diag-sub-label">
            POSSIBLE CAUSES
          </div>

          <ul className="diag-recs-list">
            {diagnosis.possibleCauses.map((cause, idx) => (
              <li key={idx} className="diag-rec-item">
                <ChevronRight size={14} className="rec-icon" />
                <span>{cause}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Recommended Checks */}
      {diagnosis.recommendations?.length > 0 && (
        <div className="diag-recs-section">
          <div className="diag-sub-label">
            RECOMMENDED INSPECTION
          </div>

          <ul className="diag-recs-list">
            {diagnosis.recommendations.map((rec, idx) => (
              <li key={idx} className="diag-rec-item">
                <ChevronRight size={14} className="rec-icon" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Safety Note */}
      {diagnosis.safetyNote && (
        <div className="diag-explanation-section">
          <div className="diag-sub-label">
            SAFETY ADVISORY
          </div>

          <p className="diag-explanation-text">
            {diagnosis.safetyNote}
          </p>
        </div>
      )}

      {/* Footer */}
      <div className="diag-footer-actions">
        <button
          onClick={onReset}
          className="reset-diag-btn"
          title="Return car to original showroom state"
        >
          <RotateCcw size={15} />
          <span>RESET DIAGNOSIS</span>
        </button>

        <div className="diag-timestamp code-font">
          LOG: {new Date(
            diagnosis.timestamp || Date.now()
          ).toLocaleTimeString()}
        </div>
      </div>

    </div>
  );
}
