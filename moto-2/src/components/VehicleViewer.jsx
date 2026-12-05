import React, { useRef, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Environment } from "@react-three/drei";
import { useTheme } from "../context/ThemeContext";
import VehicleModel from "./VehicleModel";
import CameraController from "./CameraController";

/**
 * Floor grid and reflection plane for luxury automotive showroom aesthetic
 */
function ShowroomFloor({ isDark }) {
  return (
    <group position={[0, -0.01, 0]}>
      {/* Realistic contact shadow beneath wheels and chassis */}
      <ContactShadows
        position={[0, 0, 0]}
        opacity={isDark ? 0.85 : 0.45}
        scale={10}
        blur={1.8}
        far={3.5}
        resolution={1024}
        color={isDark ? "#000000" : "#1a1a1a"}
      />

      {/* Subtle showroom floor circular grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.005, 0]}>
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial
          color={isDark ? "#060606" : "#e4e4e4"}
          roughness={0.85}
          metalness={0.15}
        />
      </mesh>
      
      <gridHelper
        args={[20, 40, isDark ? "#282828" : "#cfcfcf", isDark ? "#121212" : "#e0e0e0"]}
        position={[0, 0.001, 0]}
      />
    </group>
  );
}

/**
 * Cinematic multi-point automotive studio lighting
 */
function StudioLighting({ isDark }) {
  return (
    <>
      {/* Soft base ambient light */}
      <ambientLight intensity={isDark ? 0.5 : 0.8} />

      {/* Primary Key Light (Key directional light from front-right) */}
      <directionalLight
        position={[6, 9, 6]}
        intensity={isDark ? 2.0 : 2.4}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.5}
        shadow-camera-far={25}
        shadow-bias={-0.0001}
      />

      {/* Fill Light (Soft fill from front-left) */}
      <directionalLight
        position={[-6, 5, 4]}
        intensity={isDark ? 0.9 : 1.2}
      />

      {/* Dramatic Rim Light (Highlights car silhouette, roofline & shoulders) */}
      <directionalLight
        position={[0, 7, -8]}
        intensity={isDark ? 2.6 : 1.8}
        color="#ffffff"
      />

      {/* Subtle Underbody Floor Reflection Bounce */}
      <directionalLight
        position={[0, -2, 0]}
        intensity={0.25}
        color="#c0c0c0"
      />

      {/* Studio HDRI Environment for realistic metallic surface reflections */}
      <Environment preset="city" environmentIntensity={isDark ? 0.75 : 1.0} />
    </>
  );
}

/**
 * Loading fallback inside Canvas
 */
function Loader() {
  return (
    <mesh position={[0, 0.5, 0]}>
      <boxGeometry args={[0.2, 0.2, 0.2]} />
      <meshStandardMaterial color="#e50914" wireframe />
    </mesh>
  );
}

export default function VehicleViewer({
  isExploded = false,
  viewMode = "normal",
  highlightedNodeName = null,
  focusTarget = null,
  cameraPosition = null,
  onSelectPart,
  accentColor = "#dc2626",
  className = ""
}) {
  const { isDark } = useTheme();
  const controlsRef = useRef();

  return (
    <div className={`vehicle-canvas-wrapper ${className}`}>
      <Canvas
        camera={{ position: [3.8, 1.8, 3.8], fov: 42, near: 0.1, far: 50 }}
        shadows
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
          toneMappingExposure: isDark ? 1.05 : 1.15
        }}
        style={{
          width: "100%",
          height: "100%",
          background: isDark ? "#050505" : "#eaeaea"
        }}
      >
        <Suspense fallback={<Loader />}>
          {/* Studio Lighting */}
          <StudioLighting isDark={isDark} />

          {/* Showroom Floor & Shadows */}
          <ShowroomFloor isDark={isDark} />

          {/* 3D Car Model */}
          <VehicleModel
            isExploded={isExploded}
            viewMode={viewMode}
            highlightedNodeName={highlightedNodeName}
            onSelectPart={onSelectPart}
            accentColor={accentColor}
          />

          {/* Smooth Camera Controller */}
          <CameraController
            focusTarget={focusTarget}
            cameraPosition={cameraPosition}
            controlsRef={controlsRef}
          />

          {/* Precision OrbitControls */}
          <OrbitControls
            ref={controlsRef}
            enableDamping={true}
            dampingFactor={0.06}
            minDistance={1.6}
            maxDistance={8.5}
            maxPolarAngle={Math.PI / 2 + 0.03} // Prevent flipping beneath the showroom floor
            minPolarAngle={0.12} // Prevent gimbal lock straight top
            target={[0, 0.45, 0]}
            enablePan={false} // Keep vehicle centered
            rotateSpeed={0.8}
            zoomSpeed={0.9}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
