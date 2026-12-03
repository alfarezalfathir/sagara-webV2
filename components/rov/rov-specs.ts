import type { RovFocusTarget } from "@/lib/types";

export interface RovFocusSpec {
  id: RovFocusTarget;
  code: string;
  label: string;
  title: string;
  description: string;
  cameraPos: [number, number, number];
  target: [number, number, number];
  hotspotPos?: [number, number, number];
  specs: Array<{ label: string; value: string }>;
}

export const ROV_FOCUS_SPECS: Record<RovFocusTarget, RovFocusSpec> = {
  overview: {
    id: "overview",
    code: "SYS-00",
    label: "Overview",
    title: "Sagara ROV — Twin-Pontoon 6-DOF Architecture",
    description:
      "Desain autentik Sagara Itenas dengan twin buoyancy pontoons oranye di sisi atas, silinder elektronik akrilik sentral, rangka samping carbon-anodized, dan lengan manipulator memanjang di haluan.",
    cameraPos: [3.25, 1.55, 3.35],
    target: [0, 0.0, 0.15],
    specs: [
      { label: "Max Depth", value: "100M (11 ATM)" },
      { label: "Propulsion", value: "6x Vectored Thrusters" },
      { label: "Frame", value: "Carbon / Al-6061" },
    ],
  },
  dome: {
    id: "dome",
    code: "OPT-01",
    label: "Optical Dome",
    title: "Central Acrylic Cylinder & Front Dome",
    description:
      "Tabung tekanan transparan yang terekspos di antara dua pontoon apung, dilengkapi kubah akrilik hemisferis, cincin segel presisi, dan modul kamera wide-angle low-light.",
    cameraPos: [0.48, 0.42, 2.25],
    target: [0, 0.16, 0.56],
    hotspotPos: [0, 0.2, 0.72],
    specs: [
      { label: "Enclosure", value: "Cast Acrylic Dome" },
      { label: "Vision", value: "HD Wide-Angle" },
      { label: "Sealing", value: "Dual O-Ring" },
    ],
  },
  buoyancy: {
    id: "buoyancy",
    code: "HUL-02",
    label: "Twin Pontoons",
    title: "Twin Split Syntactic Foam Pontoons",
    description:
      "Sepasang blok apung oranye kembar yang menjaga kestabilan roll-pitch secara pasif sekaligus melindungi silinder elektronik utama dan memuat stiker identitas Itenas × Sagara.",
    cameraPos: [1.9, 1.75, 1.65],
    target: [0.42, 0.34, 0],
    hotspotPos: [0.46, 0.46, 0.15],
    specs: [
      { label: "Layout", value: "Split Twin Pod" },
      { label: "Ballast", value: "Lower Orange Skids" },
      { label: "Trim", value: "+0.8 N Positive" },
    ],
  },
  thrusters: {
    id: "thrusters",
    code: "PRP-03",
    label: "6-DOF Thrusters",
    title: "Shrouded Vectored BLDC Propulsion",
    description:
      "Enam unit thruster berselubung nozzle (4 horizontal vektor & 2 vertikal) di bagian dalam dan buritan rangka untuk manuver 6-DOF presisi di bawah arus kolam maupun laut.",
    cameraPos: [-2.45, 0.65, -2.05],
    target: [-0.42, -0.04, -0.25],
    hotspotPos: [-0.52, -0.05, -0.42],
    specs: [
      { label: "Thrust", value: "5.2 kgf / unit" },
      { label: "Blades", value: "High-Pitch 3/4-Blade" },
      { label: "Control", value: "400 Hz PID" },
    ],
  },
  manipulator: {
    id: "manipulator",
    code: "ARM-04",
    label: "Manipulator",
    title: "Extended Bow Dual-Jaw Manipulator",
    description:
      "Lengan manipulator memanjang di bagian bawah haluan dengan mekanisme penjepit dua rahang berwarna oranye untuk mengambil objek misi, memutar katup, dan inspeksi dekat.",
    cameraPos: [1.55, -0.1, 2.55],
    target: [0, -0.32, 1.05],
    hotspotPos: [0, -0.28, 1.25],
    specs: [
      { label: "Reach", value: "520 mm Forward" },
      { label: "Gripper", value: "2-Jaw Articulated" },
      { label: "Actuator", value: "Waterproof Servo" },
    ],
  },
};
