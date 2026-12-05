import React, { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { findVehicleNode } from "../data/vehicleParts";

export default function DiagnosticHighlight({
  scene,
  highlightedNodeName,
  accentColor = "#dc2626"
}) {
  const activeMaterialsRef = useRef([]);
  const previousNodeRef = useRef(null);
  const targetColor = useRef(new THREE.Color(accentColor));

  // Reset any previous highlights
  const clearHighlights = () => {
    activeMaterialsRef.current.forEach((mat) => {
      if (mat._origEmissive) {
        mat.emissive.copy(mat._origEmissive);
        mat.emissiveIntensity = mat._origEmissiveIntensity || 0;
      } else {
        mat.emissive.set(0x000000);
        mat.emissiveIntensity = 0;
      }
    });
    activeMaterialsRef.current = [];
  };

  useEffect(() => {
    targetColor.current.set(accentColor);
  }, [accentColor]);

  useEffect(() => {
    if (!scene) return;

    // Clear old highlights first
    clearHighlights();
    previousNodeRef.current = highlightedNodeName;

    if (!highlightedNodeName) return;

    // Locate target node in scene with robust resolver
    const targetNode = findVehicleNode(scene, highlightedNodeName);
    if (!targetNode) return;

    const modifiedMats = [];

    // Apply emissive only to the target object and its immediate mesh descendants
    targetNode.traverse((child) => {
      if (child.isMesh && child.material) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach((mat) => {
          if (!mat._origEmissive) {
            mat._origEmissive = mat.emissive ? mat.emissive.clone() : new THREE.Color(0x000000);
            mat._origEmissiveIntensity = mat.emissiveIntensity || 0;
          }
          mat.emissive.copy(targetColor.current);
          mat.emissiveIntensity = 0.85;
          modifiedMats.push(mat);
        });
      }
    });

    activeMaterialsRef.current = modifiedMats;

    return () => {
      clearHighlights();
    };
  }, [scene, highlightedNodeName]);

  // Subtle pulsing animation on the highlighted component
  useFrame((state) => {
    if (!highlightedNodeName || activeMaterialsRef.current.length === 0) return;

    // Gentle, premium sinusoidal pulse (0.45 to 0.95 intensity)
    const pulse = 0.65 + 0.35 * Math.sin(state.clock.elapsedTime * 3.5);
    activeMaterialsRef.current.forEach((mat) => {
      mat.emissiveIntensity = pulse;
    });
  });

  return null;
}
