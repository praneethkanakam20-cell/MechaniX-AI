/**
 * AUTODIAG — Digital Vehicle Intelligence
 * GLB Node mapping discovered from /models/car.glb
 */
import * as THREE from "three";

export const vehicleParts = {
  engine: "HEMI_CUDA_1971:ChassisEngine0BEngine_Engine0BEngine_11",
  wheelFL: "HEMI_CUDA_1971:Wheel2A_LF_Wheel2A_31",
  wheelFR: "HEMI_CUDA_1971:Wheel2A_RF_Wheel2A_33",
  wheelRL: "HEMI_CUDA_1971:Wheel2A_LR_Wheel2A_35",
  wheelRR: "HEMI_CUDA_1971:Wheel2A_RR_Wheel2A_37",
  doorLeft: "HEMI_CUDA_1971:DoorLBody0CBase_Base_21",
  doorRight: "HEMI_CUDA_1971:DoorRBody0CBase_Base_23",
  hood: "HEMI_CUDA_1971:HoodEngine0BEngine_Engine0BEngine_25",
  calipers: "HEMI_CUDA_1971:CaliperRF_CaliperBZonePaint1_59",
  spoiler: "HEMI_CUDA_1971:SpoilerBody5BColoured_Coloured_27",
  exhaust: "HEMI_CUDA_1971:ChassisInterior0BGrille1_Interior0BGrille1_15",
  lights: "HEMI_CUDA_1971:ChassisBody3CLight_Body3CLight_9",
  grille: "HEMI_CUDA_1971:ChassisBody1AGrille1_Body1AGrille1_7",
  bodyPaint: "HEMI_CUDA_1971:DoorRBody5BPaint_OEMPaint1_65",
  glass: "HEMI_CUDA_1971:ChassisBody0CGlass_GlassAmber1_39",
  chassisBase: "HEMI_CUDA_1971:ChassisBody0CBase_Base_3",
  shifter: "HEMI_CUDA_1971:ShifterInterior0BTextured_Interior0BTextured1_55",
  interiorSeats: "HEMI_CUDA_1971:PassengerSeatInterior0BInterior_Interior0BInteri",
  interiorTrim: "HEMI_CUDA_1971:ChassisInterior0BInteriorTilling_Interior0BInter",
  engineBadge: "HEMI_CUDA_1971:ChassisEngine1BBadge_Engine1BBadge_13",
  hoodBadge: "HEMI_CUDA_1971:HoodBody0CBadge_Body0CBadge1_53",
  hoodHinge: "HEMI_CUDA_1971:Animate_Hood_Hinge_70_49",
  hoodRod: "HEMI_CUDA_1971:Animate_Hood_Rod_3_51",
  hoodGrille: "HEMI_CUDA_1971:ChassisBody0CGrille1_Body0CGrille1_5",
  frontPlate: "HEMI_CUDA_1971:FrontManufacturerPlate_ManufacturerPlateA1_47"
};

/**
 * Universal node resolver that handles Three.js colon stripping & sanitization
 */
export function findVehicleNode(scene, nodeName) {
  if (!scene || !nodeName) return null;

  // 1. Direct name lookup
  let obj = scene.getObjectByName(nodeName);
  if (obj) return obj;

  // 2. Three.js sanitized name lookup (PropertyBinding removes colons, spaces, dots)
  const sanitized = THREE.PropertyBinding.sanitizeNodeName(nodeName);
  obj = scene.getObjectByName(sanitized);
  if (obj) return obj;

  // 3. Fallback traversal matching userData.name or stripped names
  const cleaned = nodeName.replace(/[:\/\\ ]/g, "");
  scene.traverse((child) => {
    if (!obj) {
      if (child.userData?.name === nodeName || child.userData?.name === sanitized) {
        obj = child;
      } else if (child.name === sanitized || child.name === nodeName) {
        obj = child;
      } else if (child.name.replace(/[:\/\\ ]/g, "") === cleaned) {
        obj = child;
      }
    }
  });

  return obj;
}

/**
 * Match an arbitrary scene Object3D against a known node name
 */
export function matchesPart(currObj, nodeName) {
  if (!currObj || !nodeName) return false;
  if (currObj.userData?.name === nodeName) return true;
  if (currObj.name === nodeName) return true;
  const sanitized = nodeName.replace(/[:\/\\ ]/g, "");
  if (currObj.name.replace(/[:\/\\ ]/g, "") === sanitized) return true;
  return false;
}

/**
 * Logical 3D explosion displacement vectors [dx, dy, dz]
 * Preserves mechanical coherence and symmetry.
 */
export const partExplosionOffsets = {
  [vehicleParts.engine]: [0.0, 1.45, 0.2],
  [vehicleParts.engineBadge]: [0.0, 1.85, 0.2],
  [vehicleParts.wheelFL]: [1.35, 0.0, 0.35],
  [vehicleParts.wheelFR]: [-1.35, 0.0, 0.35],
  [vehicleParts.wheelRL]: [1.35, 0.0, -0.35],
  [vehicleParts.wheelRR]: [-1.35, 0.0, -0.35],
  [vehicleParts.calipers]: [0.0, 0.45, 0.15],
  [vehicleParts.doorLeft]: [1.45, 0.1, 0.0],
  [vehicleParts.doorRight]: [-1.45, 0.1, 0.0],
  [vehicleParts.hood]: [0.0, 1.65, 0.85],
  [vehicleParts.hoodBadge]: [0.0, 1.65, 0.85],
  [vehicleParts.hoodHinge]: [0.0, 1.35, 0.75],
  [vehicleParts.hoodRod]: [0.0, 1.35, 0.75],
  [vehicleParts.hoodGrille]: [0.0, 1.75, 0.65],
  [vehicleParts.spoiler]: [0.0, 0.95, -1.35],
  [vehicleParts.exhaust]: [0.0, -0.1, -1.25],
  [vehicleParts.grille]: [0.0, 0.05, 1.25],
  [vehicleParts.lights]: [0.0, 0.45, 0.0],
  [vehicleParts.glass]: [0.0, 1.85, 0.0],
  [vehicleParts.bodyPaint]: [0.0, 1.15, 0.0],
  [vehicleParts.chassisBase]: [0.0, -0.45, 0.0],
  [vehicleParts.interiorSeats]: [0.0, 0.45, -0.4],
  [vehicleParts.shifter]: [0.0, -0.2, 0.0],
  [vehicleParts.interiorTrim]: [0.0, 0.15, 0.0],
  [vehicleParts.frontPlate]: [0.0, -0.2, 1.35]
};

/**
 * Detailed metadata for vehicle subsystems and parts
 */
export const partsMetadata = {
  engine: {
    id: "engine",
    name: "7.0L V8 HEMI Combustion Block",
    nodeName: vehicleParts.engine,
    system: "POWERTRAIN",
    category: "Propulsion",
    cameraTarget: [0, 0.65, 0.7],
    cameraPosition: [1.8, 1.5, 2.2],
    status: "OPTIMAL",
    health: 96,
    specs: {
      temperature: "92°C",
      rpm: "2,340 RPM",
      oilPressure: "44 PSI",
      compression: "11.2:1",
      ignitionTiming: "+14° TDC",
      manifoldVacuum: "19.5 inHg"
    },
    description: "Naturally aspirated 426 cu in V8 high-output combustion assembly with dual quad carburetion intake manifold and hemispherical combustion chambers."
  },
  calipers: {
    id: "calipers",
    name: "Front High-Performance Calipers & Rotors",
    nodeName: vehicleParts.calipers,
    system: "BRAKING",
    category: "Deceleration",
    cameraTarget: [0, 0.35, 0.65],
    cameraPosition: [1.5, 0.8, 1.8],
    status: "NORMAL",
    health: 91,
    specs: {
      temperature: "148°C",
      linePressure: "1,150 PSI",
      padThickness: "9.2 mm",
      wearPercentage: "18%",
      fluidMoisture: "0.8%",
      rotorRunout: "0.012 mm"
    },
    description: "4-piston fixed aluminum monobloc brake caliper pairing with cross-drilled ventilated directional iron brake disc assembly."
  },
  wheelFL: {
    id: "wheelFL",
    name: "Front Left 20\" Forged Alloy & Tire",
    nodeName: vehicleParts.wheelFL,
    system: "SUSPENSION",
    category: "Chassis & Dynamics",
    cameraTarget: [0.75, 0.35, 0.7],
    cameraPosition: [2.2, 0.8, 1.8],
    status: "NORMAL",
    health: 93,
    specs: {
      pressure: "32.4 PSI",
      treadDepth: "6.8 mm",
      temperature: "41°C",
      rotationalSpeed: "840 RPM",
      lateralG: "0.02 g",
      camber: "-1.2°"
    },
    description: "Lightweight forged aluminum 5-spoke modular wheel fitted with ultra-high performance compound low-profile radial tire."
  },
  wheelFR: {
    id: "wheelFR",
    name: "Front Right 20\" Forged Alloy & Tire",
    nodeName: vehicleParts.wheelFR,
    system: "SUSPENSION",
    category: "Chassis & Dynamics",
    cameraTarget: [-0.75, 0.35, 0.7],
    cameraPosition: [-2.2, 0.8, 1.8],
    status: "NORMAL",
    health: 93,
    specs: {
      pressure: "32.2 PSI",
      treadDepth: "6.9 mm",
      temperature: "40°C",
      rotationalSpeed: "840 RPM",
      lateralG: "0.02 g",
      camber: "-1.2°"
    },
    description: "Right front matching wheel assembly with integrated ABS magnetic pulse encoder ring."
  },
  wheelRL: {
    id: "wheelRL",
    name: "Rear Left High-Traction Drive Wheel",
    nodeName: vehicleParts.wheelRL,
    system: "SUSPENSION",
    category: "Chassis & Dynamics",
    cameraTarget: [0.75, 0.35, -0.65],
    cameraPosition: [2.3, 0.9, -1.8],
    status: "NORMAL",
    health: 90,
    specs: {
      pressure: "35.1 PSI",
      treadDepth: "6.2 mm",
      temperature: "44°C",
      axleTorque: "480 Nm",
      slipRatio: "1.1%",
      toeIn: "+0.15°"
    },
    description: "Rear wide-stance driven wheel hub linked to limited-slip differential drive axle."
  },
  wheelRR: {
    id: "wheelRR",
    name: "Rear Right High-Traction Drive Wheel",
    nodeName: vehicleParts.wheelRR,
    system: "SUSPENSION",
    category: "Chassis & Dynamics",
    cameraTarget: [-0.75, 0.35, -0.65],
    cameraPosition: [-2.3, 0.9, -1.8],
    status: "NORMAL",
    health: 90,
    specs: {
      pressure: "35.0 PSI",
      treadDepth: "6.1 mm",
      temperature: "45°C",
      axleTorque: "480 Nm",
      slipRatio: "1.1%",
      toeIn: "+0.15°"
    },
    description: "Rear driven wheel hub assembly engineered for linear longitudinal acceleration grip."
  },
  hood: {
    id: "hood",
    name: "Aerodynamic Functional Hood & Cowl",
    nodeName: vehicleParts.hood,
    system: "COOLING",
    category: "Aerodynamics & Thermal",
    cameraTarget: [0, 0.8, 0.7],
    cameraPosition: [0, 2.2, 2.4],
    status: "NORMAL",
    health: 88,
    specs: {
      coolantTemp: "88°C",
      airflowRate: "420 CFM",
      underhoodPressure: "-0.4 kPa",
      ambientIntake: "28°C",
      heatExchangerDelta: "-18°C",
      fanRPM: "1,800 RPM"
    },
    description: "Dual ram-air induction hood scoop channeling ambient ram pressure directly into cooling radiators and carburetor air cleaner plenum."
  },
  exhaust: {
    id: "exhaust",
    name: "Dual Tuned Performance Exhaust System",
    nodeName: vehicleParts.exhaust,
    system: "EXHAUST",
    category: "Emissions & Acoustics",
    cameraTarget: [0, 0.4, -0.9],
    cameraPosition: [0.8, 0.8, -2.4],
    status: "OPTIMAL",
    health: 95,
    specs: {
      egtTemp: "580°C",
      backpressure: "2.4 PSI",
      lambdaRatio: "1.01",
      catalystEfficiency: "98.4%",
      acousticDecibels: "86 dB",
      flowVelocity: "38 m/s"
    },
    description: "Mandrel-bent stainless steel dual 3-inch tuned exhaust runners with high-flow catalyst matrix and acoustic resonators."
  },
  doorLeft: {
    id: "doorLeft",
    name: "Left Structural Cockpit Door Assembly",
    nodeName: vehicleParts.doorLeft,
    system: "BODY",
    category: "Structure & Safety",
    cameraTarget: [0.75, 0.6, 0.0],
    cameraPosition: [2.5, 1.2, 0.4],
    status: "NORMAL",
    health: 98,
    specs: {
      latchEngagement: "100%",
      sealIntegrity: "OPTIMAL",
      windowActuator: "12.4V",
      intrusionBeamYield: "1,200 MPa"
    },
    description: "Side-impact reinforced cockpit door featuring dual inner intrusion beams and frameless tempered glass guide system."
  },
  doorRight: {
    id: "doorRight",
    name: "Right Structural Cockpit Door Assembly",
    nodeName: vehicleParts.doorRight,
    system: "BODY",
    category: "Structure & Safety",
    cameraTarget: [-0.75, 0.6, 0.0],
    cameraPosition: [-2.5, 1.2, 0.4],
    status: "NORMAL",
    health: 98,
    specs: {
      latchEngagement: "100%",
      sealIntegrity: "OPTIMAL",
      windowActuator: "12.4V",
      intrusionBeamYield: "1,200 MPa"
    },
    description: "Passenger side impact reinforced door with precision acoustic insulation barriers."
  },
  spoiler: {
    id: "spoiler",
    name: "Rear Downforce Aerodynamic Wing",
    nodeName: vehicleParts.spoiler,
    system: "BODY",
    category: "Aerodynamics",
    cameraTarget: [0, 0.9, -1.0],
    cameraPosition: [0.0, 1.8, -2.5],
    status: "OPTIMAL",
    health: 99,
    specs: {
      downforceAt120kmh: "680 N",
      dragCoefficient: "0.33 Cd",
      pitchMoment: "-0.04",
      carbonPultrusion: "3K Weave"
    },
    description: "Aerodynamically profiled rear decklid spoiler providing targeted high-speed axle downforce stabilization."
  },
  shifter: {
    id: "shifter",
    name: "Manual Transmission & Pistol Grip Shifter",
    nodeName: vehicleParts.shifter,
    system: "ELECTRICAL",
    category: "Drivetrain & Control",
    cameraTarget: [0.2, 0.5, 0.2],
    cameraPosition: [0.9, 1.4, 0.9],
    status: "NORMAL",
    health: 94,
    specs: {
      gearPosition: "N / 1ST",
      clutchEngagement: "100%",
      fluidTemp: "78°C",
      canBusStatus: "SYNCED",
      busVoltage: "14.2V",
      ecuHeartbeat: "10 ms"
    },
    description: "H-pattern 4-speed heavy duty transmission link with Hurst pistol-grip direct linkage and hall-effect neutral safety interlock."
  }
};

/**
 * High level digital twin subsystem list
 */
export const digitalTwinSystems = [
  {
    id: "POWERTRAIN",
    name: "POWERTRAIN",
    icon: "Activity",
    health: 96,
    status: "OPTIMAL",
    partIds: ["engine"],
    primaryNode: vehicleParts.engine,
    summary: "7.0L V8 combustion chamber, crankshaft harmonics, fuel induction."
  },
  {
    id: "BRAKING",
    name: "BRAKING",
    icon: "ShieldAlert",
    health: 91,
    status: "NORMAL",
    partIds: ["calipers"],
    primaryNode: vehicleParts.calipers,
    summary: "Hydraulic 4-piston calipers, ventilated rotors, ABS pressure split."
  },
  {
    id: "COOLING",
    name: "COOLING",
    icon: "Thermometer",
    health: 88,
    status: "NORMAL",
    partIds: ["hood"],
    primaryNode: vehicleParts.hood,
    summary: "Ram-air plenum, multi-row radiator, thermodynamic delta exchange."
  },
  {
    id: "ELECTRICAL",
    name: "ELECTRICAL",
    icon: "Zap",
    health: 94,
    status: "NORMAL",
    partIds: ["shifter"],
    primaryNode: vehicleParts.shifter,
    summary: "CAN-FD primary bus, 14.2V alternator regulated rail, starter solenoid."
  },
  {
    id: "EXHAUST",
    name: "EXHAUST",
    icon: "Wind",
    health: 95,
    status: "OPTIMAL",
    partIds: ["exhaust"],
    primaryNode: vehicleParts.exhaust,
    summary: "Dual 3-inch tuned runners, lambda sensor arrays, catalyst filtration."
  },
  {
    id: "SUSPENSION",
    name: "SUSPENSION",
    icon: "Disc",
    health: 90,
    status: "NORMAL",
    partIds: ["wheelFL", "wheelFR", "wheelRL", "wheelRR"],
    primaryNode: vehicleParts.wheelFL,
    summary: "Independent double wishbone, coilover dampers, tire pressure telemetry."
  }
];
