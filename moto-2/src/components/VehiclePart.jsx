import React from "react";
import { partsMetadata } from "../data/vehicleParts";

/**
 * VehiclePart component for rendering HUD info badges and interaction metadata
 */
export default function VehiclePart({ partKey, isSelected, onClick }) {
  const meta = partsMetadata[partKey];
  if (!meta) return null;

  return (
    <div
      className={`vehicle-part-badge ${isSelected ? "selected" : ""}`}
      onClick={() => onClick && onClick(partKey)}
    >
      <div className="part-indicator" />
      <div className="part-info">
        <span className="part-name">{meta.name}</span>
        <span className="part-system">{meta.system}</span>
      </div>
    </div>
  );
}
