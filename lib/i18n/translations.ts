import type { RovFocusTarget } from "@/lib/types";

export type Locale = "en" | "id";

export interface SiteCopy {
  nav: {
    depthAriaLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    garageDescriptions: [string, string, string];
    activitiesDescriptions: [string, string, string, string, string];
  };
  footer: {
    contactUs: string;
    navigation: string;
    stayUpToDate: string;
    socialDesc: string;
    institution: string;
    copyright: string;
  };
  home: {
    heroTagline: string;
    scrollToDive: string;
    welcomeEyebrow: string;
    welcomeLine1: string;
    welcomeLine2: string;
    welcomeP1: string;
    welcomeP2: string;
    welcomeCta: string;
    mainResearch: string;
    depth: string;
    propulsion: string;
    weight: string;
    fleet: string;
    unitLabel: string;
    model3d: string;
    allFleet: string;
    galleryTitle: string;
    galleryArchiveTag: string;
    allActivities: string;
    portalEyebrowPrefix: string;
    portalPhotoUnit: string;
    portalTitleLead: string;
    portalTitleItalic: string;
    portalCue: string;
    emptyCategory: string;
    closeLightbox: string;
    teamEyebrow: string;
    teamTitleLead: string;
    teamTitleItalic: string;
    membersMetric: string;
    vehiclesMetric: string;
    logsMetric: string;
    divisionScopes: Record<string, string>;
    defaultDivisionScope: string;
    memberUnit: string;
    partnerEyebrow: string;
    partnerTitle1: string;
    partnerTitleItalic: string;
    partnerTitle2: string;
    partnerDesc: string;
    partnerCta: string;
    networkLabel: string;
    slotsUnit: string;
    openSlotRole: string;
    openSlotName: string;
    collabScopes: Array<{ title: string; detail: string }>;
  };
  about: {
    opening: {
      eyebrow: string;
      titleLead: string;
      titleItalic: string;
      description: string;
      metaLeftLabel: string;
      metaLeftValue: string;
      metaCenterLabel: string;
      metaCenterValue: string;
      scrollLabel: string;
      scrollAction: string;
    };
    philosophy: {
      originEyebrow: string;
      originTitleLead: string;
      originTitleItalic: string;
      originBody: string;
      etymologyLabel: string;
      etymologyValue: string;
      characterLabel: string;
      characterValue: string;
      paletteLabel: string;
      turtleLabel: string;
      turtleTag: string;
      turtleDesc: string;
      pillarsLabel: string;
      pillars: Array<{ num: string; title: string; desc: string }>;
      pillarsFooter: string;
      visionLabel: string;
      visionQuote: string;
      coreValuesLabel: string;
      coreValues: Array<{ label: string; detail: string }>;
      coreValuesFooter: string;
      missionsLabel: string;
      missions: string[];
      fieldOpsLabel: string;
      progressFullLabel: string;
      progressShortLabel: string;
    };
  };
  garage: {
    opening: {
      eyebrow: string;
      titleLead: string;
      titleItalic: string;
      description: string;
      metaLeftLabel: string;
      metaCenterLabel: string;
      scrollLabel: string;
      scrollAction: string;
    };
    dock: {
      card1Tag: string;
      card1TitleLead: string;
      card1TitleItalic: string;
      card1Desc: string;
      card1Cta: string;
      card2Tag: string;
      card2UnitSuffix: string;
      card2TitleLead: string;
      card2TitleItalic: string;
      card2DescPrefix: string;
      card2Cta: string;
      pipelineLabel: string;
      pipelineStageCount: string;
      stages: Array<{ code: string; title: string; detail: string }>;
    };
    rov3d: {
      eyebrow: string;
      titleLead: string;
      titleItalic: string;
      description: string;
      metaLeftLabel: string;
      metaLeftValue: string;
      metaCenterLabel: string;
      metaCenterValue: string;
      scrollLabel: string;
      scrollAction: string;
    };
    rovViewer: {
      componentsLabel: string;
      standbyText: string;
      boostOn: string;
      boostOff: string;
      orbit: string;
      resetTitle: string;
      resetAria: string;
      dragHint: string;
      descriptions: Record<
        RovFocusTarget,
        { title: string; description: string }
      >;
    };
    fleet: {
      eyebrow: string;
      titleLead: string;
      titleItalic: string;
      description: string;
      metaLeftLabel: string;
      metaLeftSuffix: string;
      metaCenterLabel: string;
      scrollLabel: string;
      scrollAction: string;
      ledgerHeading: string;
      unitSuffix: string;
      weightLabel: string;
      propulsionLabel: string;
      dimensionsLabel: string;
    };
  };
  team: {
    opening: {
      eyebrow: string;
      titleLead: string;
      titleItalic: string;
      description: string;
      metaLeftLabel: string;
      metaLeftSuffix: string;
      metaCenterLabel: string;
      metaCenterSuffix: string;
      scrollLabel: string;
      scrollAction: string;
    };
    filterLabel: string;
    memberUnit: string;
  };
  activities: {
    opening: {
      eyebrow: string;
      titleLead: string;
      titleItalic: string;
      description: string;
      metaLeftLabel: string;
      metaLeftSuffix: string;
      metaCenterLabel: string;
      metaCenterValue: string;
      scrollLabel: string;
      scrollAction: string;
    };
    tracks: Array<{
      code: string;
      tag: string;
      title: string;
      desc: string;
      category: string;
    }>;
    docUnit: string;
    emptyPrefix: string;
    showAll: string;
    loading: string;
    closeLightbox: string;
  };
  contact: {
    opening: {
      eyebrow: string;
      titleLead: string;
      titleItalic: string;
      description: string;
      metaLeftLabel: string;
      metaLeftValue: string;
      metaCenterLabel: string;
      metaCenterValue: string;
      scrollLabel: string;
      scrollAction: string;
    };
    labLabel: string;
    emailLabel: string;
    socialLabel: string;
    formHeader: string;
    topicLabel: string;
    topics: Array<{ value: string; label: string }>;
    nameLabel: string;
    namePlaceholder: string;
    emailInputLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    savedEyebrow: string;
    savedBodyStart: string;
    savedBodyEnd: string;
    fallbackNote: string;
    readyEyebrow: string;
    thankYouPrefix: string;
    readyBodyStart: string;
    readyBodyEnd: string;
    sendEmailBtn: string;
    openEmailOptionalBtn: string;
    newMsgBtn: string;
    loading: string;
  };
  sponsor: {
    opening: {
      eyebrow: string;
      titleLead: string;
      titleItalic: string;
      description: string;
      metaLeftLabel: string;
      metaLeftValue: string;
      metaCenterLabel: string;
      metaCenterValue: string;
      scrollLabel: string;
      scrollAction: string;
    };
    impacts: Array<{ label: string; value: string; desc: string }>;
    tiers: Array<{
      code: string;
      tier: string;
      tag: string;
      focus: string;
      benefits: string[];
    }>;
    partnerWallLabel: string;
    openSlotLabel: string;
    openSlotCta: string;
    visitWebsite: string;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaBtn: string;
  };
}

export const TRANSLATIONS: Record<Locale, SiteCopy> = {
  en: {
    nav: {
      depthAriaLabel: "Scroll depth meter",
      openMenuLabel: "Open menu",
      closeMenuLabel: "Close menu",
      garageDescriptions: [
        "ROV engineering and underwater robotics research hub",
        "Interactive 3D vehicle and subsystem inspection",
        "Technical specifications and ROV fleet archive",
      ],
      activitiesDescriptions: [
        "All field operations and research logs",
        "Interactive 3D DIVE gallery on the home page",
        "Underwater robotics competition missions",
        "Stability trials, calibration, and thruster tuning",
        "Frame machining, acrylic dome, and PCB integration",
      ],
    },
    footer: {
      contactUs: "Contact Us",
      navigation: "Navigation",
      stayUpToDate: "Follow Us",
      socialDesc:
        "Follow our latest ROV builds, pool trials, and competition logs.",
      institution: "INSTITUT TEKNOLOGI NASIONAL BANDUNG",
      copyright: "© 2026 SAGARA ITENAS ROV TEAM",
    },
    home: {
      heroTagline: "Exploring the Depths, Building the Future",
      scrollToDive: "Scroll to Dive",
      welcomeEyebrow: "Underwater Robotics Research Team · Itenas Bandung",
      welcomeLine1: "Welcome to",
      welcomeLine2: "Sagara Itenas",
      welcomeP1:
        "An official underwater robotics (Remotely Operated Vehicle) research team from Institut Teknologi Nasional Bandung uniting marine mechanics, control electronics, and computer vision.",
      welcomeP2:
        "Guided by Depth, Solidarity, and Innovation, we engineer high-precision 6-DOF underwater vehicles to tackle national maritime exploration and robotics competitions.",
      welcomeCta: "Explore History & Philosophy",
      mainResearch: "Main Research",
      depth: "Depth Rating",
      propulsion: "Propulsion",
      weight: "Weight",
      fleet: "Fleet",
      unitLabel: "Units",
      model3d: "3D Model",
      allFleet: "All Vehicles",
      galleryTitle: "Mission Gallery",
      galleryArchiveTag: "· Field Archive",
      allActivities: "All Activities",
      portalEyebrowPrefix: "Archive & Documentation",
      portalPhotoUnit: "Photos",
      portalTitleLead: "Activities &",
      portalTitleItalic: "Mission Gallery",
      portalCue:
        "Scroll to dive through research logs, pool trials & competitions",
      emptyCategory: "NO DOCUMENTATION AVAILABLE IN THIS CATEGORY.",
      closeLightbox: "Close lightbox",
      teamEyebrow: "Our Team — Multidisciplinary Itenas",
      teamTitleLead: "Four Divisions,",
      teamTitleItalic: "One Current",
      membersMetric: "Team Members",
      vehiclesMetric: "ROV Units",
      logsMetric: "Mission Logs",
      divisionScopes: {
        "Mechanical & Hull":
          "Aluminum frame engineering, twin buoyancy pontoons, waterproof seals, and manipulator arms.",
        "Electrical & Control":
          "Battery power distribution, ESC thruster integration, PCB design, and pressure telemetry sensors.",
        "Software & Vision":
          "6-DOF PID flight control algorithms, low-latency tether telemetry, and underwater object vision.",
        "Management & Operations":
          "Mission navigation, pool trial safety, competition logistics, and external partnerships.",
      },
      defaultDivisionScope:
        "Technical collaboration and operational support for the Sagara Itenas team.",
      memberUnit: "Members",
      partnerEyebrow: "Partnership & Sponsorship · 2026",
      partnerTitle1: "Dive",
      partnerTitleItalic: "Deeper Together",
      partnerTitle2: "With Sagara.",
      partnerDesc:
        "Open for research sponsorship, marine hardware support, and industry collaboration with the ROV Team of Institut Teknologi Nasional Bandung.",
      partnerCta: "Become a Sponsor",
      networkLabel: "Network & Support",
      slotsUnit: "Slots",
      openSlotRole: "2026 Partnership",
      openSlotName: "OPEN SPONSOR SLOT",
      collabScopes: [
        {
          title: "Research Funding",
          detail:
            "Support 6-DOF vehicle development and national competition readiness.",
        },
        {
          title: "Components & Hardware",
          detail:
            "Thrusters, marine sensors, actuators, and precision frame fabrication.",
        },
        {
          title: "Academic Collaboration",
          detail:
            "Applied multidisciplinary engineering research with ITENAS Bandung.",
        },
      ],
    },
    about: {
      opening: {
        eyebrow: "About Us — Sagara Itenas ROV Team",
        titleLead: "Inside",
        titleItalic: "Sagara Itenas",
        description:
          "Underwater robotics (Remotely Operated Vehicle) research and engineering unit at Institut Teknologi Nasional Bandung combining marine mechanics, control electronics, and computer vision.",
        metaLeftLabel: "Institution",
        metaLeftValue: "Institut Teknologi Nasional Bandung",
        metaCenterLabel: "Engineering Focus",
        metaCenterValue: "6-DOF ROV, Control & Underwater Vision",
        scrollLabel: "Philosophy Monograph",
        scrollAction: "Scroll to Dive",
      },
      philosophy: {
        originEyebrow: "Origin & Official Palette",
        originTitleLead: "“Segara” —",
        originTitleItalic: "Ocean of Knowledge",
        originBody:
          "Derived from Old Javanese meaning the vast ocean. Like currents that continuously flow, adapt, and shape the depths, Sagara Itenas pushes the boundaries of underwater robotics and marine engineering.",
        etymologyLabel: "Etymology",
        etymologyValue: "Segara — Old Javanese word meaning the vast ocean.",
        characterLabel: "Team Character",
        characterValue:
          "Adaptive, precise, and collaborative in extreme environments.",
        paletteLabel: "Sagara Color System",
        turtleLabel: "Sea Turtle Emblem",
        turtleTag: "Geometric",
        turtleDesc:
          "The sea turtle is a high-precision natural ocean navigator — merged with PCB circuit traces and engineering gears to represent ITENAS Bandung resilience.",
        pillarsLabel: "Three Philosophical Pillars",
        pillars: [
          {
            num: "01",
            title: "Depth",
            desc: "Diving into knowledge without limits down to the deepest engineering roots.",
          },
          {
            num: "02",
            title: "Solidarity",
            desc: "Moving together like a single unbroken ocean current.",
          },
          {
            num: "03",
            title: "Innovation",
            desc: "Engineering uncharted technological solutions beneath the surface.",
          },
        ],
        pillarsFooter: "Beyond Limits, Into the Depths",
        visionLabel: "Team Vision",
        visionQuote:
          "“To become a leading ROV research team carrying ITENAS to national and international stages, driven by boundless exploration and grounded local ingenuity.”",
        coreValuesLabel: "Four Core Values",
        coreValues: [
          {
            label: "Integrity",
            detail:
              "Working with honesty and accountability across every engineering sprint and competition.",
          },
          {
            label: "Courage",
            detail:
              "Confronting complex, unpredictable subsea engineering challenges head-on.",
          },
          {
            label: "Perseverance",
            detail:
              "Relentless iteration through fabrication, pressure testing, and refinement.",
          },
          {
            label: "Unity",
            detail:
              "Valuing every discipline, knowing true ROVs are built by many hands working as one.",
          },
        ],
        coreValuesFooter: "MARITIME ENGINEERING INTEGRITY",
        missionsLabel: "Four Strategic Missions",
        missions: [
          "Develop reliable, innovative, and competitive ROV platforms grounded in scientific research.",
          "Cultivate skilled, principled engineers driven by maritime curiosity.",
          "Deliver tangible contributions to underwater technology and national pride.",
          "Build active collaborations with academic institutions, marine industries, and robotics communities.",
        ],
        fieldOpsLabel: "Field Deployment",
        progressFullLabel: "Sagara Philosophy",
        progressShortLabel: "Philosophy",
      },
    },
    garage: {
      opening: {
        eyebrow: "Garage — ROV Engineering Center",
        titleLead: "Laboratory &",
        titleItalic: "ROV Fleet",
        description:
          "Mechanical design hub, 6-DOF control systems, and underwater vehicle archive engineered by the Sagara Itenas Bandung team.",
        metaLeftLabel: "Active Platform",
        metaCenterLabel: "Propulsion",
        scrollLabel: "Explore Dock",
        scrollAction: "Scroll to Open Dock",
      },
      dock: {
        card1Tag: "01 / Interactive Visualization",
        card1TitleLead: "3D ROV",
        card1TitleItalic: "Digital Twin",
        card1Desc:
          "Orbit the twin-pontoon Sagara ROV 3D model directly in real time, toggle thruster boost, and inspect the optical dome and manipulator.",
        card1Cta: "Open 3D Model",
        card2Tag: "02 / Technical Archive",
        card2UnitSuffix: "Units",
        card2TitleLead: "ROV",
        card2TitleItalic: "Vehicle Fleet",
        card2DescPrefix: "Full technical specifications of every generation including",
        card2Cta: "View Fleet Ledger",
        pipelineLabel: "Vehicle R&D & Integration Flow",
        pipelineStageCount: "3 Stages",
        stages: [
          {
            code: "01",
            title: "Hydrodynamics & Hull",
            detail:
              "Twin syntactic buoyancy pontoons, anodized aluminum side frames, and neutral ballast distribution for stable subsea trim.",
          },
          {
            code: "02",
            title: "Propulsion & 6-DOF Control",
            detail:
              "Six vectored BLDC thrusters driven by closed-loop PID telemetry to stabilize roll, pitch, yaw, and depth.",
          },
          {
            code: "03",
            title: "Vision & Mission Intervention",
            detail:
              "Central acrylic optical dome, low-latency tether link, and articulated bow manipulator arm for precision tasks.",
          },
        ],
      },
      rov3d: {
        eyebrow: "Garage — 3D Digital Twin",
        titleLead: "SAGARA",
        titleItalic: "Digital Twin",
        description:
          "Full 3D inspection of the twin-pontoon Sagara Itenas ROV — orbit freely, engage thruster boost, and focus the camera on each subsystem.",
        metaLeftLabel: "Architecture",
        metaLeftValue: "Twin-Pontoon 6-DOF Vectored",
        metaCenterLabel: "Interactive Controls",
        metaCenterValue: "360° Orbit & Subsystem Focus",
        scrollLabel: "Inspection Bay",
        scrollAction: "Scroll to 3D Model",
      },
      rovViewer: {
        componentsLabel: "Vehicle Subsystems",
        standbyText: "3D VIEWPORT STANDBY — SCROLL TO ACTIVATE",
        boostOn: "Boost ON",
        boostOff: "Boost",
        orbit: "Orbit",
        resetTitle: "Reset Camera",
        resetAria: "Reset 3D Camera",
        dragHint: "Drag to orbit, click hotspot pins for subsystem details",
        descriptions: {
          overview: {
            title: "Sagara ROV — Twin-Pontoon 6-DOF Architecture",
            description:
              "Signature Sagara Itenas layout pairing upper twin orange buoyancy pontoons, a central transparent acrylic electronics cylinder, carbon-anodized side frames, and an extended bow manipulator.",
          },
          dome: {
            title: "Central Acrylic Cylinder & Front Dome",
            description:
              "Exposed pressure housing nestled between the twin pontoons, fitted with a hemispherical cast acrylic dome, dual O-ring seals, and a wide-angle low-light camera.",
          },
          buoyancy: {
            title: "Twin Split Syntactic Foam Pontoons",
            description:
              "Twin upper orange buoyancy pods maintaining passive roll-pitch stability while shielding the main electronics tube and carrying Itenas × Sagara insignia.",
          },
          thrusters: {
            title: "Shrouded Vectored BLDC Propulsion",
            description:
              "Six nozzle-shrouded thrusters (4 vectored horizontal and 2 vertical) mounted across the internal chassis and stern for crisp 6-DOF subsea maneuvering.",
          },
          manipulator: {
            title: "Extended Bow Dual-Jaw Manipulator",
            description:
              "Forward-mounted articulated arm fitted with twin orange grippers for object retrieval, valve rotation, and close-range subsea intervention.",
          },
        },
      },
      fleet: {
        eyebrow: "Garage — Vehicle Archive",
        titleLead: "ROV",
        titleItalic: "Vehicle Fleet",
        description:
          "Engineering ledger of every underwater vehicle generation built by Sagara Itenas Bandung, complete with depth rating, propulsion, and dimensions.",
        metaLeftLabel: "Fleet Size",
        metaLeftSuffix: "Recorded Units",
        metaCenterLabel: "Primary Depth Rating",
        scrollLabel: "Technical Specs",
        scrollAction: "Scroll to Fleet Ledger",
        ledgerHeading: "Vehicle Generations",
        unitSuffix: "Units",
        weightLabel: "Weight",
        propulsionLabel: "Propulsion",
        dimensionsLabel: "Dimensions",
      },
    },
    team: {
      opening: {
        eyebrow: "Our Team — Itenas Bandung",
        titleLead: "Maritime",
        titleItalic: "Engineering Squad",
        description:
          "Cross-disciplinary collaboration of Mechanical Engineering, Electrical Engineering, and Informatics students at Institut Teknologi Nasional Bandung building Sagara underwater vehicles.",
        metaLeftLabel: "Total Members",
        metaLeftSuffix: "Active Personnel",
        metaCenterLabel: "Divisions",
        metaCenterSuffix: "Specialist Units",
        scrollLabel: "Team Directory",
        scrollAction: "Scroll to View Members",
      },
      filterLabel: "Division Filter",
      memberUnit: "Members",
    },
    activities: {
      opening: {
        eyebrow: "Activities — Field & Lab Archive",
        titleLead: "Activities &",
        titleItalic: "Mission Gallery",
        description:
          "Field logs from underwater robotics competitions, pool stability trials, 6-DOF calibration, and hardware fabrication by Sagara Itenas Bandung.",
        metaLeftLabel: "Total Archive",
        metaLeftSuffix: "Entries",
        metaCenterLabel: "Core Tracks",
        metaCenterValue: "Competition, Pool Test & Fabrication",
        scrollLabel: "Photo Archive",
        scrollAction: "Scroll to Mission Logs",
      },
      tracks: [
        {
          code: "01",
          tag: "Competition",
          title: "Competitions & Arena Missions",
          desc: "National underwater robotics challenges involving subsea pipeline inspection, object recognition, and manipulator intervention.",
          category: "Competition",
        },
        {
          code: "02",
          tag: "Pool Test",
          title: "Pool Trials & 6-DOF Tuning",
          desc: "PID roll-pitch-yaw stabilization runs, waterproof seal pressure checks, and six-thruster thrust balancing.",
          category: "Pool Test",
        },
        {
          code: "03",
          tag: "Fabrication",
          title: "Fabrication & Hardware R&D",
          desc: "Anodized aluminum frame machining, 3D-printed sensor housings, custom PCB assembly, and optical dome integration.",
          category: "Fabrication",
        },
      ],
      docUnit: "Entries",
      emptyPrefix: "No documentation found for category",
      showAll: "Show All",
      loading: "Loading activities archive...",
      closeLightbox: "Close lightbox",
    },
    contact: {
      opening: {
        eyebrow: "Contact — Itenas Bandung",
        titleLead: "Contact",
        titleItalic: "Sagara Team",
        description:
          "Open for underwater robotics research discussions, industry partnerships, media inquiries, and collaboration with Institut Teknologi Nasional Bandung.",
        metaLeftLabel: "Campus",
        metaLeftValue: "Jl. PH.H. Mustofa No.23, Bandung",
        metaCenterLabel: "Lab Coordinates",
        metaCenterValue: "6.8975° S, 107.6358° E",
        scrollLabel: "Direct Channels",
        scrollAction: "Scroll to Send a Message",
      },
      labLabel: "Laboratory & Campus",
      emailLabel: "Official Team Email",
      socialLabel: "Social Channels",
      formHeader: "Send Direct Inquiry",
      topicLabel: "Topic",
      topics: [
        { value: "Riset & Kolaborasi", label: "Research & Collaboration" },
        { value: "Sponsorship", label: "Sponsorship" },
        { value: "Media & Publikasi", label: "Media & Press" },
        { value: "Join Team", label: "Join Team" },
      ],
      nameLabel: "Name / Institution",
      namePlaceholder: "Full name or organization",
      emailInputLabel: "Email Address",
      emailPlaceholder: "name@organization.com",
      messageLabel: "Message",
      messagePlaceholder:
        "Share your research plan, collaboration idea, or sponsorship inquiry...",
      submitBtn: "Send Message",
      submittingBtn: "Sending...",
      savedEyebrow: "Message Received",
      savedBodyStart: "Your inquiry regarding",
      savedBodyEnd:
        "has been recorded in the Sagara Itenas inbox. Our team will respond to your email shortly.",
      fallbackNote:
        "Direct database delivery is temporarily unavailable — please send directly via your email client below.",
      readyEyebrow: "Message Ready",
      thankYouPrefix: "Thank you,",
      readyBodyStart: "Your message summary for",
      readyBodyEnd:
        "has been prepared. Click below to send it directly through your email application.",
      sendEmailBtn: "Open Email Client",
      openEmailOptionalBtn: "Also Open Email App",
      newMsgBtn: "Write Another",
      loading: "Loading contact page...",
    },
    sponsor: {
      opening: {
        eyebrow: "Sponsor & Partnership",
        titleLead: "Partner With",
        titleItalic: "Sagara Itenas",
        description:
          "Empower student-built underwater robotics innovation in Indonesia. Every partnership accelerates 6-DOF ROV development, marine sensing, and national competition readiness.",
        metaLeftLabel: "Depth Target",
        metaLeftValue: "100m Depth Rating ROV",
        metaCenterLabel: "Support Models",
        metaCenterValue: "Research Grants & In-Kind Hardware",
        scrollLabel: "Partnership Tiers",
        scrollAction: "Scroll to View Tiers",
      },
      impacts: [
        {
          label: "Operating Target",
          value: "100m Depth",
          desc: "Pressure resistance engineered across the hull and optical dome.",
        },
        {
          label: "Interdisciplinary",
          value: "Cross-Faculty",
          desc: "Mechanical Engineering, Electrical Engineering, and Informatics at ITENAS.",
        },
        {
          label: "Collaboration Mode",
          value: "Grant & In-Kind",
          desc: "Open for direct research funding as well as hardware component support.",
        },
      ],
      tiers: [
        {
          code: "01",
          tier: "Main Partner",
          tag: "Research & Propulsion",
          focus:
            "Primary R&D backing, frame fabrication, and propulsion systems",
          benefits: [
            "Primary logo placement on the Sagara MK-II buoyancy pontoons and team uniform",
            "Access to pool trial logs, live vehicle demonstrations, and campus showcases",
            "Joint applied technical research projects with ITENAS engineering students",
          ],
        },
        {
          code: "02",
          tier: "Technology Partner",
          tag: "Electronics & Sensors",
          focus:
            "Control electronics, subsea sensors, and onboard vision computing",
          benefits: [
            "Logo placement across digital publications and official vehicle spec profiles",
            "Technology partner credit in competition briefings and mission documentation",
            "Periodic engineering progress and pool-testing reports each season",
          ],
        },
        {
          code: "03",
          tier: "Supporting Partner",
          tag: "Operations & Logistics",
          focus:
            "Workshop operations, raw materials, and competition field logistics",
          benefits: [
            "Official recognition on the Sagara Itenas website and social media channels",
            "Partner mention during public exhibitions and campus robotics outreach",
            "Invitation to attend live pool tests and new vehicle launches",
          ],
        },
      ],
      partnerWallLabel: "Support & Partners",
      openSlotLabel: "OPEN PARTNER SLOT",
      openSlotCta: "Become a Partner",
      visitWebsite: "Visit",
      ctaEyebrow: "Partnership Proposal",
      ctaTitle: "Interested in becoming an official partner of Sagara ITENAS?",
      ctaBtn: "Propose Partnership",
    },
  },
  id: {
    nav: {
      depthAriaLabel: "Kedalaman scroll",
      openMenuLabel: "Buka menu",
      closeMenuLabel: "Tutup menu",
      garageDescriptions: [
        "Pusat riset dan rekayasa ROV Sagara",
        "Inspeksi model 3D dan komponen wahana",
        "Spesifikasi teknis dan arsip unit ROV",
      ],
      activitiesDescriptions: [
        "Semua dokumentasi riset dan lapangan",
        "Galeri interaktif 3D di halaman utama",
        "Rekam jejak misi dan kompetisi robotika",
        "Uji stabilitas, kalibrasi, dan thruster",
        "Manufaktur rangka, dome, dan elektronika",
      ],
    },
    footer: {
      contactUs: "Contact Us",
      navigation: "Navigasi",
      stayUpToDate: "Ikuti Kami",
      socialDesc:
        "Ikuti perkembangan riset ROV, uji kolam, dan dokumentasi kompetisi kami.",
      institution: "INSTITUT TEKNOLOGI NASIONAL BANDUNG",
      copyright: "© 2026 TIM ROV SAGARA ITENAS",
    },
    home: {
      heroTagline: "Menjelajah Kedalaman, Membangun Masa Depan",
      scrollToDive: "Gulir untuk Menyelam",
      welcomeEyebrow: "Tim Riset Robotika Bawah Air · Itenas Bandung",
      welcomeLine1: "Selamat Datang di",
      welcomeLine2: "Sagara Itenas",
      welcomeP1:
        "Unit riset dan pengembangan wahana robotika bawah air (Remotely Operated Vehicle) resmi dari Institut Teknologi Nasional Bandung yang memadukan mekanika kelautan, elektronika kontrol, dan visi komputer.",
      welcomeP2:
        "Berlandaskan filosofi Kedalaman, Solidaritas, dan Inovasi, kami merancang wahana 6-DOF berpresisi tinggi untuk menjawab tantangan eksplorasi dan kompetisi maritim nasional.",
      welcomeCta: "Pelajari Sejarah & Filosofi",
      mainResearch: "Riset Utama",
      depth: "Kedalaman",
      propulsion: "Propulsi",
      weight: "Bobot",
      fleet: "Armada",
      unitLabel: "Unit",
      model3d: "Model 3D",
      allFleet: "Semua Armada",
      galleryTitle: "Galeri Dokumentasi",
      galleryArchiveTag: "· Arsip Kegiatan",
      allActivities: "Semua Aktivitas",
      portalEyebrowPrefix: "Arsip & Dokumentasi",
      portalPhotoUnit: "Foto",
      portalTitleLead: "Galeri",
      portalTitleItalic: "Aktivitas & Misi",
      portalCue:
        "Gulir untuk menyelami dokumentasi riset, uji kolam & kompetisi",
      emptyCategory: "BELUM ADA DOKUMENTASI PADA KATEGORI INI.",
      closeLightbox: "Tutup lightbox",
      teamEyebrow: "Our Team — Lintas Disiplin Itenas",
      teamTitleLead: "Empat Divisi,",
      teamTitleItalic: "Satu Arah Arus",
      membersMetric: "Anggota Tim",
      vehiclesMetric: "Unit Wahana",
      logsMetric: "Arsip Misi",
      divisionScopes: {
        "Mechanical & Hull":
          "Perancangan rangka aluminium, twin buoyancy pontoons, seal kedap air, dan lengan manipulator.",
        "Electrical & Control":
          "Distribusi daya baterai, integrasi ESC thruster, desain PCB, serta sensor tekanan dan telemetri.",
        "Software & Vision":
          "Algoritma kendali 6-DOF PID, komunikasi tether latensi rendah, dan deteksi objek bawah air.",
        "Management & Operations":
          "Navigasi misi, keselamatan pengujian kolam, logistik kompetisi, dan kemitraan eksternal.",
      },
      defaultDivisionScope:
        "Kolaborasi teknis dan dukungan operasional Tim Sagara Itenas.",
      memberUnit: "Anggota",
      partnerEyebrow: "Kemitraan & Sponsor · 2026",
      partnerTitle1: "Mari Menyelam",
      partnerTitleItalic: "Lebih Dalam",
      partnerTitle2: "Bersama Sagara.",
      partnerDesc:
        "Terbuka untuk sponsor riset, dukungan komponen kelautan, dan kolaborasi industri bersama Tim ROV Institut Teknologi Nasional Bandung.",
      partnerCta: "Ajukan Sponsorship",
      networkLabel: "Jejaring & Dukungan",
      slotsUnit: "Slot",
      openSlotRole: "Kemitraan 2026",
      openSlotName: "SLOT SPONSOR TERBUKA",
      collabScopes: [
        {
          title: "Pendanaan Riset",
          detail:
            "Dukungan pengembangan wahana 6-DOF dan kesiapan kompetisi nasional.",
        },
        {
          title: "Komponen & Hardware",
          detail:
            "Thruster, sensor kelautan, aktuator, dan fabrikasi material.",
        },
        {
          title: "Kolaborasi Akademik",
          detail:
            "Riset terapan lintas disiplin bersama mahasiswa ITENAS Bandung.",
        },
      ],
    },
    about: {
      opening: {
        eyebrow: "Tentang Kami — Tim ROV Sagara Itenas Bandung",
        titleLead: "Mengenal",
        titleItalic: "Sagara Itenas",
        description:
          "Unit riset dan pengembangan robotika bawah air (Remotely Operated Vehicle) Institut Teknologi Nasional Bandung yang memadukan mekanika kelautan, elektronika kontrol, dan visi komputer.",
        metaLeftLabel: "Institusi",
        metaLeftValue: "Institut Teknologi Nasional Bandung",
        metaCenterLabel: "Fokus Rekayasa",
        metaCenterValue: "ROV 6-DOF, Kontrol & Visi Bawah Air",
        scrollLabel: "Monograf Filosofi",
        scrollAction: "Gulir untuk Menyelami",
      },
      philosophy: {
        originEyebrow: "Asal Nama & Palet Resmi",
        originTitleLead: "“Segara” —",
        originTitleItalic: "Samudra Pengetahuan",
        originBody:
          "Berasal dari bahasa Jawa Kuno yang bermakna lautan luas. Seperti samudra yang selalu mengalir, beradaptasi, dan mencipta, Tim ROV Sagara Itenas hadir untuk menjelajahi batas-batas rekayasa robotika bawah air dan teknologi kelautan.",
        etymologyLabel: "Etimologi",
        etymologyValue: "Segara — Bahasa Jawa Kuno, bermakna lautan luas.",
        characterLabel: "Karakter Tim",
        characterValue:
          "Adaptif, terukur, dan kolaboratif di lingkungan ekstrem.",
        paletteLabel: "Palet Warna Sagara",
        turtleLabel: "Simbol Penyu Laut",
        turtleTag: "Geometris",
        turtleDesc:
          "Penyu laut adalah navigator alami samudra berpresisi tinggi — dipadukan dengan garis sirkuit PCB dan roda gigi teknik sebagai simbol ketangguhan rekayasa ITENAS Bandung.",
        pillarsLabel: "Tiga Pilar Filosofi",
        pillars: [
          {
            num: "01",
            title: "Kedalaman",
            desc: "Menyelami ilmu tanpa batas hingga ke akar paling dalam.",
          },
          {
            num: "02",
            title: "Solidaritas",
            desc: "Bergerak bersama seperti arus yang satu arah, tak terpecah.",
          },
          {
            num: "03",
            title: "Inovasi",
            desc: "Menciptakan solusi teknologi baru yang belum terpetakan.",
          },
        ],
        pillarsFooter: "Melampaui Batas, Menembus Kedalaman",
        visionLabel: "Visi Tim Sagara",
        visionQuote:
          "“Menjadi tim ROV terdepan yang membawa nama ITENAS ke panggung nasional dan internasional, dengan semangat eksplorasi tanpa batas dan inovasi yang berpijak pada kearifan lokal.”",
        coreValuesLabel: "Empat Nilai Inti",
        coreValues: [
          {
            label: "Kejujuran",
            detail:
              "Bekerja dengan integritas dalam setiap proses rekayasa dan kompetisi.",
          },
          {
            label: "Keberanian",
            detail:
              "Berani menghadapi tantangan teknis yang kompleks dan tak terduga.",
          },
          {
            label: "Ketekunan",
            detail:
              "Pantang menyerah dalam proses iterasi, pengujian, dan penyempurnaan.",
          },
          {
            label: "Kebersamaan",
            detail:
              "Menghargai setiap kontribusi, karena ROV sejati lahir dari tangan banyak orang.",
          },
        ],
        coreValuesFooter: "INTEGRITAS REKAYASA MARITIM",
        missionsLabel: "Empat Misi Strategis",
        missions: [
          "Mengembangkan teknologi ROV yang handal, inovatif, dan kompetitif berbasis riset ilmiah.",
          "Membangun sumber daya manusia yang kompeten, berkarakter, dan berorientasi pada semangat kelautan.",
          "Berkontribusi nyata bagi perkembangan ilmu pengetahuan, teknologi, dan kebanggaan bangsa Indonesia.",
          "Menjalin kolaborasi aktif dengan institusi, industri, dan komunitas teknologi kelautan.",
        ],
        fieldOpsLabel: "Operasi Lapangan",
        progressFullLabel: "Filosofi Sagara",
        progressShortLabel: "Filosofi",
      },
    },
    garage: {
      opening: {
        eyebrow: "Garage — Pusat Rekayasa ROV",
        titleLead: "Laboratorium &",
        titleItalic: "Armada ROV",
        description:
          "Pusat perancangan mekanik, sistem kendali 6-DOF, dan arsip wahana bawah air yang dikembangkan Tim Sagara Itenas Bandung.",
        metaLeftLabel: "Unit Aktif",
        metaCenterLabel: "Propulsi",
        scrollLabel: "Eksplorasi Ruang",
        scrollAction: "Gulir untuk Membuka Dock",
      },
      dock: {
        card1Tag: "01 / Visualisasi Interaktif",
        card1TitleLead: "3D ROV",
        card1TitleItalic: "Digital Twin",
        card1Desc:
          "Putar model 3D twin-pontoon ROV Sagara secara langsung, uji thruster boost, dan lihat detail kubah optik hingga manipulator.",
        card1Cta: "Buka Model 3D",
        card2Tag: "02 / Arsip Spesifikasi",
        card2UnitSuffix: "Unit",
        card2TitleLead: "Armada",
        card2TitleItalic: "Wahana ROV",
        card2DescPrefix: "Spesifikasi teknis tiap generasi wahana termasuk",
        card2Cta: "Lihat Daftar Armada",
        pipelineLabel: "Alur Riset & Integrasi Wahana",
        pipelineStageCount: "3 Tahap",
        stages: [
          {
            code: "01",
            title: "Hidrodinamika & Lambung",
            detail:
              "Desain twin buoyancy pontoons, rangka aluminium anodize, dan distribusi ballast netral untuk stabilitas di kedalaman.",
          },
          {
            code: "02",
            title: "Propulsi & Kendali 6-DOF",
            detail:
              "Konfigurasi enam thruster vektor BLDC dengan kendali PID tertutup guna menahan orientasi roll, pitch, dan yaw.",
          },
          {
            code: "03",
            title: "Visi & Intervensi Misi",
            detail:
              "Kubah optik akrilik sentral, komunikasi tether latensi rendah, serta lengan manipulator presisi di haluan.",
          },
        ],
      },
      rov3d: {
        eyebrow: "Garage — Model 3D Digital Twin",
        titleLead: "SAGARA",
        titleItalic: "Digital Twin",
        description:
          "Inspeksi penuh model 3D ROV twin-pontoon Sagara Itenas — putar model secara langsung, aktifkan thruster boost, dan fokuskan kamera ke tiap subsistem.",
        metaLeftLabel: "Konfigurasi",
        metaLeftValue: "Twin-Pontoon 6-DOF Vectored",
        metaCenterLabel: "Kontrol Interaktif",
        metaCenterValue: "Orbit 360° & Fokus Subsistem",
        scrollLabel: "Ruang Inspeksi",
        scrollAction: "Gulir ke Model 3D",
      },
      rovViewer: {
        componentsLabel: "Komponen Wahana",
        standbyText: "3D VIEWPORT STANDBY — GULIR UNTUK AKTIFKAN",
        boostOn: "Boost ON",
        boostOff: "Boost",
        orbit: "Orbit",
        resetTitle: "Reset Kamera",
        resetAria: "Reset Kamera 3D",
        dragHint: "Geser untuk memutar, klik titik komponen untuk detail",
        descriptions: {
          overview: {
            title: "Sagara ROV — Arsitektur Twin-Pontoon 6-DOF",
            description:
              "Desain autentik Sagara Itenas dengan twin buoyancy pontoons oranye di sisi atas, silinder elektronik akrilik sentral, rangka samping carbon-anodized, dan lengan manipulator memanjang di haluan.",
          },
          dome: {
            title: "Tabung Akrilik Sentral & Kubah Optik",
            description:
              "Tabung tekanan transparan yang terekspos di antara dua pontoon apung, dilengkapi kubah akrilik hemisferis, cincin segel presisi, dan modul kamera wide-angle low-light.",
          },
          buoyancy: {
            title: "Twin Split Syntactic Foam Pontoons",
            description:
              "Sepasang blok apung oranye kembar yang menjaga kestabilan roll-pitch secara pasif sekaligus melindungi silinder elektronik utama dan memuat identitas Itenas × Sagara.",
          },
          thrusters: {
            title: "Propulsi BLDC Vektor Berselubung",
            description:
              "Enam unit thruster berselubung nozzle (4 horizontal vektor & 2 vertikal) di bagian dalam dan buritan rangka untuk manuver 6-DOF presisi di bawah arus kolam maupun laut.",
          },
          manipulator: {
            title: "Manipulator Haluan Dua Rahang",
            description:
              "Lengan manipulator memanjang di bagian bawah haluan dengan mekanisme penjepit dua rahang berwarna oranye untuk mengambil objek misi, memutar katup, dan inspeksi dekat.",
          },
        },
      },
      fleet: {
        eyebrow: "Garage — Arsip Wahana ROV",
        titleLead: "Armada",
        titleItalic: "Wahana ROV",
        description:
          "Catatan teknis tiap generasi wahana bawah air Tim ROV Sagara Itenas Bandung beserta rating kedalaman, konfigurasi propulsi, dan dimensi.",
        metaLeftLabel: "Total Armada",
        metaLeftSuffix: "Unit Tercatat",
        metaCenterLabel: "Rating Kedalaman Utama",
        scrollLabel: "Spesifikasi Teknis",
        scrollAction: "Gulir ke Daftar Wahana",
        ledgerHeading: "Daftar Generasi Wahana",
        unitSuffix: "Unit",
        weightLabel: "Bobot",
        propulsionLabel: "Propulsi",
        dimensionsLabel: "Dimensi",
      },
    },
    team: {
      opening: {
        eyebrow: "Our Team — Itenas Bandung",
        titleLead: "Skuad",
        titleItalic: "Rekayasa Maritim",
        description:
          "Kolaborasi mahasiswa Teknik Mesin, Teknik Elektro, dan Informatika Institut Teknologi Nasional Bandung yang membangun wahana bawah air Sagara.",
        metaLeftLabel: "Total Anggota",
        metaLeftSuffix: "Personel Aktif",
        metaCenterLabel: "Struktur Divisi",
        metaCenterSuffix: "Divisi Spesialis",
        scrollLabel: "Direktori Tim",
        scrollAction: "Gulir untuk Melihat Anggota",
      },
      filterLabel: "Filter Divisi",
      memberUnit: "Anggota",
    },
    activities: {
      opening: {
        eyebrow: "Activities — Arsip & Dokumentasi",
        titleLead: "Aktivitas &",
        titleItalic: "Galeri Misi",
        description:
          "Dokumentasi riset, pengujian kolam, kompetisi robotika bawah air, dan rekayasa perangkat keras Tim ROV Sagara Itenas Bandung.",
        metaLeftLabel: "Total Arsip",
        metaLeftSuffix: "Dokumentasi",
        metaCenterLabel: "Fokus Kegiatan",
        metaCenterValue: "Kompetisi, Pool Test & Fabrikasi",
        scrollLabel: "Arsip Foto",
        scrollAction: "Gulir ke Galeri Kegiatan",
      },
      tracks: [
        {
          code: "01",
          tag: "Competition",
          title: "Misi Kompetisi & Arena",
          desc: "Partisipasi riset robotika bawah air nasional dengan skenario inspeksi pipa, pengenalan objek, dan manipulasi lengan ROV.",
          category: "Competition",
        },
        {
          code: "02",
          tag: "Pool Test",
          title: "Pool Test & Kalibrasi 6-DOF",
          desc: "Uji kestabilan PID roll-pitch-yaw, ketahanan tekanan seal kedap air, serta penyetelan daya dorong enam thruster.",
          category: "Pool Test",
        },
        {
          code: "03",
          tag: "Fabrication",
          title: "Fabrikasi & Pengembangan",
          desc: "Proses pemesinan rangka aluminium anodized, pencetakan 3D housing sensor, serta integrasi PCB dan kamera optik.",
          category: "Fabrication",
        },
      ],
      docUnit: "Dokumentasi",
      emptyPrefix: "Belum ada dokumentasi untuk kategori",
      showAll: "Tampilkan Semua",
      loading: "Memuat arsip aktivitas...",
      closeLightbox: "Tutup lightbox",
    },
    contact: {
      opening: {
        eyebrow: "Contact — Itenas Bandung",
        titleLead: "Hubungi",
        titleItalic: "Tim Sagara",
        description:
          "Terbuka untuk diskusi riset robotika bawah air, kemitraan industri, liputan media, dan kolaborasi bersama Institut Teknologi Nasional Bandung.",
        metaLeftLabel: "Kampus",
        metaLeftValue: "Jl. PH.H. Mustofa No.23, Bandung",
        metaCenterLabel: "Koordinat Lab",
        metaCenterValue: "6.8975° S, 107.6358° E",
        scrollLabel: "Kanal Komunikasi",
        scrollAction: "Gulir untuk Mengirim Pesan",
      },
      labLabel: "Laboratorium & Kampus",
      emailLabel: "Email Resmi Tim",
      socialLabel: "Kanal Sosial",
      formHeader: "Kirim Pesan Langsung",
      topicLabel: "Topik Pembahasan",
      topics: [
        { value: "Riset & Kolaborasi", label: "Riset & Kolaborasi" },
        { value: "Sponsorship", label: "Sponsorship" },
        { value: "Media & Publikasi", label: "Media & Publikasi" },
        { value: "Join Team", label: "Join Team" },
      ],
      nameLabel: "Nama / Institusi",
      namePlaceholder: "Nama lengkap atau perusahaan",
      emailInputLabel: "Alamat Email",
      emailPlaceholder: "nama@institusi.co.id",
      messageLabel: "Pesan",
      messagePlaceholder:
        "Tuliskan rencana kolaborasi, riset, atau sponsorship...",
      submitBtn: "Kirim Pesan",
      submittingBtn: "Mengirim...",
      savedEyebrow: "Pesan Terkirim",
      savedBodyStart: "Pesan Anda mengenai",
      savedBodyEnd:
        "telah tersimpan di kotak masuk Tim Sagara Itenas. Tim kami akan segera membalas ke email Anda.",
      fallbackNote:
        "Penyimpanan otomatis sedang tidak tersedia — silakan kirim langsung melalui aplikasi email di bawah ini.",
      readyEyebrow: "Pesan Siap Dikirim",
      thankYouPrefix: "Terima kasih,",
      readyBodyStart: "Ringkasan pesan untuk topik",
      readyBodyEnd:
        "telah disiapkan. Klik tombol di bawah untuk langsung mengirimkannya melalui aplikasi email Anda.",
      sendEmailBtn: "Kirim via Email Client",
      openEmailOptionalBtn: "Kirim juga via Aplikasi Email",
      newMsgBtn: "Buat Pesan Baru",
      loading: "Memuat halaman kontak...",
    },
    sponsor: {
      opening: {
        eyebrow: "Sponsor & Kemitraan",
        titleLead: "Bermitra Bersama",
        titleItalic: "Sagara Itenas",
        description:
          "Dorong lahirnya inovasi wahana bawah air karya mahasiswa Indonesia. Setiap dukungan mempercepat pengembangan teknologi ROV 6-DOF, sensor kelautan, dan kesiapan kompetisi nasional.",
        metaLeftLabel: "Target Operasi",
        metaLeftValue: "100m Depth Rating ROV",
        metaCenterLabel: "Skema Kerjasama",
        metaCenterValue: "Dana Riset & In-Kind Hardware",
        scrollLabel: "Skema Kemitraan",
        scrollAction: "Gulir untuk Melihat Tingkatan",
      },
      impacts: [
        {
          label: "Target Operasi",
          value: "100m Depth",
          desc: "Ketahanan tekanan desain lambung dan kubah optik.",
        },
        {
          label: "Kolaborasi Prodi",
          value: "Lintas Disiplin",
          desc: "Teknik Mesin, Teknik Elektro, dan Informatika ITENAS Bandung.",
        },
        {
          label: "Skema Kerjasama",
          value: "Dana & In-Kind",
          desc: "Terbuka untuk pendanaan riset maupun dukungan komponen hardware.",
        },
      ],
      tiers: [
        {
          code: "01",
          tier: "Main Partner",
          tag: "Riset & Propulsi",
          focus: "Dukungan riset utama, fabrikasi rangka, dan komponen propulsi",
          benefits: [
            "Penempatan logo utama pada bodi pontoon ROV Sagara MK-II dan seragam tim",
            "Akses dokumentasi uji coba, demo langsung, serta showcase di kampus",
            "Kolaborasi riset teknis atau proyek terapan bersama mahasiswa ITENAS",
          ],
        },
        {
          code: "02",
          tier: "Technology Partner",
          tag: "Elektronika & Sensor",
          focus: "Dukungan elektronika kontrol, sensor bawah air, dan komputasi",
          benefits: [
            "Penempatan logo pada media publikasi digital dan profil wahana ROV",
            "Kredit mitra teknologi pada presentasi kompetisi dan dokumentasi misi",
            "Laporan perkembangan riset serta hasil pengujian berkala setiap musim",
          ],
        },
        {
          code: "03",
          tier: "Supporting Partner",
          tag: "Operasional & Logistik",
          focus:
            "Dukungan operasional bengkel, material, dan kebutuhan kompetisi",
          benefits: [
            "Apresiasi resmi di website Sagara Itenas dan kanal media sosial tim",
            "Penyebutan mitra pendukung pada kegiatan pameran dan edukasi publik",
            "Undangan menghadiri sesi uji coba kolam dan peluncuran unit baru",
          ],
        },
      ],
      partnerWallLabel: "Dukungan & Mitra",
      openSlotLabel: "PARTNER SLOT TERBUKA",
      openSlotCta: "Ajukan Mitra",
      visitWebsite: "Kunjungi",
      ctaEyebrow: "Proposal Kemitraan",
      ctaTitle: "Tertarik menjadi mitra resmi Sagara ITENAS?",
      ctaBtn: "Ajukan Kemitraan",
    },
  },
};

