import type { RovFocusTarget } from "@/lib/types";

export interface RovFocusSpec {
  id: RovFocusTarget;
  code: string;
  label: string;
  title: string;
  description: string;
  cameraPos: [number, number, number];
  target: [number, number, number];
  specs: Array<{ label: string; value: string }>;
}

export const ROV_FOCUS_SPECS: Record<RovFocusTarget, RovFocusSpec> = {
  overview: {
    id: "overview",
    code: "SYS-00",
    label: "Overview",
    title: "SAGARA MK-II // 6-DOF Observation ROV",
    description:
      "Arsitektur open-frame modular dengan pusat apung syntactic foam (#FF5A1F) di bagian atas dan pusat massa baterai/aktuator di bawah untuk kestabilan pasif di arus laut.",
    cameraPos: [3.2, 1.8, 3.6],
    target: [0, 0.05, 0],
    specs: [
      { label: "Max Depth", value: "100M (11 ATM)" },
      { label: "Propulsion", value: "6x Vectored BLDC" },
      { label: "Tether", value: "300m Neutrally Buoyant" },
    ],
  },
  dome: {
    id: "dome",
    code: "OPT-01",
    label: "Optical Dome",
    title: "Pressurized Acrylic Dome & Low-Light Vision",
    description:
      "Kubah akrilik hemisferis bertekanan dengan kamera wide-angle HD 1080p, cincin telemetry cyan, serta sepasang lampu sorot LED subsea 3000 lumens.",
    cameraPos: [0.35, 0.35, 2.25],
    target: [0, 0.02, 0.72],
    specs: [
      { label: "Enclosure", value: "Cast Acrylic 12mm" },
      { label: "Illumination", value: "2x 1500 lm LED" },
      { label: "Vision", value: "OpenCV / AprilTag" },
    ],
  },
  thrusters: {
    id: "thrusters",
    code: "PRP-02",
    label: "6-DOF Thrusters",
    title: "6-Axis Vectored Brushless Propulsion",
    description:
      "Empat thruster horizontal bersudut 45° untuk gerak surge, sway, dan yaw presisi, ditambah dua thruster vertikal untuk depth-hold dan kontrol pitch.",
    cameraPos: [-2.6, 0.9, -1.9],
    target: [-0.55, 0.0, -0.35],
    specs: [
      { label: "Thrust Output", value: "5.2 kgf / unit" },
      { label: "Control Loop", value: "400 Hz PID" },
      { label: "Shroud", value: "Kort Nozzle" },
    ],
  },
  buoyancy: {
    id: "buoyancy",
    code: "HUL-03",
    label: "Buoyancy Hull",
    title: "High-Visibility Syntactic Foam Hull",
    description:
      "Blok apung komposit oranye berdensitas rendah (#FF5A1F) yang memberikan daya apung positif terkontrol dan visibilitas tinggi saat recovery permukaan.",
    cameraPos: [1.85, 2.05, 1.45],
    target: [0, 0.42, 0],
    specs: [
      { label: "Material", value: "Syntactic Foam PU" },
      { label: "Chassis", value: "Anodized Al-6061" },
      { label: "Net Buoyancy", value: "+0.8 N Trim" },
    ],
  },
  manipulator: {
    id: "manipulator",
    code: "ARM-04",
    label: "Manipulator",
    title: "Dual-Jaw Subsea Sample Gripper",
    description:
      "Lengan manipulator dua jari beraktuator torsi tinggi di sisi bawah haluan untuk pengambilan sampel biologis, pembukaan katup, dan tugas intervensi.",
    cameraPos: [1.35, -0.35, 2.2],
    target: [0, -0.36, 0.88],
    specs: [
      { label: "Grip Force", value: "45 N Peak" },
      { label: "Jaw Opening", value: "95 mm" },
      { label: "Actuation", value: "Waterproof Servo" },
    ],
  },
};

