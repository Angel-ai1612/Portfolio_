export const profile = {
  name: "Mohammed Abdul Rahman",
  initials: "MAR",
  title: "AI/ML Engineer | AI System Builder | AI Product Developer",
  bio:
    "I design and build high-impact digital experiences powered by modern web technologies and AI. My work blends performance, interaction, and intelligent systems to create products that don't just work - they stand out.",
  email: "abdulrahman161206@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohammed-abdul-rahman-958527329/",
  github: "https://github.com/Angel-ai1612",
};

export const skills = [
  {
    label: "Frontend",
    value: 88,
    detail: "React, Next.js, Tailwind CSS, Vite",
    tint: "cyan",
  },
  {
    label: "Backend",
    value: 84,
    detail: "FastAPI, Node.js, PostgreSQL, Redis",
    tint: "amber",
  },
  {
    label: "AI/ML",
    value: 87,
    detail: "LLM systems, RAG, classifiers, evaluation",
    tint: "lavender",
  },
  {
    label: "DevOps",
    value: 76,
    detail: "Docker, AWS ECS, CI/CD, Terraform",
    tint: "sage",
  },
];

export const projects = [
  {
    name: "ReguScan",
    summary:
      "EU AI Act compliance scanner that crawls websites, detects AI-powered features, classifies risk, and generates remediation-ready compliance reports.",
    tech: [
      "FastAPI",
      "Next.js 14",
      "Playwright",
      "Scrapy",
      "Celery",
      "Redis",
      "PostgreSQL",
      "Pinecone",
      "GPT-4o-mini",
      "Claude Haiku",
      "Docker",
      "AWS ECS",
    ],
    github: "https://github.com/Angel-ai1612/ReguScan",
    signal: "EU AI Act risk scanner",
    gradient: "from-cyan-200/85 via-white/75 to-amber/35",
    status: "MVP complete - 93% classification accuracy",
    highlights: [
      "Built automated Playwright and Scrapy crawling to detect chatbots, biometric systems, recommendation engines, and emotion-recognition flows.",
      "Designed a dual-LLM engine with GPT-4o-mini, Claude Haiku, and a deterministic Articles 5, 6, and 50 fallback for grounded risk classification.",
      "Added Pinecone semantic retrieval over regulation text and case law to reduce hallucinations in compliance reasoning.",
      "Engineered Celery and Redis parallel scanning with retries, progress tracking, rate limiting, Docker services, AWS ECS Fargate deployment, and GitHub Actions CI/CD.",
      "Generated PDF gap reports with severity-tiered remediation suggestions and copy-paste code snippets for SMB and mid-market teams.",
    ],
  },
  {
    name: "Attendance Risk Analyzer",
    summary:
      "ML system identifying students at risk of poor attendance using historical patterns, academic performance, and behavioral indicators.",
    tech: ["Python 3.11+", "scikit-learn", "Pandas", "NumPy", "Jupyter"],
    github: "https://github.com/Angel-ai1612/attendance-risk-analyzer.git",
    signal: "Student risk intelligence",
    gradient: "from-cyan-200/80 via-white/65 to-lavender/70",
  },
  {
    name: "Election Path Assistant",
    summary:
      "Deterministic-first civic tech with Logic Sandwich architecture, zero AI-generated facts, and verified election rule packs.",
    tech: ["TypeScript", "JavaScript", "CSS", "HTML"],
    github: "https://github.com/Angel-ai1612/EPA.git",
    signal: "Verified civic logic",
    gradient: "from-sage/90 via-white/70 to-cyan-100/80",
  },
  {
    name: "SpoProof",
    summary:
      "AI-powered sports media verification platform with a 6-signal pipeline for images, videos, and articles.",
    tech: ["React + Vite", "Node + Express", "Supabase", "Redis", "Gemini"],
    github: "https://github.com/Angel-ai1612/gdgc-solutions.git",
    live: "https://spoproof.vercel.app",
    signal: "Media verification in seconds",
    gradient: "from-amber/40 via-white/75 to-cyan-100/80",
  },
  {
    name: "Budget Tracker",
    summary:
      "Smart expense prediction app for real-time tracking, overspending risk, budget recommendations, and educational ML forecasting.",
    tech: ["Flutter", "React Native", "TypeScript", "Firebase", "Python ML"],
    github: "https://github.com/Angel-ai1612/budget-tracker.git",
    signal: "End-of-month expense prediction",
    gradient: "from-lavender/90 via-white/70 to-sage/80",
    status: "Academic mini project, educational use",
  },
];

export const experience = [
  {
    role: "Google Build with AI Program",
    meta: "Google Developer Groups - 2024, active",
    body: "Building practical AI product instincts through fast experimentation, applied tooling, and community-led delivery.",
  },
  {
    role: "Virtual Prompt War",
    meta: "Active",
    body: "Practicing prompt strategy, model steering, and system design under competitive constraints.",
  },
  {
    role: "Open Source Contributor",
    meta: "GitHub contributions",
    body: "Shipping small but useful repository improvements, including typo fixes and contribution hygiene.",
  },
];

export const layoutPlan = [
  {
    section: "Hero",
    strategy:
      "Glass navigation, generative initials avatar, floating particles, spring entrance, and magnetic call-to-action buttons.",
  },
  {
    section: "Skills",
    strategy:
      "Liquid-fill skill meters with scroll-triggered spring reveals and numeric confidence labels.",
  },
  {
    section: "Projects",
    strategy:
      "Glass project cards with cursor tilt, preview panels, hover zoom, and direct GitHub/live actions.",
  },
  {
    section: "Experience",
    strategy:
      "Soft timeline with staggered glass plates and calm ambient background motion.",
  },
  {
    section: "Contact",
    strategy:
      "Large recruiter-friendly contact surface with tactile buttons and accessible focus states.",
  },
];

export const assetRecommendations = [
  "Hero loop: abstract sunlit glass caustics, pale cream and misty cyan, slow camera drift, 12s seamless loop.",
  "Project previews: create crisp 16:10 screenshots for each GitHub project and place them in public/projects/.",
  "Texture prompt: translucent liquid glass sheets over warm morning light, soft refraction, subtle cyan highlights, no dark background.",
];
