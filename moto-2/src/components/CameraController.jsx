import React, { useRef, useEffect } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function CameraController({
  focusTarget, // [x, y, z] target to look at
  cameraPosition, // [x, y, z] target camera position
  controlsRef,
  onTransitionEnd
}) {
  const { camera } = useThree();
  const animatingRef = useRef(false);
  const targetCamPos = useRef(new THREE.Vector3(3.8, 1.8, 3.8));
  const targetLookAt = useRef(new THREE.Vector3(0, 0.45, 0));

  useEffect(() => {
    if (cameraPosition && focusTarget) {
      targetCamPos.current.set(...cameraPosition);
      targetLookAt.current.set(...focusTarget);
      animatingRef.current = true;
    } else {
      // Default view
      targetCamPos.current.set(3.8, 1.8, 3.8);
      targetLookAt.current.set(0, 0.45, 0);
      animatingRef.current = true;
    }
  }, [cameraPosition, focusTarget]);

  useFrame((state, delta) => {
    if (!animatingRef.current || !controlsRef.current) return;

    // Smoothly interpolate camera position and controls target
    const lerpSpeed = Math.min(delta * 3.2, 0.2);
    camera.position.lerp(targetCamPos.current, lerpSpeed);
    controlsRef.current.target.lerp(targetLookAt.current, lerpSpeed);
    controlsRef.current.update();

    const distPos = camera.position.distanceTo(targetCamPos.current);
    const distTarget = controlsRef.current.target.distanceTo(targetLookAt.current);

    if (distPos < 0.03 && distTarget < 0.03) {
      animatingRef.current = false;
      if (onTransitionEnd) onTransitionEnd();
    }
  });

  return null;
}
