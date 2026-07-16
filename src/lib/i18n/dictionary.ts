import type { Locale } from "./config";

/**
 * UI-chrome strings, keyed by locale. Content (bios, projects, …) is
 * translated in the content layer, not here — this dictionary covers only the
 * fixed interface text: navigation, buttons, section headings and labels.
 *
 * The English shape is the source of truth; Arabic must mirror its keys.
 */
const en = {
  nav: {
    about: "About",
    experience: "Experience",
    projects: "Projects",
    gallery: "Gallery",
    contact: "Contact",
  },
  actions: {
    viewProjects: "View projects",
    getInTouch: "Get in touch",
    allProjects: "All projects",
    startConversation: "Start a conversation",
    sendMessage: "Send message",
    sending: "Sending…",
    sendAnother: "Send another message",
    switchToArabic: "العربية",
    switchToEnglish: "English",
    language: "Language",
    skipToContent: "Skip to main content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    backToHome: "Back to home",
  },
  home: {
    directoryIndex: "01 / Navigation",
    directoryTitle: "Explore the system",
    directoryLede: "Every section of this portfolio, one card away.",
    featuredIndex: "02 / Selected work",
    featuredTitle: "Featured projects",
    featuredLede:
      "Case studies with the reasoning behind them — problem, solution and what the work taught.",
    principlesIndex: "03 / Approach",
    principlesTitle: "Working principles",
    principlesLede:
      "The rules that shape how the work gets made — on the page and in the machine.",
    ctaEyebrow: "Communication interface",
    ctaTitle: "Have a project in mind?",
    directory: {
      about:
        "Education, skills, credentials — the system overview behind the work.",
      experience: "Remote design and development since 2019, mapped in order.",
      projects:
        "Case studies with the reasoning: problem, solution, lessons learned.",
      gallery:
        "Editorial, brand, UI and photography archive with a fullscreen viewer.",
      contact: "Direct line — messages land straight in the inbox.",
    },
    openToWork: "Open to work",
    capabilitiesLabel: "Capabilities and availability",
  },
  sections: {
    aboutIndex: "01 / System overview",
    aboutTitle: "About",
    educationIndex: "02 / Education",
    educationTitle: "Education",
    skillsIndex: "03 / Capabilities",
    skillsTitle: "Skills",
    skillsLede:
      "Tools and disciplines in active use — as listed, without invented proficiency scores.",
    credentialsIndex: "04 / Credentials",
    credentialsTitle: "Courses & certifications",
    credentialsLede:
      "Formal training across engineering, design, languages and communication.",
    recognitionIndex: "05 / Recognition",
    recognitionTitle: "Awards & workshops",
    achievements: "Achievements",
    eventsWorkshops: "Events & workshops",
    quickFacts: "Quick facts",
    languages: "Languages",
    currentFocus: "Current focus",
    location: "Location",
    status: "Status",
    experienceIndex: "01 / Operational history",
    experienceTitle: "Experience",
    experienceLede:
      "Remote work since 2019 — what was built, for whom, and what it delivered.",
    projectsIndex: "01 / Engineering modules",
    projectsTitle: "Projects",
    projectsLede:
      "Every entry documents the reasoning, not just the result: problem, solution, architecture and what the work taught.",
    galleryIndex: "01 / Visual archive",
    galleryTitle: "Gallery",
    galleryLede:
      "Selected work across editorial design, brand visuals, interfaces and photography.",
    contactIndex: "01 / Communication interface",
    contactTitle: "Contact",
    contactLede:
      "Project inquiries, collaborations or questions — the form goes straight to my inbox.",
  },
  contact: {
    name: "Name",
    email: "Email",
    subject: "Subject",
    message: "Message",
    directChannels: "Direct channels",
    received: "Message received",
    receivedBody:
      "Thanks for reaching out — I read every message and will reply to your email as soon as I can.",
    basedIn: "Based in",
  },
  project: {
    problem: "Problem",
    solution: "Solution",
    architecture: "Architecture",
    challenges: "Challenges",
    lessons: "Lessons learned",
    gallery: "Gallery",
    measuredResults: "Measured results",
    moduleInfo: "Module info",
    lastUpdated: "Last updated",
    status: "Status",
    published: "Published",
    breadcrumb: "Projects",
    viewLive: "View live",
  },
  experienceKind: {
    work: "Work",
    internship: "Internship",
    volunteer: "Volunteer",
  },
  footer: {
    navigate: "Navigate",
    connect: "Connect",
    rights: "All rights reserved.",
    engineeredWith: "Engineered with Next.js + Supabase",
  },
  gallery: {
    all: "All",
    imagesShown: "images shown",
    emptyCategory: "No images in this category yet.",
  },
  error: {
    notFoundEyebrow: "Error 404 — Signal not found",
    notFoundTitle: "This page doesn't exist",
    notFoundBody:
      "The address may have changed, or the link was mistyped. Everything important is reachable from the home page.",
    faultEyebrow: "System fault",
    faultTitle: "Something went wrong",
    tryAgain: "Try again",
  },
  meta: {
    aboutDesc:
      "Background, education, skills and credentials — the system overview behind the work.",
    experienceDesc:
      "Operational history — freelance design and development work, internships and volunteering.",
    projectsDesc:
      "Engineering modules — case studies covering the problem, the solution and the lessons learned.",
    galleryDesc:
      "Visual archive — editorial spreads, brand work, interfaces and photography.",
    contactDesc:
      "Start a conversation — project inquiries, collaborations and questions.",
  },
};

// `en` is intentionally NOT `as const`: values widen to `string` so the Arabic
// dictionary can supply its own strings against the same key shape.
export type Dictionary = typeof en;

const ar: Dictionary = {
  nav: {
    about: "نبذة",
    experience: "الخبرة",
    projects: "المشاريع",
    gallery: "المعرض",
    contact: "تواصل",
  },
  actions: {
    viewProjects: "عرض المشاريع",
    getInTouch: "تواصل معي",
    allProjects: "كل المشاريع",
    startConversation: "ابدأ محادثة",
    sendMessage: "إرسال الرسالة",
    sending: "جارٍ الإرسال…",
    sendAnother: "إرسال رسالة أخرى",
    switchToArabic: "العربية",
    switchToEnglish: "English",
    language: "اللغة",
    skipToContent: "تخطَّ إلى المحتوى الرئيسي",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    backToHome: "العودة إلى الرئيسية",
  },
  home: {
    directoryIndex: "٠١ / التنقل",
    directoryTitle: "استكشف النظام",
    directoryLede: "كل قسم من هذا الملف على بُعد بطاقة واحدة.",
    featuredIndex: "٠٢ / أعمال مختارة",
    featuredTitle: "مشاريع مميزة",
    featuredLede: "دراسات حالة مع منطقها — المشكلة والحل وما تعلّمته من العمل.",
    principlesIndex: "٠٣ / المنهج",
    principlesTitle: "مبادئ العمل",
    principlesLede:
      "القواعد التي تُشكّل طريقة إنجاز العمل — على الصفحة وفي الآلة.",
    ctaEyebrow: "واجهة التواصل",
    ctaTitle: "لديك مشروع في ذهنك؟",
    directory: {
      about: "التعليم والمهارات والشهادات — نظرة عامة على ما وراء العمل.",
      experience: "تصميم وتطوير عن بُعد منذ 2019، مرتّبة زمنياً.",
      projects: "دراسات حالة بمنطقها: المشكلة، الحل، الدروس المستفادة.",
      gallery: "أرشيف تحريري وهوية وواجهات وتصوير مع عارض بملء الشاشة.",
      contact: "خط مباشر — تصل الرسائل إلى البريد مباشرة.",
    },
    openToWork: "متاح للعمل",
    capabilitiesLabel: "المهارات والإتاحة",
  },
  sections: {
    aboutIndex: "٠١ / نظرة عامة",
    aboutTitle: "نبذة",
    educationIndex: "٠٢ / التعليم",
    educationTitle: "التعليم",
    skillsIndex: "٠٣ / القدرات",
    skillsTitle: "المهارات",
    skillsLede:
      "الأدوات والتخصصات قيد الاستخدام الفعلي — كما هي، دون نسب كفاءة مُختلَقة.",
    credentialsIndex: "٠٤ / الشهادات",
    credentialsTitle: "الدورات والشهادات",
    credentialsLede: "تدريب رسمي في الهندسة والتصميم واللغات والتواصل.",
    recognitionIndex: "٠٥ / التقدير",
    recognitionTitle: "الجوائز وورش العمل",
    achievements: "الإنجازات",
    eventsWorkshops: "الفعاليات وورش العمل",
    quickFacts: "معلومات سريعة",
    languages: "اللغات",
    currentFocus: "التركيز الحالي",
    location: "الموقع",
    status: "الحالة",
    experienceIndex: "٠١ / السجل المهني",
    experienceTitle: "الخبرة",
    experienceLede:
      "عمل عن بُعد منذ 2019 — ما الذي بُني، ولمن، وما الذي حقّقه.",
    projectsIndex: "٠١ / الوحدات الهندسية",
    projectsTitle: "المشاريع",
    projectsLede:
      "كل مشروع يوثّق المنطق لا النتيجة فقط: المشكلة والحل والبنية وما تعلّمته من العمل.",
    galleryIndex: "٠١ / الأرشيف البصري",
    galleryTitle: "المعرض",
    galleryLede: "أعمال مختارة في التصميم التحريري والهوية والواجهات والتصوير.",
    contactIndex: "٠١ / واجهة التواصل",
    contactTitle: "تواصل",
    contactLede:
      "استفسارات المشاريع أو التعاون أو الأسئلة — يصل النموذج إلى بريدي مباشرة.",
  },
  contact: {
    name: "الاسم",
    email: "البريد الإلكتروني",
    subject: "الموضوع",
    message: "الرسالة",
    directChannels: "قنوات مباشرة",
    received: "تم استلام الرسالة",
    receivedBody: "شكراً لتواصلك — أقرأ كل رسالة وسأردّ على بريدك في أقرب وقت.",
    basedIn: "المقر",
  },
  project: {
    problem: "المشكلة",
    solution: "الحل",
    architecture: "البنية",
    challenges: "التحديات",
    lessons: "الدروس المستفادة",
    gallery: "المعرض",
    measuredResults: "نتائج مُقاسة",
    moduleInfo: "معلومات الوحدة",
    lastUpdated: "آخر تحديث",
    status: "الحالة",
    published: "منشور",
    breadcrumb: "المشاريع",
    viewLive: "عرض مباشر",
  },
  experienceKind: {
    work: "عمل",
    internship: "تدريب",
    volunteer: "تطوّع",
  },
  footer: {
    navigate: "التنقل",
    connect: "تواصل",
    rights: "جميع الحقوق محفوظة.",
    engineeredWith: "مبني بـ Next.js و Supabase",
  },
  gallery: {
    all: "الكل",
    imagesShown: "صورة معروضة",
    emptyCategory: "لا توجد صور في هذه الفئة بعد.",
  },
  error: {
    notFoundEyebrow: "خطأ 404 — الإشارة غير موجودة",
    notFoundTitle: "هذه الصفحة غير موجودة",
    notFoundBody:
      "قد يكون العنوان تغيّر أو كُتب الرابط خطأً. كل ما يهم متاح من الصفحة الرئيسية.",
    faultEyebrow: "خلل في النظام",
    faultTitle: "حدث خطأ ما",
    tryAgain: "أعد المحاولة",
  },
  meta: {
    aboutDesc:
      "الخلفية والتعليم والمهارات والشهادات — نظرة عامة على ما وراء العمل.",
    experienceDesc:
      "السجل المهني — أعمال التصميم والتطوير الحر والتدريب والتطوّع.",
    projectsDesc:
      "الوحدات الهندسية — دراسات حالة تغطي المشكلة والحل والدروس المستفادة.",
    galleryDesc: "أرشيف بصري — صفحات تحريرية وأعمال هوية وواجهات وتصوير.",
    contactDesc: "ابدأ محادثة — استفسارات المشاريع والتعاون والأسئلة.",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, ar };
