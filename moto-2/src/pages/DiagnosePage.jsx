
import React, { useState } from "react";
import { Sparkles, Cpu } from "lucide-react";

import VehicleViewer from "../components/VehicleViewer";
import DiagnosisPanel from "../components/DiagnosisPanel";

import { sampleDiagnosticPrompts } from "../data/diagnosticRules";
import { partsMetadata, vehicleParts } from "../data/vehicleParts";

import "../styles/diagnose.css";

// AI partKey -> Existing GLB component mapping
const diagnosisPartMapping = {
  engine: "engine",
  radiator: "hood",
  cooling_fan: "hood",
  brake_pads: "calipers",
  brake_caliper: "calipers",
  tires: "wheelFL",
  suspension: "wheelFL",
  exhaust: "exhaust",
  transmission: "shifter",
  spark_plugs: "engine",
  fuel_pump: "engine"
};

const severityMapping = {
  critical: "CRITICAL",
  high: "WARNING",
  medium: "WARNING",
  low: "NORMAL"
};

export default function DiagnosePage() {
  const [inputText, setInputText] = useState("");
  const [diagnosis, setDiagnosis] = useState(null);

  const [isExploded, setIsExploded] = useState(false);
  const [highlightedNode, setHighlightedNode] = useState(null);

  const [focusTarget, setFocusTarget] = useState(null);
  const [cameraPosition, setCameraPosition] = useState(null);

  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");

  // Real AI diagnosis using Node.js backend
  const handleRunDiagnosis = async (queryText = inputText) => {
    const textToAnalyze = queryText.trim();

    if (!textToAnalyze || isProcessing) return;

    setIsProcessing(true);
    setError("");
    setDiagnosis(null);
    setHighlightedNode(null);

    try {
      // Send problem to Node.js backend
      const response = await fetch("https://autodiag-backend-xvkz.onrender.com/api/diagnose", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          problem: textToAnalyze
        })
      });

      const result = await response.json();

      if (!response.ok || !result.data) {
        throw new Error(
          result.message || "Diagnosis request failed"
        );
      }

      const aiResult = result.data;

      // Match AI partKey with an existing GLB component
      const metadataKey = diagnosisPartMapping[aiResult.partKey];

      const meta = metadataKey
        ? partsMetadata[metadataKey]
        : null;

      // Find the actual GLB node name
      const nodeName = meta
        ? meta.nodeName
        : null;

      // Normalize AI response for DiagnosisPanel
      const formattedDiagnosis = {
        ...aiResult,

        affectedPart: aiResult.affectedPart || "Unknown component",

        affectedSystem: meta
          ? meta.system
          : "INSPECTION REQUIRED",

        severity:
          severityMapping[
            String(aiResult.severity).toLowerCase()
          ] || "WARNING",

        confidence:
          `${Math.round(Number(aiResult.confidence) * 100)}%`,

        recommendations: Array.isArray(aiResult.recommendedChecks)
          ? aiResult.recommendedChecks
          : [],

        possibleCauses: Array.isArray(aiResult.possibleCauses)
          ? aiResult.possibleCauses
          : [],

        timestamp: Date.now(),

        visualMappingAvailable: Boolean(nodeName)
      };

      setDiagnosis(formattedDiagnosis);

      // Switch to exploded inspection view
      setIsExploded(true);

      if (meta && nodeName) {
        // Highlight the actual GLB node
        setHighlightedNode(nodeName);

        // Focus camera on the affected component
        setFocusTarget(meta.cameraTarget);
        setCameraPosition(meta.cameraPosition);

      } else {
        // No matching GLB mesh available
        setHighlightedNode(null);
        setFocusTarget([0, 0.6, 0.5]);
        setCameraPosition([2.2, 1.6, 2.2]);
      }

    } catch (error) {
      console.error("Diagnosis Error:", error);

      setError(
        error.message ||
        "Unable to connect to AUTODIAG backend."
      );

    } finally {
      setIsProcessing(false);
    }
  };

  // Reset diagnosis
  const handleResetDiagnosis = () => {
    setDiagnosis(null);
    setHighlightedNode(null);
    setIsExploded(false);
    setError("");

    setFocusTarget([0, 0.45, 0]);
    setCameraPosition([3.8, 1.8, 3.8]);
  };

  return (
    <div className="diagnose-page-container">

      {/* 3D Vehicle Viewer */}
      <VehicleViewer
        isExploded={isExploded}
        viewMode={isExploded ? "exploded" : "normal"}
        highlightedNodeName={highlightedNode}
        focusTarget={focusTarget}
        cameraPosition={cameraPosition}
        accentColor="#dc2626"
        className="diagnose-canvas-hero"
      />

      {/* AI Diagnostic Input Console */}
      <div className="diagnose-input-console glass-panel">

        <div className="console-header">
          <div className="console-title-wrap">
            <Cpu size={16} className="console-icon" />

            <h2 className="console-title">
              WHAT'S WRONG WITH YOUR VEHICLE?
            </h2>
          </div>

          <span className="technical-badge">
            AI DIAGNOSTIC MATRIX
          </span>
        </div>

        <form
          className="console-form"
          onSubmit={(e) => {
            e.preventDefault();
            handleRunDiagnosis();
          }}
        >
          <div className="input-wrap">
            <input
              type="text"
              placeholder="Describe the problem... (e.g. My car is overheating)"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="diagnose-text-input"
              disabled={isProcessing}
            />

            {inputText && (
              <button
                type="button"
                className="input-clear-btn"
                onClick={() => setInputText("")}
              >
                ✕
              </button>
            )}
          </div>

          <button
            type="submit"
            className="run-diag-btn accent-btn"
            disabled={isProcessing || !inputText.trim()}
          >
            {isProcessing ? (
              <span>ANALYZING...</span>
            ) : (
              <>
                <Sparkles size={14} />
                <span>RUN DIAGNOSIS</span>
              </>
            )}
          </button>
        </form>

        {/* Error message */}
        {error && (
          <div className="diagnose-error-message">
            {error}
          </div>
        )}

        {/* Sample prompts */}
        <div className="sample-prompts-bar">
          <span className="sample-label">
            TEST PRESETS:
          </span>

          <div className="sample-chips-list">
            {sampleDiagnosticPrompts.map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                className="sample-prompt-chip"
                disabled={isProcessing}
                onClick={() => {
                  setInputText(prompt);
                  handleRunDiagnosis(prompt);
                }}
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* AI Diagnosis Result */}
      {diagnosis && (
        <div className="diagnose-result-overlay">
          <DiagnosisPanel
            diagnosis={diagnosis}
            onReset={handleResetDiagnosis}
          />
        </div>
      )}

      {/* Bottom Controls */}
      {!diagnosis && (
        <div className="diagnose-bottom-bar glass-panel">

          <div className="status-tag code-font">
            <span className="live-dot" />
            DIAGNOSTIC SENSOR BUS CONNECTED // READY FOR FAULT STREAM
          </div>

          <button
            className="secondary-btn"
            onClick={() => setIsExploded(!isExploded)}
          >
            <span>
              {isExploded
                ? "RETRACT TO NORMAL"
                : "EXPLODE MECHANICAL VIEW"}
            </span>
          </button>

        </div>
      )}

    </div>
  );
}
