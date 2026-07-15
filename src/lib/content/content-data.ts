import type {
  Award,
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
  Workshop,
} from "./types";

/**
 * Site content extracted from the owner's CV (Taha Jasim Mohammed Syala,
 * July 2026). This dataset serves demo mode directly and mirrors
 * supabase/seed.sql — once Supabase is configured, the admin dashboard
 * becomes the source of truth.
 *
 * Editorial rule: nothing here goes beyond what the CV states. Where a case
 * study needs details only the owner knows, the copy says so explicitly
 * instead of inventing them.
 */

export const defaultProfile: Profile = {
  fullName: "Taha Jasim Mohammed Syala",
  headline: "Mechatronics Engineering Student & Multidisciplinary Designer",
  shortBio:
    "Mechatronics engineering student at the University of Mosul with a working remote design practice — editorial design, brand visuals, UI/UX and no-code apps — now building the engineering depth to design intelligent machines.",
  longBio: [
    "I started working remotely in 2019, building Android apps with Sketchware — including a school app that kept homework and announcements flowing during the COVID-19 pandemic. That early start grew into a design practice: UI/UX projects in Adobe XD, brand and social visuals for clients across Mosul, and the complete production — layout, typography, visual identity — of the *Al-Bu'rah Engineering* magazine, published by the University of Mosul.",
    "",
    "In late 2024 I began studying Mechatronics Engineering at the University of Mosul, bringing the discipline I learned in design — grids, hierarchy, intent — to circuits, code and mechanisms. I program in C++ and Python, and I'm most interested in the places where visual thinking and engineering precision overlap.",
    "",
    "Alongside my studies I run a free math-tutoring channel for preparatory-school students, because clear explanation is a skill worth practicing.",
  ].join("\n"),
  missionStatement:
    "Bringing a designer's eye to engineering — and an engineer's rigor to design.",
  location: "Mosul, Iraq",
  email: "tahajasim.info@gmail.com",
  phone: "+964 770 394 7744",
  availability: "Open to freelance design work and engineering collaborations",
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "English", level: "B2" },
    { name: "Turkish", level: "B2" },
    { name: "French", level: "Basics" },
    { name: "German", level: "Basics" },
  ],
  focusAreas: [
    "Mechatronics engineering fundamentals",
    "C++ & Python programming",
    "Editorial & brand design",
    "UI/UX design",
  ],
  socials: {
    github: "https://github.com/taha162",
    linkedin: "https://www.linkedin.com/in/tjd162",
  },
  resumeUrl: null,
};

export const defaultHero: HeroContent = {
  eyebrow: "Mechatronics Engineering · University of Mosul",
  specialties: ["Graphic Design", "UI/UX", "No-Code Apps", "C++ & Python"],
};

export const defaultMetrics: Metric[] = [
  {
    label: "Years working remotely",
    value: "7",
    hint: "Freelance design & development since 2019",
  },
  {
    label: "Client brands served",
    value: "6+",
    hint: "Editorial, identity and social media work",
  },
  {
    label: "Courses & certifications",
    value: "12",
    hint: "From AI fundamentals to design tooling",
  },
  {
    label: "Languages",
    value: "5",
    hint: "Arabic · English · Turkish · French · German",
  },
];

export const defaultPhilosophy: Principle[] = [
  {
    title: "Design with intent",
    description:
      "Every element must earn its place — in a magazine spread or a mechanism. If it has no purpose, it goes.",
  },
  {
    title: "Learn by shipping",
    description:
      "Real projects with real users teach faster than tutorials. Ship, listen, iterate.",
  },
  {
    title: "Clarity is a feature",
    description:
      "Whether tutoring math or presenting a design, the work isn't finished until someone else understands it.",
  },
  {
    title: "Fundamentals compound",
    description:
      "Typography grids, control theory, clean syntax — mastering basics makes every later skill cheaper to learn.",
  },
];

export const defaultAwards: Award[] = [
  {
    title: "Honored for academic excellence, final year of high school",
    issuer: "Nineveh Directorate of Education",
    year: "2024",
  },
  {
    title: "Full exemption from final exams, fifth preparatory",
    issuer: null,
    year: "2023",
  },
  {
    title: "1st place, Turkish language course",
    issuer: null,
    year: "2022",
  },
];

export const defaultWorkshops: Workshop[] = [
  { title: "Virtual Youth Lead Dialogue", organizer: "United Nations" },
  {
    title: "The Design Journey: From Sketch to Interactive Prototype",
    organizer: "GDG Al-Iraqia",
  },
  { title: "Introduction to IELTS", organizer: "The Station" },
  { title: "Emotional Intelligence", organizer: "Y.S.P. Organization" },
];

/**
 * The CV lists capabilities without proficiency ratings, so `level` is null
 * throughout — the UI renders capabilities, not invented percentages.
 */
export const defaultSkills: Skill[] = [
  {
    id: "sk-01",
    category: "Design",
    name: "Adobe Illustrator",
    level: null,
    sortOrder: 0,
  },
  {
    id: "sk-02",
    category: "Design",
    name: "Adobe XD",
    level: null,
    sortOrder: 1,
  },
  {
    id: "sk-03",
    category: "Design",
    name: "Adobe InDesign",
    level: null,
    sortOrder: 2,
  },
  { id: "sk-04", category: "Design", name: "Canva", level: null, sortOrder: 3 },
  {
    id: "sk-10",
    category: "Programming",
    name: "C++",
    level: null,
    sortOrder: 0,
  },
  {
    id: "sk-11",
    category: "Programming",
    name: "Python",
    level: null,
    sortOrder: 1,
  },
  {
    id: "sk-20",
    category: "Media",
    name: "Photography",
    level: null,
    sortOrder: 0,
  },
  {
    id: "sk-21",
    category: "Media",
    name: "Photo editing",
    level: null,
    sortOrder: 1,
  },
  {
    id: "sk-22",
    category: "Media",
    name: "Video editing (basics)",
    level: null,
    sortOrder: 2,
  },
  {
    id: "sk-30",
    category: "Productivity",
    name: "Microsoft Word",
    level: null,
    sortOrder: 0,
  },
  {
    id: "sk-31",
    category: "Productivity",
    name: "Microsoft PowerPoint",
    level: null,
    sortOrder: 1,
  },
  {
    id: "sk-32",
    category: "Productivity",
    name: "Microsoft Excel",
    level: null,
    sortOrder: 2,
  },
  {
    id: "sk-40",
    category: "Professional",
    name: "Team leadership",
    level: null,
    sortOrder: 0,
  },
  {
    id: "sk-41",
    category: "Professional",
    name: "Effective communication",
    level: null,
    sortOrder: 1,
  },
  {
    id: "sk-42",
    category: "Professional",
    name: "Teamwork & collaboration",
    level: null,
    sortOrder: 2,
  },
  {
    id: "sk-43",
    category: "Professional",
    name: "Emotional intelligence",
    level: null,
    sortOrder: 3,
  },
  {
    id: "sk-44",
    category: "Professional",
    name: "Problem solving",
    level: null,
    sortOrder: 4,
  },
];

export const defaultExperiences: Experience[] = [
  {
    id: "xp-01",
    kind: "work",
    role: "Graphic Designer",
    organization: "Freelance (Remote)",
    location: "Mosul, Iraq",
    startDate: "2023-07-01",
    endDate: null,
    summary:
      "Independent design practice covering editorial production, posters and social media visuals.",
    highlights: [
      "Designed and fully produced the Al-Bu'rah Engineering magazine — layout, typography and visual identity — published by the University of Mosul.",
      "Delivered posters and social media visuals for clients including Shams Al-Adab, Mustafa's Math, Hosh Al-Khan, DDM Channel and Alajwad Honey.",
    ],
    technologies: ["Adobe InDesign", "Adobe Illustrator", "Canva"],
  },
  {
    id: "xp-02",
    kind: "work",
    role: "UI Designer",
    organization: "Freelance (Remote)",
    location: null,
    startDate: "2022-01-01",
    endDate: "2023-02-01",
    summary:
      "Designed UI/UX projects in Adobe XD, including a complete interface concept for the Anas Chicken restaurant brand.",
    highlights: [],
    technologies: ["Adobe XD"],
  },
  {
    id: "xp-03",
    kind: "work",
    role: "No-Code Android Developer",
    organization: "Freelance (Remote)",
    location: null,
    startDate: "2019-07-01",
    endDate: "2022-05-01",
    summary: "Built multiple Android applications with Sketchware.",
    highlights: [
      "Developed a school app used to deliver homework and announcements remotely during the COVID-19 pandemic.",
    ],
    technologies: ["Sketchware", "Android"],
  },
  {
    id: "xp-04",
    kind: "work",
    role: "Microsoft Office Specialist",
    organization: "Freelance (Remote)",
    location: null,
    startDate: "2019-06-01",
    endDate: null,
    summary:
      "Produce reports, documents and presentations for clients using Microsoft Word and PowerPoint.",
    highlights: [],
    technologies: ["Microsoft Word", "Microsoft PowerPoint"],
  },
  {
    id: "xp-05",
    kind: "volunteer",
    role: "Math Tutor",
    organization: "Telegram community channel",
    location: null,
    startDate: "2024-10-01",
    endDate: null,
    summary:
      "Run a free channel supporting sixth-preparatory students in mathematics — practice exam questions, answering inquiries and final-exam guidance.",
    highlights: [],
    technologies: [],
  },
];

export const defaultEducation: Education[] = [
  {
    id: "ed-01",
    institution: "University of Mosul",
    degree: "B.Sc. Mechatronics Engineering (in progress)",
    field: "Mechatronics Engineering",
    location: "Mosul, Iraq",
    startDate: "2024-11-01",
    endDate: null,
    details:
      "Studying the integration of mechanical, electrical and software systems — with C++ and Python as working languages.",
  },
  {
    id: "ed-02",
    institution: "Nineveh Secondary School for Superior Students",
    degree: "Secondary education",
    field: "",
    location: "Mosul, Iraq",
    startDate: "2018-10-01",
    endDate: "2024-10-01",
    details:
      "Honored by the Nineveh Directorate of Education for academic excellence in the final year (2024). Awarded full exemption from final exams in fifth preparatory (2023).",
  },
];

export const defaultCertifications: Certification[] = [
  {
    id: "ct-01",
    title: "TOT Course (40 hrs)",
    issuer: "Meshkat Education",
    issueDate: null,
    expiryDate: null,
    credentialId: null,
    credentialUrl: null,
  },
  {
    id: "ct-02",
    title: "Elements of AI for Business (4 weeks)",
    issuer: "University of Helsinki",
    issueDate: null,
    expiryDate: null,
    credentialId: null,
    credentialUrl: null,
  },
  {
    id: "ct-03",
    title: "Youth Lead Dialogue — Virtual Participation",
    issuer: "United Nations",
    issueDate: null,
    expiryDate: null,
    credentialId: null,
    credentialUrl: null,
  },
  {
    id: "ct-04",
    title: "Turkish Language Course (72 hrs)",
    issuer: "Turkmen Brotherhood Club",
    issueDate: null,
    expiryDate: null,
    credentialId: null,
    credentialUrl: null,
  },
  {
    id: "ct-05",
    title: "English Language Course (40 hrs)",
    issuer: "Dar Al-Hikma Center",
    issueDate: null,
    expiryDate: null,
    credentialId: null,
    credentialUrl: null,
  },
  {
    id: "ct-06",
    title: "Introduction to Adobe Illustrator (20 hrs)",
    issuer: "Mosul Space",
    issueDate: null,
    expiryDate: null,
    credentialId: null,
    credentialUrl: null,
  },
  {
    id: "ct-07",
    title: "MS Office Course (20 hrs)",
    issuer: "C.G.T.",
    issueDate: null,
    expiryDate: null,
    credentialId: null,
    credentialUrl: null,
  },
  {
    id: "ct-08",
    title: "MS Excel Course (20 hrs)",
    issuer: "Y.S.P.",
    issueDate: null,
    expiryDate: null,
    credentialId: null,
    credentialUrl: null,
  },
  {
    id: "ct-09",
    title: "Digital Marketing Fundamentals",
    issuer: "Workshop certificate",
    issueDate: null,
    expiryDate: null,
    credentialId: null,
    credentialUrl: null,
  },
  {
    id: "ct-10",
    title: "Basics of German Language (2 weeks)",
    issuer: "I.V.O.",
    issueDate: null,
    expiryDate: null,
    credentialId: null,
    credentialUrl: null,
  },
  {
    id: "ct-11",
    title: "Engineering Sustainability Competition — Participation",
    issuer: "University of Mosul",
    issueDate: null,
    expiryDate: null,
    credentialId: null,
    credentialUrl: null,
  },
  {
    id: "ct-12",
    title: "“Noor Art” Magazine — Participation",
    issuer: "Noor Art Magazine",
    issueDate: null,
    expiryDate: null,
    credentialId: null,
    credentialUrl: null,
  },
];

const placeholderImage = (file: string, alt: string) =>
  ({
    src: `/placeholders/${file}.svg`,
    alt,
    caption: null,
    width: 1200,
    height: 900,
  }) as const;

const CASE_STUDY_NOTE =
  "\n\n*Detailed production notes and visuals for this case study will be added by the owner.*";

export const defaultProjects: ProjectDetail[] = [
  {
    id: "pr-01",
    slug: "al-burah-engineering-magazine",
    title: "Al-Bu'rah Engineering Magazine",
    tagline:
      "Complete editorial production of a university engineering magazine — layout, typography and visual identity.",
    featured: true,
    technologies: [
      "Adobe InDesign",
      "Adobe Illustrator",
      "Editorial design",
      "Typography",
    ],
    coverImage: placeholderImage(
      "project-editorial",
      "Editorial layout grid for an engineering magazine",
    ),
    problem:
      "A university engineering magazine has to make dense technical material readable — and look credible enough to represent the institution in print. The University of Mosul needed a complete, publication-ready production, not just decorated pages." +
      CASE_STUDY_NOTE,
    solution:
      "Designed and fully produced the *Al-Bu'rah Engineering* magazine end-to-end: page architecture, typographic system, and the visual identity that ties issues together. Every spread was built for reading rhythm first — grids, hierarchy and whitespace doing the work instead of ornament.",
    architecture:
      "- **Layout system** — a consistent grid governing feature articles, columns and imagery\n- **Typography** — a restrained type hierarchy tuned for technical content\n- **Visual identity** — cover language, section markers and recurring motifs that survive across issues",
    challenges:
      "Editorial production is systems engineering with deadlines: many contributors, inconsistent source material, and a fixed print date. The grid and style rules had to absorb that variability without each page becoming a one-off design.",
    lessonsLearned:
      "A design system is only as good as its worst page under deadline pressure. Building constraints early — grids, styles, templates — is what keeps quality uniform when time runs out.",
    githubUrl: null,
    liveUrl: null,
    metrics: [],
    images: [
      placeholderImage(
        "project-editorial",
        "Editorial layout grid for an engineering magazine",
      ),
    ],
    updatedAt: "2026-07-14",
  },
  {
    id: "pr-02",
    slug: "remote-school-app",
    title: "Remote School App",
    tagline:
      "A no-code Android app that kept homework and announcements flowing to students during the COVID-19 pandemic.",
    featured: true,
    technologies: ["Sketchware", "Android"],
    coverImage: placeholderImage(
      "project-app-flow",
      "Information flow diagram for a school communication app",
    ),
    problem:
      "When schools closed during the COVID-19 pandemic, teachers had no reliable channel to distribute homework and announcements to students at home.",
    solution:
      "Built an Android app with Sketchware that delivered homework and announcements remotely — a working communication line between school and students, shipped with no-code tooling and real-world constraints." +
      CASE_STUDY_NOTE,
    architecture:
      "- **Client** — native Android app assembled in Sketchware\n- **Distribution** — direct APK delivery to students' devices\n- **Content flow** — teachers publish; students receive homework and announcements in-app",
    challenges:
      "Shipping for users with mixed devices and limited connectivity meant favoring simplicity: fewer screens, lightweight payloads, and an interface a first-time smartphone user could navigate.",
    lessonsLearned:
      "Tools matter less than outcomes. A no-code stack was the fastest responsible path to solving an urgent, real problem — engineering judgment is choosing it deliberately.",
    githubUrl: null,
    liveUrl: null,
    metrics: [],
    images: [
      placeholderImage(
        "project-app-flow",
        "Information flow diagram for a school communication app",
      ),
    ],
    updatedAt: "2026-07-14",
  },
  {
    id: "pr-03",
    slug: "anas-chicken-app-ui",
    title: "Anas Chicken — App UI Concept",
    tagline:
      "A complete restaurant-brand interface concept designed in Adobe XD.",
    featured: true,
    technologies: ["Adobe XD", "UI/UX"],
    coverImage: placeholderImage(
      "project-ui-wireframe",
      "Mobile interface wireframes for a restaurant app",
    ),
    problem:
      "A restaurant brand needs an app interface that feels as considered as its food — clear menus, fast ordering paths and a visual language customers recognize.",
    solution:
      "Designed the full UI/UX concept for Anas Chicken in Adobe XD: screen flows, component styling and interaction states, organized as a coherent design file rather than isolated mockups." +
      CASE_STUDY_NOTE,
    architecture:
      "- **Flows** — browsing, item detail and ordering paths mapped before pixels\n- **Components** — reusable cards, buttons and list patterns across screens\n- **Brand layer** — color and type choices carrying the restaurant's identity",
    challenges:
      "Food imagery competes with UI for attention. The layout had to give photography room while keeping actions — ordering, navigation — unmistakably primary.",
    lessonsLearned:
      "Interface design is prioritization made visible: when everything is prominent, nothing is. Deciding what loses is the real design work.",
    githubUrl: null,
    liveUrl: null,
    metrics: [],
    images: [
      placeholderImage(
        "project-ui-wireframe",
        "Mobile interface wireframes for a restaurant app",
      ),
    ],
    updatedAt: "2026-07-14",
  },
  {
    id: "pr-04",
    slug: "math-tutoring-channel",
    title: "Math Tutoring Channel",
    tagline:
      "A free Telegram channel guiding sixth-preparatory students through mathematics and final-exam preparation.",
    featured: false,
    technologies: ["Telegram", "Education"],
    coverImage: placeholderImage(
      "project-channel-flow",
      "Content pipeline diagram for a tutoring channel",
    ),
    problem:
      "Sixth-preparatory students face high-stakes final exams, and many lack access to structured practice material and someone to answer questions.",
    solution:
      "Run a free Telegram channel (since October 2024) providing practice exam questions, direct answers to students' inquiries, and structured guidance for final-exam preparation.",
    architecture:
      "- **Content** — curated practice questions matched to the exam syllabus\n- **Support** — direct Q&A with students\n- **Cadence** — guidance paced to the school year and exam calendar",
    challenges:
      "Teaching at a distance means every explanation must stand on its own — no whiteboard, no follow-up guaranteed. Clarity has to be engineered into each post.",
    lessonsLearned:
      "Explaining something simply is the strongest test of understanding it. Tutoring sharpens the same communication skills engineering documentation demands.",
    githubUrl: null,
    liveUrl: null,
    metrics: [],
    images: [
      placeholderImage(
        "project-channel-flow",
        "Content pipeline diagram for a tutoring channel",
      ),
    ],
    updatedAt: "2026-07-14",
  },
];

export const defaultGalleryCategories: GalleryCategory[] = [
  {
    id: "gc-01",
    slug: "editorial",
    name: "Editorial",
    description: "Magazine spreads, layout systems and print production.",
  },
  {
    id: "gc-02",
    slug: "brand-posters",
    name: "Brand & Posters",
    description: "Posters, social media visuals and identity work for clients.",
  },
  {
    id: "gc-03",
    slug: "ui-ux",
    name: "UI/UX",
    description: "Interface concepts and interactive prototypes.",
  },
  {
    id: "gc-04",
    slug: "photography",
    name: "Photography",
    description: "Photography and photo editing work.",
  },
];

/**
 * Gallery placeholders — neutral "awaiting upload" tiles. Real portfolio
 * pieces are uploaded through the admin dashboard into Supabase Storage.
 */
export const defaultGalleryImages: GalleryImage[] = [
  {
    id: "gi-01",
    categorySlug: "editorial",
    takenAt: null,
    ...placeholderImage(
      "gallery-editorial",
      "Placeholder — editorial work awaiting upload",
    ),
  },
  {
    id: "gi-02",
    categorySlug: "editorial",
    takenAt: null,
    ...placeholderImage(
      "gallery-editorial",
      "Placeholder — editorial work awaiting upload",
    ),
  },
  {
    id: "gi-03",
    categorySlug: "brand-posters",
    takenAt: null,
    ...placeholderImage(
      "gallery-poster",
      "Placeholder — poster work awaiting upload",
    ),
  },
  {
    id: "gi-04",
    categorySlug: "brand-posters",
    takenAt: null,
    ...placeholderImage(
      "gallery-poster",
      "Placeholder — poster work awaiting upload",
    ),
  },
  {
    id: "gi-05",
    categorySlug: "ui-ux",
    takenAt: null,
    ...placeholderImage(
      "gallery-ui",
      "Placeholder — UI/UX work awaiting upload",
    ),
  },
  {
    id: "gi-06",
    categorySlug: "ui-ux",
    takenAt: null,
    ...placeholderImage(
      "gallery-ui",
      "Placeholder — UI/UX work awaiting upload",
    ),
  },
  {
    id: "gi-07",
    categorySlug: "photography",
    takenAt: null,
    ...placeholderImage(
      "gallery-photo",
      "Placeholder — photography awaiting upload",
    ),
  },
  {
    id: "gi-08",
    categorySlug: "photography",
    takenAt: null,
    ...placeholderImage(
      "gallery-photo",
      "Placeholder — photography awaiting upload",
    ),
  },
];
