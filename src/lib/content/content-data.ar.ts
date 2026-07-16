import {
  defaultAwards,
  defaultCertifications,
  defaultEducation,
  defaultExperiences,
  defaultGalleryCategories,
  defaultGalleryImages,
  defaultMetrics,
  defaultPhilosophy,
  defaultProfile,
  defaultProjects,
  defaultSkills,
  defaultWorkshops,
} from "./content-data";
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
 * Arabic translation of the CV-derived demo content. Built by overlaying
 * translated strings on the English dataset so every id, slug, image path and
 * numeric value stays identical — only human-readable text changes. Proper
 * nouns that read in Latin (tool and brand names, C++/Python, ROS 2, …) are
 * intentionally left as-is, which is the correct convention in Arabic tech copy.
 *
 * Live Supabase content is served in whatever language it is stored; this
 * overlay applies to demo mode only.
 */

export const arProfile: Profile = {
  ...defaultProfile,
  fullName: "طه جاسم محمد صيالة",
  headline: "طالب هندسة الميكاترونكس ومصمم متعدد التخصصات",
  shortBio:
    "طالب هندسة ميكاترونكس في جامعة الموصل، مع ممارسة تصميم عن بُعد قائمة — تصميم تحريري وهويات بصرية وواجهات وتطبيقات بلا برمجة — أبني الآن العمق الهندسي لتصميم آلات ذكية.",
  longBio: [
    "بدأت العمل عن بُعد في عام 2019 ببناء تطبيقات أندرويد باستخدام Sketchware — من بينها تطبيق مدرسي أبقى الواجبات والإعلانات تصل إلى الطلاب خلال جائحة كوفيد-19. نما ذلك ليصبح ممارسة تصميم: مشاريع واجهات في Adobe XD، وهويات ومرئيات للعملاء في الموصل، والإنتاج الكامل — تنسيق وطباعة وهوية بصرية — لمجلة «البُعرة الهندسية» الصادرة عن جامعة الموصل.",
    "",
    "في أواخر 2024 بدأت دراسة هندسة الميكاترونكس في جامعة الموصل، حاملاً الانضباط الذي تعلّمته في التصميم — الشبكات والتسلسل والقصد — إلى الدوائر والشيفرة والآليات. أبرمج بلغتي C++ وPython، وأكثر ما يشغلني هو المواضع التي يتقاطع فيها التفكير البصري مع الدقة الهندسية.",
    "",
    "إلى جانب دراستي أدير قناة مجانية لتدريس الرياضيات لطلاب الإعدادية، لأن الشرح الواضح مهارة تستحق الممارسة.",
  ].join("\n"),
  missionStatement: "أحمل عين المصمم إلى الهندسة — ودقّة المهندس إلى التصميم.",
  location: "الموصل، العراق",
  availability: "متاح لأعمال التصميم الحر والتعاون الهندسي",
  languages: [
    { name: "العربية", level: "اللغة الأم" },
    { name: "الإنجليزية", level: "B2" },
    { name: "التركية", level: "B2" },
    { name: "الفرنسية", level: "أساسيات" },
    { name: "الألمانية", level: "أساسيات" },
  ],
  focusAreas: [
    "أساسيات هندسة الميكاترونكس",
    "البرمجة بلغتي C++ و Python",
    "التصميم التحريري والهوية",
    "تصميم تجربة وواجهة المستخدم",
  ],
};

export const arHero: HeroContent = {
  eyebrow: "هندسة الميكاترونكس · جامعة الموصل",
  specialties: [
    "تصميم جرافيك",
    "واجهات المستخدم",
    "تطبيقات بلا برمجة",
    "C++ و Python",
  ],
};

const metricHints = [
  "تصميم وتطوير حر منذ 2019",
  "أعمال تحريرية وهوية ومرئيات اجتماعية",
  "من أساسيات الذكاء الاصطناعي إلى أدوات التصميم",
  "العربية · الإنجليزية · التركية · الفرنسية · الألمانية",
];
const metricLabels = [
  "سنوات العمل عن بُعد",
  "علامات تجارية خدمتها",
  "دورات وشهادات",
  "اللغات",
];
export const arMetrics: Metric[] = defaultMetrics.map((m, i) => ({
  ...m,
  label: metricLabels[i] ?? m.label,
  hint: metricHints[i] ?? m.hint,
}));

const philosophy: [string, string][] = [
  [
    "صمّم بقصد",
    "كل عنصر يجب أن يستحق مكانه — في صفحة مجلة أو في آلية. وما لا غرض له يُزال.",
  ],
  [
    "تعلّم بالإطلاق",
    "المشاريع الحقيقية بمستخدمين حقيقيين تُعلّم أسرع من الدروس. أطلِق، أنصت، كرّر.",
  ],
  [
    "الوضوح ميزة",
    "سواء في تدريس الرياضيات أو عرض تصميم، لا يكتمل العمل حتى يفهمه شخص آخر.",
  ],
  [
    "الأساسيات تتراكم",
    "شبكات الخطوط ونظرية التحكّم والشيفرة النظيفة — إتقان الأساسيات يجعل كل مهارة لاحقة أرخص.",
  ],
];
export const arPhilosophy: Principle[] = defaultPhilosophy.map((p, i) => ({
  title: philosophy[i]?.[0] ?? p.title,
  description: philosophy[i]?.[1] ?? p.description,
}));

const awards: [string, string | null][] = [
  [
    "تكريم للتفوّق الأكاديمي في السنة الأخيرة من الثانوية",
    "مديرية تربية نينوى",
  ],
  ["إعفاء كامل من الامتحانات النهائية في الصف الخامس الإعدادي", null],
  ["المركز الأول في دورة اللغة التركية", null],
];
export const arAwards: Award[] = defaultAwards.map((a, i) => ({
  ...a,
  title: awards[i]?.[0] ?? a.title,
  issuer: awards[i]?.[1] ?? a.issuer,
}));

const workshops: [string, string][] = [
  ["حوار الشباب القيادي الافتراضي", "الأمم المتحدة"],
  ["رحلة التصميم: من الرسم إلى النموذج التفاعلي", "GDG العراقية"],
  ["مقدمة عن اختبار IELTS", "The Station"],
  ["الذكاء العاطفي", "منظمة Y.S.P."],
];
export const arWorkshops: Workshop[] = defaultWorkshops.map((w, i) => ({
  title: workshops[i]?.[0] ?? w.title,
  organizer: workshops[i]?.[1] ?? w.organizer,
}));

const skillCategory: Record<string, string> = {
  Design: "التصميم",
  Programming: "البرمجة",
  Media: "الوسائط",
  Productivity: "الإنتاجية",
  Professional: "مهارات مهنية",
};
const skillName: Record<string, string> = {
  Photography: "التصوير الفوتوغرافي",
  "Photo editing": "تحرير الصور",
  "Video editing (basics)": "تحرير الفيديو (أساسيات)",
  "Team leadership": "قيادة الفريق",
  "Effective communication": "التواصل الفعّال",
  "Teamwork & collaboration": "العمل الجماعي والتعاون",
  "Emotional intelligence": "الذكاء العاطفي",
  "Problem solving": "حل المشكلات",
};
export const arSkills: Skill[] = defaultSkills.map((s) => ({
  ...s,
  category: skillCategory[s.category] ?? s.category,
  name: skillName[s.name] ?? s.name,
}));

const experienceById: Record<string, Partial<Experience>> = {
  "xp-01": {
    role: "مصمم جرافيك",
    organization: "عمل حر (عن بُعد)",
    location: "الموصل، العراق",
    summary:
      "ممارسة تصميم مستقلة تغطي الإنتاج التحريري والملصقات والمرئيات الاجتماعية.",
    highlights: [
      "تصميم وإنتاج مجلة «البُعرة الهندسية» بالكامل — تنسيق وطباعة وهوية بصرية — الصادرة عن جامعة الموصل.",
      "تسليم ملصقات ومرئيات اجتماعية لعملاء منهم شمس الأدب ورياضيات مصطفى وحوش الخان وقناة DDM وعسل الأجواد.",
    ],
  },
  "xp-02": {
    role: "مصمم واجهات",
    organization: "عمل حر (عن بُعد)",
    summary:
      "تصميم مشاريع واجهات في Adobe XD، منها تصوّر واجهة كامل لعلامة مطعم Anas Chicken.",
  },
  "xp-03": {
    role: "مطوّر أندرويد بلا برمجة",
    organization: "عمل حر (عن بُعد)",
    summary: "بناء تطبيقات أندرويد متعددة باستخدام Sketchware.",
    highlights: [
      "تطوير تطبيق مدرسي استُخدم لإيصال الواجبات والإعلانات عن بُعد خلال جائحة كوفيد-19.",
    ],
  },
  "xp-04": {
    role: "أخصائي Microsoft Office",
    organization: "عمل حر (عن بُعد)",
    summary:
      "إعداد تقارير ومستندات وعروض تقديمية للعملاء باستخدام Word و PowerPoint.",
  },
  "xp-05": {
    role: "مدرّس رياضيات",
    organization: "قناة مجتمعية على Telegram",
    summary:
      "أدير قناة مجانية لدعم طلاب السادس الإعدادي في الرياضيات — أسئلة تدريبية والإجابة عن الاستفسارات وإرشاد للامتحان النهائي.",
  },
};
export const arExperiences: Experience[] = defaultExperiences.map((e) => ({
  ...e,
  ...experienceById[e.id],
}));

const educationById: Record<string, Partial<Education>> = {
  "ed-01": {
    institution: "جامعة الموصل",
    degree: "بكالوريوس هندسة الميكاترونكس (قيد الدراسة)",
    field: "هندسة الميكاترونكس",
    location: "الموصل، العراق",
    details:
      "دراسة تكامل الأنظمة الميكانيكية والكهربائية والبرمجية — بلغتي C++ و Python كأدوات عمل.",
  },
  "ed-02": {
    institution: "إعدادية نينوى للمتميزين",
    degree: "التعليم الثانوي",
    location: "الموصل، العراق",
    details:
      "تكريم من مديرية تربية نينوى للتفوّق الأكاديمي في السنة الأخيرة (2024). وإعفاء كامل من الامتحانات النهائية في الخامس الإعدادي (2023).",
  },
};
export const arEducation: Education[] = defaultEducation.map((e) => ({
  ...e,
  ...educationById[e.id],
}));

const certById: Record<string, [string, string]> = {
  "ct-01": ["دورة تدريب المدربين (40 ساعة)", "مشكاة التعليمية"],
  "ct-02": ["عناصر الذكاء الاصطناعي للأعمال (4 أسابيع)", "جامعة هلسنكي"],
  "ct-03": ["حوار الشباب القيادي — مشاركة افتراضية", "الأمم المتحدة"],
  "ct-04": ["دورة اللغة التركية (72 ساعة)", "نادي الإخاء التركماني"],
  "ct-05": ["دورة اللغة الإنجليزية (40 ساعة)", "مركز دار الحكمة"],
  "ct-06": ["مقدمة في Adobe Illustrator (20 ساعة)", "Mosul Space"],
  "ct-07": ["دورة MS Office (20 ساعة)", "C.G.T."],
  "ct-08": ["دورة MS Excel (20 ساعة)", "Y.S.P."],
  "ct-09": ["أساسيات التسويق الرقمي", "شهادة ورشة عمل"],
  "ct-10": ["أساسيات اللغة الألمانية (أسبوعان)", "I.V.O."],
  "ct-11": ["مسابقة الاستدامة الهندسية — مشاركة", "جامعة الموصل"],
  "ct-12": ["مجلة «نور آرت» — مشاركة", "مجلة نور آرت"],
};
export const arCertifications: Certification[] = defaultCertifications.map(
  (c) => ({
    ...c,
    title: certById[c.id]?.[0] ?? c.title,
    issuer: certById[c.id]?.[1] ?? c.issuer,
  }),
);

const NOTE_AR =
  "\n\n*ستُضاف تفاصيل الإنتاج ومرئيات دراسة الحالة هذه لاحقاً من قبل صاحب العمل.*";

const projectBySlug: Record<string, Partial<ProjectDetail>> = {
  "al-burah-engineering-magazine": {
    title: "مجلة البُعرة الهندسية",
    tagline:
      "إنتاج تحريري كامل لمجلة هندسية جامعية — تنسيق وطباعة وهوية بصرية.",
    problem:
      "على المجلة الهندسية الجامعية أن تجعل المادة التقنية الكثيفة قابلة للقراءة — وأن تبدو موثوقة بما يكفي لتمثّل المؤسسة في الطباعة. احتاجت جامعة الموصل إلى إنتاج كامل جاهز للنشر، لا مجرد صفحات مزخرفة." +
      NOTE_AR,
    solution:
      "صمّمتُ وأنتجتُ مجلة *البُعرة الهندسية* من البداية إلى النهاية: بنية الصفحات، والنظام الطباعي، والهوية البصرية التي تربط الأعداد ببعضها. بُنيت كل صفحة لإيقاع القراءة أولاً — الشبكات والتسلسل والفراغ تؤدي العمل بدل الزخرفة.",
    architecture:
      "- **نظام التنسيق** — شبكة متسقة تحكم المقالات الرئيسية والأعمدة والصور\n- **الطباعة** — تدرّج طباعي مضبوط للمحتوى التقني\n- **الهوية البصرية** — لغة الغلاف وعلامات الأقسام والعناصر المتكررة عبر الأعداد",
    challenges:
      "الإنتاج التحريري هندسة أنظمة بمواعيد نهائية: مساهمون كثر ومواد مصدرية غير متسقة وموعد طباعة ثابت. كان على الشبكة وقواعد الأسلوب أن تستوعب هذا التباين دون أن تتحوّل كل صفحة إلى تصميم فريد.",
    lessonsLearned:
      "نظام التصميم بقدر أسوأ صفحة فيه تحت ضغط الموعد. بناء القيود مبكراً — شبكات وأنماط وقوالب — هو ما يحفظ جودة موحّدة حين ينفد الوقت.",
  },
  "remote-school-app": {
    title: "تطبيق المدرسة عن بُعد",
    tagline:
      "تطبيق أندرويد بلا برمجة أبقى الواجبات والإعلانات تصل إلى الطلاب خلال جائحة كوفيد-19.",
    problem:
      "حين أُغلقت المدارس خلال جائحة كوفيد-19، لم يكن لدى المعلمين قناة موثوقة لتوزيع الواجبات والإعلانات على الطلاب في منازلهم.",
    solution:
      "بنيتُ تطبيق أندرويد باستخدام Sketchware يوصل الواجبات والإعلانات عن بُعد — خط تواصل عملي بين المدرسة والطلاب، أُطلق بأدوات بلا برمجة وبقيود واقعية." +
      NOTE_AR,
    architecture:
      "- **العميل** — تطبيق أندرويد بُني في Sketchware\n- **التوزيع** — تسليم مباشر لملف APK إلى أجهزة الطلاب\n- **تدفّق المحتوى** — ينشر المعلّمون ويستقبل الطلاب الواجبات والإعلانات داخل التطبيق",
    challenges:
      "الإطلاق لمستخدمين بأجهزة متفاوتة واتصال محدود يعني تفضيل البساطة: شاشات أقل، وحمولات خفيفة، وواجهة يستطيع مستخدم لأول مرة أن يتنقّل فيها.",
    lessonsLearned:
      "الأدوات أقل أهمية من النتائج. كانت المنصة بلا برمجة أسرع طريق مسؤول لحل مشكلة حقيقية عاجلة — والحكم الهندسي هو اختيارها عن قصد.",
  },
  "anas-chicken-app-ui": {
    title: "Anas Chicken — تصوّر واجهة تطبيق",
    tagline: "تصوّر واجهة كامل لعلامة مطعم صُمّم في Adobe XD.",
    problem:
      "تحتاج علامة المطعم إلى واجهة تطبيق تبدو مدروسة كطعامها — قوائم واضحة ومسارات طلب سريعة ولغة بصرية يعرفها الزبائن.",
    solution:
      "صمّمتُ تصوّر تجربة وواجهة المستخدم كاملاً لـ Anas Chicken في Adobe XD: مسارات الشاشات وتنسيق المكوّنات وحالات التفاعل، منظّمة كملف تصميم متماسك لا كنماذج منفصلة." +
      NOTE_AR,
    architecture:
      "- **المسارات** — التصفّح وتفاصيل الصنف ومسارات الطلب مرسومة قبل البكسل\n- **المكوّنات** — بطاقات وأزرار وأنماط قوائم قابلة لإعادة الاستخدام\n- **طبقة الهوية** — اختيارات اللون والخط تحمل هوية المطعم",
    challenges:
      "تتنافس صور الطعام مع الواجهة على الانتباه. كان على التخطيط أن يمنح التصوير مساحة مع إبقاء الإجراءات — الطلب والتنقّل — أساسية بوضوح.",
    lessonsLearned:
      "تصميم الواجهة هو ترتيب الأولويات مجسّداً: حين يكون كل شيء بارزاً لا يبرز شيء. تحديد ما يخسر هو العمل التصميمي الحقيقي.",
  },
  "math-tutoring-channel": {
    title: "قناة تدريس الرياضيات",
    tagline:
      "قناة Telegram مجانية ترشد طلاب السادس الإعدادي في الرياضيات والتحضير للامتحان النهائي.",
    problem:
      "يواجه طلاب السادس الإعدادي امتحانات نهائية عالية المخاطر، ويفتقر كثير منهم إلى مواد تدريبية منظّمة ومن يجيب عن أسئلتهم.",
    solution:
      "أدير قناة Telegram مجانية (منذ أكتوبر 2024) تقدّم أسئلة تدريبية وإجابات مباشرة عن استفسارات الطلاب وإرشاداً منظّماً للتحضير للامتحان النهائي.",
    architecture:
      "- **المحتوى** — أسئلة تدريبية منتقاة تطابق منهج الامتحان\n- **الدعم** — أسئلة وأجوبة مباشرة مع الطلاب\n- **الإيقاع** — إرشاد موقّت وفق السنة الدراسية وجدول الامتحانات",
    challenges:
      "التدريس عن بُعد يعني أن كل شرح يجب أن يقف بذاته — دون سبّورة ودون متابعة مضمونة. لا بدّ من هندسة الوضوح في كل منشور.",
    lessonsLearned:
      "شرح الشيء ببساطة هو أقوى اختبار لفهمه. التدريس يصقل مهارات التواصل ذاتها التي يتطلّبها التوثيق الهندسي.",
  },
};
export const arProjects: ProjectDetail[] = defaultProjects.map((p) => ({
  ...p,
  ...projectBySlug[p.slug],
}));

const galleryCat: Record<string, [string, string]> = {
  editorial: ["تحريري", "صفحات مجلات وأنظمة تنسيق وإنتاج طباعي."],
  "brand-posters": [
    "الهوية والملصقات",
    "ملصقات ومرئيات اجتماعية وأعمال هوية للعملاء.",
  ],
  "ui-ux": ["الواجهات", "تصوّرات واجهات ونماذج تفاعلية."],
  photography: ["التصوير", "أعمال تصوير فوتوغرافي وتحرير للصور."],
};
export const arGalleryCategories: GalleryCategory[] =
  defaultGalleryCategories.map((c) => ({
    ...c,
    name: galleryCat[c.slug]?.[0] ?? c.name,
    description: galleryCat[c.slug]?.[1] ?? c.description,
  }));

const galleryAltAr: Record<string, string> = {
  editorial: "عنصر نائب — عمل تحريري بانتظار الرفع",
  "brand-posters": "عنصر نائب — عمل ملصقات بانتظار الرفع",
  "ui-ux": "عنصر نائب — عمل واجهات بانتظار الرفع",
  photography: "عنصر نائب — تصوير بانتظار الرفع",
};
export const arGalleryImages: GalleryImage[] = defaultGalleryImages.map(
  (img) => ({
    ...img,
    alt: (img.categorySlug && galleryAltAr[img.categorySlug]) || img.alt,
  }),
);
