-- ============================================================================
-- Seed — PLACEHOLDER content mirroring src/lib/content/placeholders.ts
--
-- Replace every value below with real data extracted from the owner's CV
-- (or edit it later through the admin dashboard). JSON keys are camelCase
-- because they are validated against the Zod schemas in
-- src/lib/content/types.ts.
--
-- Note: project/gallery images are not seeded — upload media through the
-- admin dashboard so files land in Supabase Storage with correct dimensions.
-- ============================================================================

insert into public.site_settings (key, value) values
(
  'profile',
  '{
    "fullName": "Your Name",
    "headline": "Mechatronics Engineer",
    "shortBio": "Mechatronics engineer working across embedded systems, robotics and control — turning precise requirements into reliable machines.",
    "longBio": "This biography is placeholder copy awaiting the owner''s CV. It should describe the engineer''s background, the systems they have built, and the standards they hold their work to.",
    "missionStatement": "Designing electromechanical systems where hardware, firmware and control software behave as one coherent machine.",
    "location": "City, Country",
    "email": "omegatronteam@gmail.com",
    "availability": "Open to engineering opportunities",
    "languages": [
      { "name": "English", "level": "Professional" },
      { "name": "Second language", "level": "Native" }
    ],
    "researchInterests": [
      "Robot kinematics & motion control",
      "Embedded real-time systems",
      "Sensor fusion",
      "Industrial automation"
    ],
    "socials": {
      "github": "https://github.com/your-handle",
      "linkedin": "https://www.linkedin.com/in/your-handle"
    },
    "resumeUrl": null
  }'::jsonb
),
(
  'hero',
  '{
    "eyebrow": "Portfolio / Engineering Index",
    "specialties": ["Robotics", "Embedded Systems", "Control Engineering", "CAD & Simulation"]
  }'::jsonb
),
(
  'metrics',
  '[
    { "label": "Engineering projects", "value": "12+", "hint": "Across robotics, embedded and automation" },
    { "label": "Years building systems", "value": "4", "hint": "Hands-on hardware and software" },
    { "label": "Disciplines integrated", "value": "3", "hint": "Mechanical · Electrical · Software" },
    { "label": "Certifications", "value": "5", "hint": "Professional and academic" }
  ]'::jsonb
),
(
  'philosophy',
  '[
    { "title": "Precision before polish", "description": "A system that measures well is worth more than one that demos well. Tolerances, budgets and failure modes are decided before aesthetics." },
    { "title": "Design for the failure case", "description": "Every actuator stalls, every sensor drifts, every link drops. Good machines are defined by how they behave when that happens." },
    { "title": "Simplicity is a spec", "description": "Part count, code paths and interfaces are budgets. Anything that can be removed without losing capability gets removed." },
    { "title": "Document like a teammate", "description": "Schematics, commit messages and test procedures are written for the next engineer — including a future version of yourself." }
  ]'::jsonb
)
on conflict (key) do nothing;

insert into public.skills (category, name, level, sort_order) values
('Programming', 'C / C++ (embedded)', 90, 0),
('Programming', 'Python', 85, 1),
('Programming', 'MATLAB / Simulink', 80, 2),
('Programming', 'TypeScript', 60, 3),
('Embedded & Control', 'STM32 / ARM Cortex-M', 85, 0),
('Embedded & Control', 'RTOS (FreeRTOS)', 75, 1),
('Embedded & Control', 'PID & state-space control', 80, 2),
('Embedded & Control', 'CAN / SPI / I²C / UART', 85, 3),
('Robotics', 'ROS 2', 75, 0),
('Robotics', 'Kinematics & trajectory planning', 70, 1),
('Robotics', 'Computer vision (OpenCV)', 65, 2),
('Design & Simulation', 'SolidWorks', 85, 0),
('Design & Simulation', 'Fusion 360', 75, 1),
('Design & Simulation', 'PCB design (KiCad / Altium)', 70, 2),
('Design & Simulation', 'FEA fundamentals', 60, 3),
('Engineering Practices', 'Version control (Git)', null, 0),
('Engineering Practices', 'Test & validation procedures', null, 1),
('Engineering Practices', 'Technical documentation', null, 2);

insert into public.experiences
  (kind, role, organization, location, start_date, end_date, summary, highlights, technologies, sort_order)
values
(
  'work',
  'Mechatronics Engineer',
  'Placeholder Robotics Co.',
  'City, Country',
  '2024-06-01',
  null,
  'Placeholder position awaiting CV data. Describe ownership: the subsystem designed, the team size, and the measurable outcome.',
  array[
    'Owned an electromechanical subsystem from requirements through validation.',
    'Reduced a key cycle-time or error metric — quantify it from the CV.',
    'Wrote firmware and test procedures adopted by the wider team.'
  ],
  array['STM32', 'C++', 'ROS 2', 'SolidWorks'],
  0
),
(
  'internship',
  'Engineering Intern',
  'Placeholder Automation GmbH',
  'City, Country',
  '2023-06-01',
  '2023-09-01',
  'Placeholder internship awaiting CV data. Interns rarely own systems — describe the contribution and what was learned instead.',
  array[
    'Instrumented a test rig and automated its data collection.',
    'Assisted commissioning of a production line cell.'
  ],
  array['Python', 'PLC', 'Sensors'],
  1
),
(
  'volunteer',
  'Robotics Team Lead',
  'University Robotics Society',
  null,
  '2022-09-01',
  '2024-05-01',
  'Placeholder leadership entry awaiting CV data — competitions, team size, results.',
  array[
    'Led a multidisciplinary student team through a full build season.',
    'Placed in a national or international competition — cite the real result.'
  ],
  array['Arduino', 'CAD', 'Project management'],
  2
);

insert into public.education
  (institution, degree, field, location, start_date, end_date, details, sort_order)
values
(
  'University Name',
  'B.Sc. Mechatronics Engineering',
  'Mechatronics',
  'City, Country',
  '2020-09-01',
  '2024-06-01',
  'Placeholder — add GPA/honours if strong, thesis title, and the most relevant coursework (control theory, embedded systems, machine design).',
  0
);

insert into public.certifications (title, issuer, issue_date, sort_order) values
('Placeholder Certification Title', 'Issuing Organization', '2024-01-01', 0),
('Second Placeholder Certification', 'Issuing Organization', '2023-06-01', 1);

insert into public.projects
  (slug, title, tagline, status, featured, problem, solution, architecture, challenges,
   lessons_learned, technologies, github_url, metrics, sort_order)
values
(
  'six-axis-robotic-arm',
  'Six-Axis Robotic Arm',
  'Desktop-scale manipulator with closed-loop joint control and a custom motion planner.',
  'published',
  true,
  E'Placeholder project awaiting CV data.\n\nDescribe the constraint that made this hard: payload target, repeatability requirement, budget ceiling, or timeline.',
  'Describe the system that was built: mechanical architecture, actuation choices, control topology and how the pieces communicate.',
  E'- **Mechanical** — placeholder for the joint/link design decisions\n- **Electronics** — placeholder for the driver and sensing architecture\n- **Firmware** — placeholder for the control loop structure and rates\n- **Software** — placeholder for the planning and UI layer',
  'Describe the hardest problem honestly — resonance, backlash, thermal drift, EMI — and how it was diagnosed and resolved.',
  'The lesson a senior engineer would take away. What would be designed differently next time?',
  array['STM32', 'C++', 'ROS 2', 'SolidWorks', 'CAN bus'],
  'https://github.com/your-handle/placeholder-arm',
  '[
    { "label": "Repeatability", "value": "±0.1", "hint": "mm, measured at full reach" },
    { "label": "Control loop", "value": "1 kHz", "hint": "per-joint closed loop" },
    { "label": "Payload", "value": "0.5 kg", "hint": "continuous at rated speed" }
  ]'::jsonb,
  0
),
(
  'autonomous-line-inspection-rover',
  'Autonomous Inspection Rover',
  'Vision-guided rover for automated inspection with on-board anomaly detection.',
  'published',
  true,
  'Placeholder — the inspection task, environment constraints and why manual inspection fell short.',
  'Placeholder — chassis design, sensing stack, navigation approach and the inspection pipeline.',
  E'- **Locomotion** — placeholder\n- **Perception** — placeholder\n- **Navigation** — placeholder\n- **Reporting** — placeholder',
  'Placeholder — lighting variance, wheel slip, battery budget…',
  'Placeholder.',
  array['Raspberry Pi', 'Python', 'OpenCV', 'Fusion 360'],
  null,
  '[
    { "label": "Coverage rate", "value": "3×", "hint": "vs. manual inspection baseline" },
    { "label": "Detection precision", "value": "94%", "hint": "on the validation set" }
  ]'::jsonb,
  1
),
(
  'precision-motion-test-bench',
  'Precision Motion Test Bench',
  'Instrumented rig for characterizing actuators — automated sweeps, live telemetry, repeatable reports.',
  'published',
  true,
  'Placeholder — why ad-hoc actuator testing produced unreliable, unrepeatable data.',
  'Placeholder — fixture design, sensing chain, automation firmware and the reporting pipeline.',
  E'- **Fixture** — placeholder\n- **DAQ** — placeholder\n- **Automation** — placeholder',
  'Placeholder — calibration drift, noise floor, synchronization.',
  'Placeholder.',
  array['STM32', 'C', 'Python', 'KiCad'],
  'https://github.com/your-handle/placeholder-bench',
  '[
    { "label": "Measurement noise", "value": "-40 dB", "hint": "after shielding redesign" },
    { "label": "Test throughput", "value": "8×", "hint": "vs. manual characterization" }
  ]'::jsonb,
  2
),
(
  'smart-greenhouse-controller',
  'Smart Greenhouse Controller',
  'Distributed climate control with sensor fusion and fail-safe actuation.',
  'draft',
  false,
  'Placeholder.',
  'Placeholder.',
  '- placeholder',
  'Placeholder.',
  'Placeholder.',
  array['ESP32', 'C++', 'MQTT', 'PCB design'],
  null,
  '[]'::jsonb,
  3
);

insert into public.gallery_categories (slug, name, description, sort_order) values
('robotics', 'Robotics', 'Manipulators, rovers and their subsystems.', 0),
('electronics', 'Electronics', 'Boards, wiring and bring-up benches.', 1),
('cad', 'CAD & Simulation', 'Models, drawings and analysis results.', 2),
('workshop', 'Workshop', 'Fabrication, assembly and test in progress.', 3);
