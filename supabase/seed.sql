-- ============================================================================
-- Seed — content extracted from the owner's CV (July 2026).
-- Mirrors src/lib/content/content-data.ts; JSON keys are camelCase because
-- they are validated against the Zod schemas in src/lib/content/types.ts.
--
-- Project/gallery images are not seeded — upload media through the admin
-- dashboard so files land in Supabase Storage with correct dimensions.
-- ============================================================================

insert into public.site_settings (key, value) values
(
  'profile',
  '{
    "fullName": "Taha Jasim Mohammed Syala",
    "headline": "Mechatronics Engineering Student & Multidisciplinary Designer",
    "shortBio": "Mechatronics engineering student at the University of Mosul with a working remote design practice — editorial design, brand visuals, UI/UX and no-code apps — now building the engineering depth to design intelligent machines.",
    "longBio": "I started working remotely in 2019, building Android apps with Sketchware — including a school app that kept homework and announcements flowing during the COVID-19 pandemic. That early start grew into a design practice: UI/UX projects in Adobe XD, brand and social visuals for clients across Mosul, and the complete production — layout, typography, visual identity — of the *Al-Bu''rah Engineering* magazine, published by the University of Mosul.\n\nIn late 2024 I began studying Mechatronics Engineering at the University of Mosul, bringing the discipline I learned in design — grids, hierarchy, intent — to circuits, code and mechanisms. I program in C++ and Python, and I''m most interested in the places where visual thinking and engineering precision overlap.\n\nAlongside my studies I run a free math-tutoring channel for preparatory-school students, because clear explanation is a skill worth practicing.",
    "missionStatement": "Bringing a designer''s eye to engineering — and an engineer''s rigor to design.",
    "location": "Mosul, Iraq",
    "email": "tahajasim.info@gmail.com",
    "phone": "+964 770 394 7744",
    "availability": "Open to freelance design work and engineering collaborations",
    "languages": [
      { "name": "Arabic", "level": "Native" },
      { "name": "English", "level": "B2" },
      { "name": "Turkish", "level": "B2" },
      { "name": "French", "level": "Basics" },
      { "name": "German", "level": "Basics" }
    ],
    "focusAreas": [
      "Mechatronics engineering fundamentals",
      "C++ & Python programming",
      "Editorial & brand design",
      "UI/UX design"
    ],
    "socials": {
      "github": "https://github.com/taha162",
      "linkedin": "https://www.linkedin.com/in/tjd162"
    },
    "resumeUrl": null
  }'::jsonb
),
(
  'hero',
  '{
    "eyebrow": "Mechatronics Engineering · University of Mosul",
    "specialties": ["Graphic Design", "UI/UX", "No-Code Apps", "C++ & Python"]
  }'::jsonb
),
(
  'metrics',
  '[
    { "label": "Years working remotely", "value": "7", "hint": "Freelance design & development since 2019" },
    { "label": "Client brands served", "value": "6+", "hint": "Editorial, identity and social media work" },
    { "label": "Courses & certifications", "value": "12", "hint": "From AI fundamentals to design tooling" },
    { "label": "Languages", "value": "5", "hint": "Arabic · English · Turkish · French · German" }
  ]'::jsonb
),
(
  'philosophy',
  '[
    { "title": "Design with intent", "description": "Every element must earn its place — in a magazine spread or a mechanism. If it has no purpose, it goes." },
    { "title": "Learn by shipping", "description": "Real projects with real users teach faster than tutorials. Ship, listen, iterate." },
    { "title": "Clarity is a feature", "description": "Whether tutoring math or presenting a design, the work isn''t finished until someone else understands it." },
    { "title": "Fundamentals compound", "description": "Typography grids, control theory, clean syntax — mastering basics makes every later skill cheaper to learn." }
  ]'::jsonb
),
(
  'awards',
  '[
    { "title": "Honored for academic excellence, final year of high school", "issuer": "Nineveh Directorate of Education", "year": "2024" },
    { "title": "Full exemption from final exams, fifth preparatory", "issuer": null, "year": "2023" },
    { "title": "1st place, Turkish language course", "issuer": null, "year": "2022" }
  ]'::jsonb
),
(
  'workshops',
  '[
    { "title": "Virtual Youth Lead Dialogue", "organizer": "United Nations" },
    { "title": "The Design Journey: From Sketch to Interactive Prototype", "organizer": "GDG Al-Iraqia" },
    { "title": "Introduction to IELTS", "organizer": "The Station" },
    { "title": "Emotional Intelligence", "organizer": "Y.S.P. Organization" }
  ]'::jsonb
)
on conflict (key) do nothing;

insert into public.skills (category, name, level, sort_order) values
('Design', 'Adobe Illustrator', null, 0),
('Design', 'Adobe XD', null, 1),
('Design', 'Adobe InDesign', null, 2),
('Design', 'Canva', null, 3),
('Programming', 'C++', null, 0),
('Programming', 'Python', null, 1),
('Media', 'Photography', null, 0),
('Media', 'Photo editing', null, 1),
('Media', 'Video editing (basics)', null, 2),
('Productivity', 'Microsoft Word', null, 0),
('Productivity', 'Microsoft PowerPoint', null, 1),
('Productivity', 'Microsoft Excel', null, 2),
('Professional', 'Team leadership', null, 0),
('Professional', 'Effective communication', null, 1),
('Professional', 'Teamwork & collaboration', null, 2),
('Professional', 'Emotional intelligence', null, 3),
('Professional', 'Problem solving', null, 4);

insert into public.experiences
  (kind, role, organization, location, start_date, end_date, summary, highlights, technologies, sort_order)
values
(
  'work',
  'Graphic Designer',
  'Freelance (Remote)',
  'Mosul, Iraq',
  '2023-07-01',
  null,
  'Independent design practice covering editorial production, posters and social media visuals.',
  array[
    'Designed and fully produced the Al-Bu''rah Engineering magazine — layout, typography and visual identity — published by the University of Mosul.',
    'Delivered posters and social media visuals for clients including Shams Al-Adab, Mustafa''s Math, Hosh Al-Khan, DDM Channel and Alajwad Honey.'
  ],
  array['Adobe InDesign', 'Adobe Illustrator', 'Canva'],
  0
),
(
  'work',
  'UI Designer',
  'Freelance (Remote)',
  null,
  '2022-01-01',
  '2023-02-01',
  'Designed UI/UX projects in Adobe XD, including a complete interface concept for the Anas Chicken restaurant brand.',
  array[]::text[],
  array['Adobe XD'],
  1
),
(
  'work',
  'No-Code Android Developer',
  'Freelance (Remote)',
  null,
  '2019-07-01',
  '2022-05-01',
  'Built multiple Android applications with Sketchware.',
  array[
    'Developed a school app used to deliver homework and announcements remotely during the COVID-19 pandemic.'
  ],
  array['Sketchware', 'Android'],
  2
),
(
  'work',
  'Microsoft Office Specialist',
  'Freelance (Remote)',
  null,
  '2019-06-01',
  null,
  'Produce reports, documents and presentations for clients using Microsoft Word and PowerPoint.',
  array[]::text[],
  array['Microsoft Word', 'Microsoft PowerPoint'],
  3
),
(
  'volunteer',
  'Math Tutor',
  'Telegram community channel',
  null,
  '2024-10-01',
  null,
  'Run a free channel supporting sixth-preparatory students in mathematics — practice exam questions, answering inquiries and final-exam guidance.',
  array[]::text[],
  array[]::text[],
  4
);

insert into public.education
  (institution, degree, field, location, start_date, end_date, details, sort_order)
values
(
  'University of Mosul',
  'B.Sc. Mechatronics Engineering (in progress)',
  'Mechatronics Engineering',
  'Mosul, Iraq',
  '2024-11-01',
  null,
  'Studying the integration of mechanical, electrical and software systems — with C++ and Python as working languages.',
  0
),
(
  'Nineveh Secondary School for Superior Students',
  'Secondary education',
  '',
  'Mosul, Iraq',
  '2018-10-01',
  '2024-10-01',
  'Honored by the Nineveh Directorate of Education for academic excellence in the final year (2024). Awarded full exemption from final exams in fifth preparatory (2023).',
  1
);

insert into public.certifications (title, issuer, issue_date, sort_order) values
('TOT Course (40 hrs)', 'Meshkat Education', null, 0),
('Elements of AI for Business (4 weeks)', 'University of Helsinki', null, 1),
('Youth Lead Dialogue — Virtual Participation', 'United Nations', null, 2),
('Turkish Language Course (72 hrs)', 'Turkmen Brotherhood Club', null, 3),
('English Language Course (40 hrs)', 'Dar Al-Hikma Center', null, 4),
('Introduction to Adobe Illustrator (20 hrs)', 'Mosul Space', null, 5),
('MS Office Course (20 hrs)', 'C.G.T.', null, 6),
('MS Excel Course (20 hrs)', 'Y.S.P.', null, 7),
('Digital Marketing Fundamentals', 'Workshop certificate', null, 8),
('Basics of German Language (2 weeks)', 'I.V.O.', null, 9),
('Engineering Sustainability Competition — Participation', 'University of Mosul', null, 10),
('“Noor Art” Magazine — Participation', 'Noor Art Magazine', null, 11);

insert into public.projects
  (slug, title, tagline, status, featured, problem, solution, architecture, challenges,
   lessons_learned, technologies, github_url, metrics, sort_order)
values
(
  'al-burah-engineering-magazine',
  'Al-Bu''rah Engineering Magazine',
  'Complete editorial production of a university engineering magazine — layout, typography and visual identity.',
  'published',
  true,
  E'A university engineering magazine has to make dense technical material readable — and look credible enough to represent the institution in print. The University of Mosul needed a complete, publication-ready production, not just decorated pages.\n\n*Detailed production notes and visuals for this case study will be added by the owner.*',
  'Designed and fully produced the *Al-Bu''rah Engineering* magazine end-to-end: page architecture, typographic system, and the visual identity that ties issues together. Every spread was built for reading rhythm first — grids, hierarchy and whitespace doing the work instead of ornament.',
  E'- **Layout system** — a consistent grid governing feature articles, columns and imagery\n- **Typography** — a restrained type hierarchy tuned for technical content\n- **Visual identity** — cover language, section markers and recurring motifs that survive across issues',
  'Editorial production is systems engineering with deadlines: many contributors, inconsistent source material, and a fixed print date. The grid and style rules had to absorb that variability without each page becoming a one-off design.',
  'A design system is only as good as its worst page under deadline pressure. Building constraints early — grids, styles, templates — is what keeps quality uniform when time runs out.',
  array['Adobe InDesign', 'Adobe Illustrator', 'Editorial design', 'Typography'],
  null,
  '[]'::jsonb,
  0
),
(
  'remote-school-app',
  'Remote School App',
  'A no-code Android app that kept homework and announcements flowing to students during the COVID-19 pandemic.',
  'published',
  true,
  'When schools closed during the COVID-19 pandemic, teachers had no reliable channel to distribute homework and announcements to students at home.',
  E'Built an Android app with Sketchware that delivered homework and announcements remotely — a working communication line between school and students, shipped with no-code tooling and real-world constraints.\n\n*Detailed production notes and visuals for this case study will be added by the owner.*',
  E'- **Client** — native Android app assembled in Sketchware\n- **Distribution** — direct APK delivery to students'' devices\n- **Content flow** — teachers publish; students receive homework and announcements in-app',
  'Shipping for users with mixed devices and limited connectivity meant favoring simplicity: fewer screens, lightweight payloads, and an interface a first-time smartphone user could navigate.',
  'Tools matter less than outcomes. A no-code stack was the fastest responsible path to solving an urgent, real problem — engineering judgment is choosing it deliberately.',
  array['Sketchware', 'Android'],
  null,
  '[]'::jsonb,
  1
),
(
  'anas-chicken-app-ui',
  'Anas Chicken — App UI Concept',
  'A complete restaurant-brand interface concept designed in Adobe XD.',
  'published',
  true,
  'A restaurant brand needs an app interface that feels as considered as its food — clear menus, fast ordering paths and a visual language customers recognize.',
  E'Designed the full UI/UX concept for Anas Chicken in Adobe XD: screen flows, component styling and interaction states, organized as a coherent design file rather than isolated mockups.\n\n*Detailed production notes and visuals for this case study will be added by the owner.*',
  E'- **Flows** — browsing, item detail and ordering paths mapped before pixels\n- **Components** — reusable cards, buttons and list patterns across screens\n- **Brand layer** — color and type choices carrying the restaurant''s identity',
  'Food imagery competes with UI for attention. The layout had to give photography room while keeping actions — ordering, navigation — unmistakably primary.',
  'Interface design is prioritization made visible: when everything is prominent, nothing is. Deciding what loses is the real design work.',
  array['Adobe XD', 'UI/UX'],
  null,
  '[]'::jsonb,
  2
),
(
  'math-tutoring-channel',
  'Math Tutoring Channel',
  'A free Telegram channel guiding sixth-preparatory students through mathematics and final-exam preparation.',
  'published',
  false,
  'Sixth-preparatory students face high-stakes final exams, and many lack access to structured practice material and someone to answer questions.',
  'Run a free Telegram channel (since October 2024) providing practice exam questions, direct answers to students'' inquiries, and structured guidance for final-exam preparation.',
  E'- **Content** — curated practice questions matched to the exam syllabus\n- **Support** — direct Q&A with students\n- **Cadence** — guidance paced to the school year and exam calendar',
  'Teaching at a distance means every explanation must stand on its own — no whiteboard, no follow-up guaranteed. Clarity has to be engineered into each post.',
  'Explaining something simply is the strongest test of understanding it. Tutoring sharpens the same communication skills engineering documentation demands.',
  array['Telegram', 'Education'],
  null,
  '[]'::jsonb,
  3
);

insert into public.gallery_categories (slug, name, description, sort_order) values
('editorial', 'Editorial', 'Magazine spreads, layout systems and print production.', 0),
('brand-posters', 'Brand & Posters', 'Posters, social media visuals and identity work for clients.', 1),
('ui-ux', 'UI/UX', 'Interface concepts and interactive prototypes.', 2),
('photography', 'Photography', 'Photography and photo editing work.', 3);
