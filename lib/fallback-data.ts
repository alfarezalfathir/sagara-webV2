import type { HeroContent, Vehicle, TeamMember, GalleryPost } from "./types";

export const DEFAULT_HERO_CONTENT: HeroContent = {
  badge: "ITENAS BANDUNG // UNDERWATER ROBOTICS UNIT",
  title: "SAGARA ITENAS",
  subtitle: "Deep-Sea Remotely Operated Vehicle Engineering & Marine Telemetry",
  description:
    "Tim riset dan rekayasa wahana robotika bawah air Institut Teknologi Nasional Bandung. Merancang ROV kelas observasi 6-DOF berpresisi tinggi untuk inspeksi struktur maritim, pemetaan sonar, dan kompetisi robotika bawah air.",
  ctaPrimaryLabel: "Inspect 3D ROV",
  ctaSecondaryLabel: "Explore Fleet Index",
};

export const FALLBACK_VEHICLES: Vehicle[] = [
  {
    id: "veh-sagara-mk2",
    code: "ROV-01",
    name: "SAGARA MK-II",
    year: "2025",
    depthRating: "100M",
    status: "ACTIVE",
    weight: "18.4 KG",
    thrusters: "6x Vectored BLDC",
    dimensions: "540 x 420 x 340 mm",
    description:
      "Wahana generasi kedua dengan rangka terbuka aluminium 6061 anodized, kubah optik akrilik bertekanan, 6 thruster vektor untuk kendali 6-DOF penuh, serta manipulator dua jari untuk misi pengambilan sampel.",
  },
  {
    id: "veh-sagara-mk1",
    code: "ROV-02",
    name: "SAGARA MK-I",
    year: "2024",
    depthRating: "50M",
    status: "STANDBY",
    weight: "14.2 KG",
    thrusters: "4x Horizontal + 2x Vertical",
    dimensions: "480 x 380 x 310 mm",
    description:
      "Platform pengujian awal sistem kontrol PID kedalaman, kamera stereo low-light, serta modul komunikasi tether Ethernet berkecepatan tinggi untuk manuver kolam dan perairan dangkal.",
  },
  {
    id: "veh-baruna-proto",
    code: "ROV-03",
    name: "BARUNA PROTO",
    year: "2023",
    depthRating: "30M",
    status: "ARCHIVED",
    weight: "11.8 KG",
    thrusters: "4x Basic Thruster",
    dimensions: "420 x 340 x 280 mm",
    description:
      "Purwarupa pertama Sagara Itenas berbasis rangka PVC-komposit yang memvalidasi waterproofing enclosure, distribusi daya baterai LiPo/tether, dan kontrol permukaan dasar.",
  },
];

export const FALLBACK_TEAM_MEMBERS: TeamMember[] = [
  {
    id: "tm-01",
    name: "Raka Pratama Wijaya",
    role: "Team Leader & Systems Architect",
    division: "Management & Operations",
    batch: "2022",
    major: "Teknik Mesin",
  },
  {
    id: "tm-02",
    name: "Nadia Kusuma Putri",
    role: "Lead Hull & Buoyancy Engineer",
    division: "Mechanical & Hull",
    batch: "2022",
    major: "Teknik Mesin",
  },
  {
    id: "tm-03",
    name: "Dimas Aditya Nugroho",
    role: "Manipulator & CAD Specialist",
    division: "Mechanical & Hull",
    batch: "2023",
    major: "Teknik Mesin",
  },
  {
    id: "tm-04",
    name: "Fajar Ramadhan",
    role: "Power Distribution & ESC Lead",
    division: "Electrical & Control",
    batch: "2022",
    major: "Teknik Elektro",
  },
  {
    id: "tm-05",
    name: "Siti Aisyah Rahma",
    role: "Embedded Telemetry & PCB Designer",
    division: "Electrical & Control",
    batch: "2023",
    major: "Teknik Elektro",
  },
  {
    id: "tm-06",
    name: "Bagas Mahendra",
    role: "6-DOF Flight Control & PID Lead",
    division: "Software & Vision",
    batch: "2022",
    major: "Informatika",
  },
  {
    id: "tm-07",
    name: "Clarissa Aurelia Tan",
    role: "Underwater Computer Vision",
    division: "Software & Vision",
    batch: "2023",
    major: "Informatika",
  },
  {
    id: "tm-08",
    name: "Hafiz Al-Faruq",
    role: "Mission Pilot & Tether Ops",
    division: "Management & Operations",
    batch: "2023",
    major: "Teknik Elektro",
  },
];

export const FALLBACK_GALLERY_POSTS: GalleryPost[] = [
  {
    id: "gal-01",
    title: "Sagara MK-II Underwater Competition Deployment",
    category: "Competition",
    caption:
      "Uji manuver presisi SAGARA MK-II pada misi inspeksi pipa bawah air dan pengenalan target visual.",
    imageUrl: "/images/gallery-competition.svg",
    createdAt: "2025-09-14T08:00:00Z",
  },
  {
    id: "gal-02",
    title: "6-DOF Vectored Thruster Calibration",
    category: "Pool Test",
    caption:
      "Kalibrasi kestabilan roll-pitch-yaw dan penyeimbangan syntactic foam pada kolam uji kedalaman 5 meter.",
    imageUrl: "/images/gallery-pooltest.svg",
    createdAt: "2025-08-22T10:30:00Z",
  },
  {
    id: "gal-03",
    title: "Aluminum 6061 Chassis & Acrylic Dome Machining",
    category: "Fabrication",
    caption:
      "Proses manufaktur rangka CNC dan pengujian tekanan hidrostatis housing elektronik utama.",
    imageUrl: "/images/gallery-fabrication.svg",
    createdAt: "2025-07-11T14:15:00Z",
  },
  {
    id: "gal-04",
    title: "Sagara Itenas Engineering Squad",
    category: "Team",
    caption:
      "Kolaborasi lintas jurusan Teknik Mesin, Teknik Elektro, dan Informatika Institut Teknologi Nasional Bandung.",
    imageUrl: "/images/gallery-team.svg",
    createdAt: "2025-06-03T09:00:00Z",
  },
];

