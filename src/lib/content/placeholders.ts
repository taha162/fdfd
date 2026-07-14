import type {
  Certification,
  Education,
  Experience,
  GalleryCategory,
  GalleryImage,
  HeroContent,
  Metric,
  Principle,
  Profile,
  ProjectDetail,
  Skill,
} from "./types";

/**
 * ⚠ PLACEHOLDER CONTENT — replace with data extracted from the owner's CV.
 *
 * This dataset exists so the site is fully functional before Supabase is
 * configured (demo mode) and doubles as the reference shape for seeding.
 * Nothing here describes a real person: names, employers, dates, metrics and
 * credentials are deliberately generic. Fields that must come from the CV are
 * marked with "[CV]" in the accompanying docs (docs/CONTENT-MANAGEMENT.md).
 */

export const placeholderProfile: Profile = {
  fullName: "Your Name",
  headline: "Mechatronics Engineer",
  shortBio:
    "Mechatronics engineer working across embedded systems, robotics and control — turning precise requirements into reliable machines.",
  longBio: [
    "This biography is placeholder copy awaiting the owner's CV. It should describe the engineer's background, the systems they have built, and the standards they hold their work to.",
    "",
    "A strong biography here covers three things: the domains worked in (robotics, automation, embedded control), the depth of involvement (from PCB bring-up to system integration), and the engineering values that guide decisions.",
  ].join("\n"),
  missionStatement:
    "Designing electromechanical systems where hardware, firmware and control software behave as one coherent machine.",
  location: "City, Country",
  email: "omegatronteam@gmail.com",
  availability: "Open to engineering opportunities",
  languages: [
    { name: "English", level: "Professional" },
    { name: "Second language", level: "Native" },
  ],
  researchInterests: [
    "Robot kinematics & motion control",
    "Embedded real-time systems",
    "Sensor fusion",
    "Industrial automation",
  ],
  socials: {
    github: "https://github.com/your-handle",
    linkedin: "https://www.linkedin.com/in/your-handle",
  },
  resumeUrl: null,
};

export const placeholderHero: HeroContent = {
  eyebrow: "Portfolio / Engineering Index",
  specialties: [
    "Robotics",
    "Embedded Systems",
    "Control Engineering",
    "CAD & Simulation",
  ],
};

export const placeholderMetrics: Metric[] = [
  {
    label: "Engineering projects",
    value: "12+",
    hint: "Across robotics, embedded and automation",
  },
  {
    label: "Years building systems",
    value: "4",
    hint: "Hands-on hardware and software",
  },
  {
    label: "Disciplines integrated",
    value: "3",
    hint: "Mechanical · Electrical · Software",
  },
  { label: "Certifications", value: "5", hint: "Professional and academic" },
];

export const placeholderPhilosophy: Principle[] = [
  {
    title: "Precision before polish",
    description:
      "A system that measures well is worth more than one that demos well. Tolerances, budgets and failure modes are decided before aesthetics.",
  },
  {
    title: "Design for the failure case",
    description:
      "Every actuator stalls, every sensor drifts, every link drops. Good machines are defined by how they behave when that happens.",
  },
  {
    title: "Simplicity is a spec",
    description:
      "Part count, code paths and interfaces are budgets. Anything that can be removed without losing capability gets removed.",
  },
  {
    title: "Document like a teammate",
    description:
      "Schematics, commit messages and test procedures are written for the next engineer — including a future version of yourself.",
  },
];

export const placeholderSkills: Skill[] = [
  // Programming
  {
    id: "sk-01",
    category: "Programming",
    name: "C / C++ (embedded)",
    level: 90,
    sortOrder: 0,
  },
  {
    id: "sk-02",
    category: "Programming",
    name: "Python",
    level: 85,
    sortOrder: 1,
  },
  {
    id: "sk-03",
    category: "Programming",
    name: "MATLAB / Simulink",
    level: 80,
    sortOrder: 2,
  },
  {
    id: "sk-04",
    category: "Programming",
    name: "TypeScript",
    level: 60,
    sortOrder: 3,
  },
  // Embedded & control
  {
    id: "sk-10",
    category: "Embedded & Control",
    name: "STM32 / ARM Cortex-M",
    level: 85,
    sortOrder: 0,
  },
  {
    id: "sk-11",
    category: "Embedded & Control",
    name: "RTOS (FreeRTOS)",
    level: 75,
    sortOrder: 1,
  },
  {
    id: "sk-12",
    category: "Embedded & Control",
    name: "PID & state-space control",
    level: 80,
    sortOrder: 2,
  },
  {
    id: "sk-13",
    category: "Embedded & Control",
    name: "CAN / SPI / I²C / UART",
    level: 85,
    sortOrder: 3,
  },
  // Robotics
  { id: "sk-20", category: "Robotics", name: "ROS 2", level: 75, sortOrder: 0 },
  {
    id: "sk-21",
    category: "Robotics",
    name: "Kinematics & trajectory planning",
    level: 70,
    sortOrder: 1,
  },
  {
    id: "sk-22",
    category: "Robotics",
    name: "Computer vision (OpenCV)",
    level: 65,
    sortOrder: 2,
  },
  // Design & simulation
  {
    id: "sk-30",
    category: "Design & Simulation",
    name: "SolidWorks",
    level: 85,
    sortOrder: 0,
  },
  {
    id: "sk-31",
    category: "Design & Simulation",
    name: "Fusion 360",
    level: 75,
    sortOrder: 1,
  },
  {
    id: "sk-32",
    category: "Design & Simulation",
    name: "PCB design (KiCad / Altium)",
    level: 70,
    sortOrder: 2,
  },
  {
    id: "sk-33",
    category: "Design & Simulation",
    name: "FEA fundamentals",
    level: 60,
    sortOrder: 3,
  },
  // Practices
  {
    id: "sk-40",
    category: "Engineering Practices",
    name: "Version control (Git)",
    level: null,
    sortOrder: 0,
  },
  {
    id: "sk-41",
    category: "Engineering Practices",
    name: "Test & validation procedures",
    level: null,
    sortOrder: 1,
  },
  {
    id: "sk-42",
    category: "Engineering Practices",
    name: "Technical documentation",
    level: null,
    sortOrder: 2,
  },
];

export const placeholderExperiences: Experience[] = [
  {
    id: "xp-01",
    kind: "work",
    role: "Mechatronics Engineer",
    organization: "Placeholder Robotics Co.",
    location: "City, Country",
    startDate: "2024-06-01",
    endDate: null,
    summary:
      "Placeholder position awaiting CV data. Describe ownership: the subsystem designed, the team size, and the measurable outcome.",
    highlights: [
      "Owned an electromechanical subsystem from requirements through validation.",
      "Reduced a key cycle-time or error metric — quantify it from the CV.",
      "Wrote firmware and test procedures adopted by the wider team.",
    ],
    technologies: ["STM32", "C++", "ROS 2", "SolidWorks"],
  },
  {
    id: "xp-02",
    kind: "internship",
    role: "Engineering Intern",
    organization: "Placeholder Automation GmbH",
    location: "City, Country",
    startDate: "2023-06-01",
    endDate: "2023-09-01",
    summary:
      "Placeholder internship awaiting CV data. Interns rarely own systems — describe the contribution and what was learned instead.",
    highlights: [
      "Instrumented a test rig and automated its data collection.",
      "Assisted commissioning of a production line cell.",
    ],
    technologies: ["Python", "PLC", "Sensors"],
  },
  {
    id: "xp-03",
    kind: "volunteer",
    role: "Robotics Team Lead",
    organization: "University Robotics Society",
    location: null,
    startDate: "2022-09-01",
    endDate: "2024-05-01",
    summary:
      "Placeholder leadership entry awaiting CV data — competitions, team size, results.",
    highlights: [
      "Led a multidisciplinary student team through a full build season.",
      "Placed in a national or international competition — cite the real result.",
    ],
    technologies: ["Arduino", "CAD", "Project management"],
  },
];

export const placeholderEducation: Education[] = [
  {
    id: "ed-01",
    institution: "University Name",
    degree: "B.Sc. Mechatronics Engineering",
    field: "Mechatronics",
    location: "City, Country",
    startDate: "2020-09-01",
    endDate: "2024-06-01",
    details:
      "Placeholder — add GPA/honours if strong, thesis title, and the most relevant coursework (control theory, embedded systems, machine design).",
  },
];

export const placeholderCertifications: Certification[] = [
  {
    id: "ct-01",
    title: "Placeholder Certification Title",
    issuer: "Issuing Organization",
    issueDate: "2024-01-01",
    expiryDate: null,
    credentialId: null,
    credentialUrl: null,
  },
  {
    id: "ct-02",
    title: "Second Placeholder Certification",
    issuer: "Issuing Organization",
    issueDate: "2023-06-01",
    expiryDate: null,
    credentialId: null,
    credentialUrl: null,
  },
];

const schematic = (n: number, alt: string) =>
  ({
    src: `/placeholders/schematic-0${n}.svg`,
    alt,
    caption: null,
    width: 1200,
    height: 900,
  }) as const;

export const placeholderProjects: ProjectDetail[] = [
  {
    id: "pr-01",
    slug: "six-axis-robotic-arm",
    title: "Six-Axis Robotic Arm",
    tagline:
      "Desktop-scale manipulator with closed-loop joint control and a custom motion planner.",
    featured: true,
    technologies: ["STM32", "C++", "ROS 2", "SolidWorks", "CAN bus"],
    coverImage: {
      ...schematic(1, "Wireframe schematic of a six-axis robotic arm"),
      caption: null,
    },
    problem:
      "Placeholder project awaiting CV data.\n\nDescribe the constraint that made this hard: payload target, repeatability requirement, budget ceiling, or timeline.",
    solution:
      "Describe the system that was built: mechanical architecture, actuation choices, control topology and how the pieces communicate.",
    architecture:
      "- **Mechanical** — placeholder for the joint/link design decisions\n- **Electronics** — placeholder for the driver and sensing architecture\n- **Firmware** — placeholder for the control loop structure and rates\n- **Software** — placeholder for the planning and UI layer",
    challenges:
      "Describe the hardest problem honestly — resonance, backlash, thermal drift, EMI — and how it was diagnosed and resolved.",
    lessonsLearned:
      "The lesson a senior engineer would take away. What would be designed differently next time?",
    githubUrl: "https://github.com/your-handle/placeholder-arm",
    liveUrl: null,
    metrics: [
      {
        label: "Repeatability",
        value: "±0.1",
        hint: "mm, measured at full reach",
      },
      { label: "Control loop", value: "1 kHz", hint: "per-joint closed loop" },
      { label: "Payload", value: "0.5 kg", hint: "continuous at rated speed" },
    ],
    images: [
      schematic(1, "Wireframe schematic of a six-axis robotic arm"),
      schematic(2, "Control loop block diagram"),
      schematic(3, "Exploded joint assembly drawing"),
    ],
    updatedAt: "2026-01-15",
  },
  {
    id: "pr-02",
    slug: "autonomous-line-inspection-rover",
    title: "Autonomous Inspection Rover",
    tagline:
      "Vision-guided rover for automated inspection with on-board anomaly detection.",
    featured: true,
    technologies: ["Raspberry Pi", "Python", "OpenCV", "Fusion 360"],
    coverImage: {
      ...schematic(4, "Schematic of an autonomous inspection rover"),
      caption: null,
    },
    problem:
      "Placeholder — the inspection task, environment constraints and why manual inspection fell short.",
    solution:
      "Placeholder — chassis design, sensing stack, navigation approach and the inspection pipeline.",
    architecture:
      "- **Locomotion** — placeholder\n- **Perception** — placeholder\n- **Navigation** — placeholder\n- **Reporting** — placeholder",
    challenges: "Placeholder — lighting variance, wheel slip, battery budget…",
    lessonsLearned: "Placeholder.",
    githubUrl: null,
    liveUrl: null,
    metrics: [
      {
        label: "Coverage rate",
        value: "3×",
        hint: "vs. manual inspection baseline",
      },
      {
        label: "Detection precision",
        value: "94%",
        hint: "on the validation set",
      },
    ],
    images: [
      schematic(4, "Schematic of an autonomous inspection rover"),
      schematic(5, "Sensor placement diagram"),
    ],
    updatedAt: "2025-11-02",
  },
  {
    id: "pr-03",
    slug: "precision-motion-test-bench",
    title: "Precision Motion Test Bench",
    tagline:
      "Instrumented rig for characterizing actuators — automated sweeps, live telemetry, repeatable reports.",
    featured: true,
    technologies: ["STM32", "C", "Python", "KiCad"],
    coverImage: {
      ...schematic(6, "Instrumented motion test bench schematic"),
      caption: null,
    },
    problem:
      "Placeholder — why ad-hoc actuator testing produced unreliable, unrepeatable data.",
    solution:
      "Placeholder — fixture design, sensing chain, automation firmware and the reporting pipeline.",
    architecture:
      "- **Fixture** — placeholder\n- **DAQ** — placeholder\n- **Automation** — placeholder",
    challenges:
      "Placeholder — calibration drift, noise floor, synchronization.",
    lessonsLearned: "Placeholder.",
    githubUrl: "https://github.com/your-handle/placeholder-bench",
    liveUrl: null,
    metrics: [
      {
        label: "Measurement noise",
        value: "-40 dB",
        hint: "after shielding redesign",
      },
      {
        label: "Test throughput",
        value: "8×",
        hint: "vs. manual characterization",
      },
    ],
    images: [schematic(6, "Instrumented motion test bench schematic")],
    updatedAt: "2025-08-20",
  },
  {
    id: "pr-04",
    slug: "smart-greenhouse-controller",
    title: "Smart Greenhouse Controller",
    tagline:
      "Distributed climate control with sensor fusion and fail-safe actuation.",
    featured: false,
    technologies: ["ESP32", "C++", "MQTT", "PCB design"],
    coverImage: {
      ...schematic(2, "Climate control system diagram"),
      caption: null,
    },
    problem: "Placeholder.",
    solution: "Placeholder.",
    architecture: "- placeholder",
    challenges: "Placeholder.",
    lessonsLearned: "Placeholder.",
    githubUrl: null,
    liveUrl: null,
    metrics: [],
    images: [schematic(2, "Climate control system diagram")],
    updatedAt: "2025-03-10",
  },
];

export const placeholderGalleryCategories: GalleryCategory[] = [
  {
    id: "gc-01",
    slug: "robotics",
    name: "Robotics",
    description: "Manipulators, rovers and their subsystems.",
  },
  {
    id: "gc-02",
    slug: "electronics",
    name: "Electronics",
    description: "Boards, wiring and bring-up benches.",
  },
  {
    id: "gc-03",
    slug: "cad",
    name: "CAD & Simulation",
    description: "Models, drawings and analysis results.",
  },
  {
    id: "gc-04",
    slug: "workshop",
    name: "Workshop",
    description: "Fabrication, assembly and test in progress.",
  },
];

export const placeholderGalleryImages: GalleryImage[] = [
  {
    id: "gi-01",
    categorySlug: "robotics",
    takenAt: "2025-10-01",
    ...schematic(1, "Six-axis arm wireframe render"),
  },
  {
    id: "gi-02",
    categorySlug: "electronics",
    takenAt: "2025-09-12",
    ...schematic(2, "Controller board layout"),
  },
  {
    id: "gi-03",
    categorySlug: "cad",
    takenAt: "2025-08-03",
    ...schematic(3, "Exploded assembly drawing"),
  },
  {
    id: "gi-04",
    categorySlug: "robotics",
    takenAt: "2025-07-21",
    ...schematic(4, "Inspection rover profile"),
  },
  {
    id: "gi-05",
    categorySlug: "workshop",
    takenAt: "2025-06-15",
    ...schematic(5, "Sensor calibration setup"),
  },
  {
    id: "gi-06",
    categorySlug: "electronics",
    takenAt: "2025-05-02",
    ...schematic(6, "Test bench wiring diagram"),
  },
  {
    id: "gi-07",
    categorySlug: "cad",
    takenAt: "2025-04-18",
    ...schematic(2, "Simulation mesh detail"),
  },
  {
    id: "gi-08",
    categorySlug: "workshop",
    takenAt: "2025-03-30",
    ...schematic(3, "Fixture machining drawing"),
  },
];
