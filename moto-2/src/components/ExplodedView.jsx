import React, { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { partExplosionOffsets, findVehicleNode } from "../data/vehicleParts";

/**
 * ExplodedView handles continuous smooth mechanical separation
 * of all major vehicle subassemblies without snapping or jumping.
 */
export default function ExplodedView({
  scene,
  isExploded,
  offsets = partExplosionOffsets,
  speed = 3.0,
  onProgressUpdate
}) {
  const currentProgressRef = useRef(0.0);
  const targetProgressRef = useRef(0.0);
  const nodesMapRef = useRef(new Map());
  const originPositionsRef = useRef(new Map());
  const initializedRef = useRef(false);

  // Initialize node references and cache original positions
  useEffect(() => {
    if (!scene) return;

    const nodeMap = new Map();
    const origMap = new Map();

    for (const nodeName of Object.keys(offsets)) {
      const obj = findVehicleNode(scene, nodeName);
      if (obj) {
        nodeMap.set(nodeName, obj);
        // Only set origin if not already saved to avoid overwriting during re-renders
        if (!origMap.has(nodeName)) {
          origMap.set(nodeName, obj.position.clone());
        }
      }
    }

    nodesMapRef.current = nodeMap;
    originPositionsRef.current = origMap;
    initializedRef.current = true;
  }, [scene, offsets]);

  // Update target progress when state changes
  useEffect(() => {
    targetProgressRef.current = isExploded ? 1.0 : 0.0;
  }, [isExploded]);

  // Per-frame smooth cubic interpolation
  useFrame((state, delta) => {
    if (!initializedRef.current) return;

    const target = targetProgressRef.current;
    const current = currentProgressRef.current;
    const diff = target - current;

    if (Math.abs(diff) > 0.0005) {
      // Smooth interpolation from current position
      const step = diff * Math.min(delta * speed, 0.25);
      currentProgressRef.current += step;

      // Cubic easeInOut function
      const t = Math.max(0, Math.min(1, currentProgressRef.current));
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      // Apply positions to all mapped vehicle components
      for (const [nodeName, offset] of Object.entries(offsets)) {
        const obj = nodesMapRef.current.get(nodeName);
        const orig = originPositionsRef.current.get(nodeName);

        if (obj && orig) {
          obj.position.set(
            orig.x + offset[0] * eased,
            orig.y + offset[1] * eased,
            orig.z + offset[2] * eased
          );
        }
      }

      if (onProgressUpdate) {
        onProgressUpdate(eased);
      }
    } else if (currentProgressRef.current !== target) {
      // Final precision clamp
      currentProgressRef.current = target;
      const eased = target;

      for (const [nodeName, offset] of Object.entries(offsets)) {
        const obj = nodesMapRef.current.get(nodeName);
        const orig = originPositionsRef.current.get(nodeName);

        if (obj && orig) {
          obj.position.set(
            orig.x + offset[0] * eased,
            orig.y + offset[1] * eased,
            orig.z + offset[2] * eased
          );
        }
      }

      if (onProgressUpdate) {
        onProgressUpdate(eased);
      }
    }
  });

  return null;
}
