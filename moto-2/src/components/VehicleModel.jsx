import React, { useMemo, useEffect, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { vehicleParts, partExplosionOffsets, matchesPart } from "../data/vehicleParts";
import ExplodedView from "./ExplodedView";
import DiagnosticHighlight from "./DiagnosticHighlight";

// Preload vehicle model per requirements
useGLTF.preload("/models/car.glb");

export default function VehicleModel({
  isExploded = false,
  viewMode = "normal", // "normal" | "xray" | "exploded"
  highlightedNodeName = null,
  onSelectPart,
  accentColor = "#dc2626"
}) {
  const { scene } = useGLTF("/models/car.glb");
  const modelRef = useRef();

  // Clone scene to avoid shared mutation between remounts
  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);

    // Enhance materials for luxury metallic showroom presentation
    clone.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;

        if (child.material) {
          // Clone material so we can adjust per-instance properties
          child.material = child.material.clone();
          
          // Tune automotive materials
          if (child.material.name === "CarPaint" || child.name.includes("Paint") || child.name.includes("OEM")) {
            child.material.metalness = 0.85;
            child.material.roughness = 0.22;
            child.material.envMapIntensity = 1.6;
          } else if (child.material.name === "colour" || child.name.includes("Wheel")) {
            child.material.metalness = 0.92;
            child.material.roughness = 0.18;
            child.material.envMapIntensity = 1.4;
          }
        }
      }
    });

    return clone;
  }, [scene]);

  // Handle X-RAY mode transparency transitions
  useEffect(() => {
    if (!clonedScene) return;

    const isXray = viewMode === "xray";
    const outerBodyNodes = [
      vehicleParts.bodyPaint,
      vehicleParts.doorLeft,
      vehicleParts.doorRight,
      vehicleParts.glass,
      vehicleParts.hood,
      vehicleParts.chassisBase
    ];

    clonedScene.traverse((child) => {
      if (child.isMesh && child.material) {
        // Check if child belongs to an outer body assembly using matchesPart
        let isOuter = false;
        let p = child;
        while (p && p !== clonedScene) {
          if (outerBodyNodes.some((n) => matchesPart(p, n))) {
            isOuter = true;
            break;
          }
          p = p.parent;
        }

        if (isOuter) {
          if (isXray) {
            child.material.transparent = true;
            child.material.opacity = 0.18;
            child.material.depthWrite = false;
            child.material.wireframe = false;
          } else {
            child.material.transparent = child.material.name.includes("Glass");
            child.material.opacity = child.material.name.includes("Glass") ? 0.45 : 1.0;
            child.material.depthWrite = true;
            child.material.wireframe = false;
          }
        } else {
          // Inner mechanical components remain crisp and solid
          if (isXray) {
            child.material.transparent = false;
            child.material.opacity = 1.0;
            child.material.depthWrite = true;
          }
        }
      }
    });
  }, [clonedScene, viewMode]);

  // Handle interactive clicking on car components
  const handleClick = (e) => {
    e.stopPropagation();
    if (!onSelectPart) return;

    let curr = e.object;
    while (curr && curr !== clonedScene) {
      for (const [key, nodeName] of Object.entries(vehicleParts)) {
        if (matchesPart(curr, nodeName)) {
          onSelectPart(key, nodeName);
          return;
        }
      }
      curr = curr.parent;
    }
  };

  // Determine effective exploded state
  const effectiveExploded = isExploded || viewMode === "exploded";

  return (
    <group ref={modelRef} onClick={handleClick} dispose={null}>
      <primitive object={clonedScene} />

      {/* Exploded View physics & interpolation controller */}
      <ExplodedView
        scene={clonedScene}
        isExploded={effectiveExploded}
        offsets={partExplosionOffsets}
      />

      {/* Selective Diagnostic Highlight (emissive red glow) */}
      <DiagnosticHighlight
        scene={clonedScene}
        highlightedNodeName={highlightedNodeName}
        accentColor={accentColor}
      />
    </group>
  );
}
