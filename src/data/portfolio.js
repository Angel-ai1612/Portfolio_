export const profile = {
  name: "Mohammed Abdul Rahman",
  initials: "MAR",
  title: "Software Engineer",
  bio:
    "I work across web interfaces, backend APIs, and applied machine learning. My projects include a compliance reporting pipeline, a sports media verification platform, and a civic tool built around verified election rules.",
  email: "abdulrahman161206@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohammed-abdul-rahman-958527329/",
  github: "https://github.com/Angel-ai1612",
};

export const skills = [
  {
    label: "Languages",
    detail: "Python, TypeScript, JavaScript",
  },
  {
    label: "Web & mobile",
    detail: "React, Next.js, Vite, Tailwind CSS, React Native",
  },
  {
    label: "Backend & APIs",
    detail: "FastAPI, Node.js, Express, background jobs with Celery",
  },
  {
    label: "Databases & search",
    detail: "PostgreSQL, SQLite, Supabase, Redis, Qdrant, Pinecone",
  },
  {
    label: "Applied AI & ML",
    detail: "Classification with scikit-learn, document text extraction with RapidOCR, retrieval-augmented generation, model evaluation",
  },
  {
    label: "Automation & deployment",
    detail: "Web crawling with Playwright and Scrapy, Docker, AWS ECS, GitHub Actions",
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
    status: "MVP complete · 93% classification accuracy",
    highlights: [
      "Scans websites in the background for features such as chatbots and recommendation tools.",
      "Uses EU AI Act rules to classify findings and show which requirements apply.",
      "Creates a report that explains what to fix first and suggests changes.",
    ],
  },
  {
    name: "RECORDLINE",
    summary:
      "A local tool for reviewing documents, spotting conflicting information, and asking questions with links back to the source.",
    tech: ["TypeScript", "Vite", "FastAPI", "SQLite", "RapidOCR"],
    github: "https://github.com/Angel-ai1612/RecordLine",
    signal: "Document review",
    highlights: [
      "Reads text from documents and scans so users can search across files.",
      "Connects related documents, flags conflicting information, and builds a timeline from dated events.",
      "Links answers to the original passages so users can check the evidence themselves.",
    ],
  },
  {
    name: "Node-Agent",
    summary:
      "A workspace that turns freelance conversations and notes into client records, project tasks, and possible invoice items.",
    tech: ["Next.js", "FastAPI", "Supabase", "Qdrant"],
    github: "https://github.com/Angel-ai1612/Node-Agent",
    signal: "Freelance operations",
    highlights: [
      "Pulls client names, projects, and deliverables out of unstructured messages.",
      "Identifies possible invoice items for review before billing.",
      "Shows active projects and overdue invoices in one dashboard.",
    ],
  },
  {
    name: "Attendance Risk Analyzer",
    summary:
      "ML system identifying students at risk of poor attendance using historical patterns, academic performance, and behavioral indicators.",
    tech: ["Python 3.11+", "scikit-learn", "Pandas", "NumPy", "Jupyter"],
    github: "https://github.com/Angel-ai1612/attendance-risk-analyzer.git",
    signal: "Attendance prediction",
    gradient: "from-cyan-200/80 via-white/65 to-lavender/70",
    highlights: [
      "Uses simulated student records to find patterns such as repeated absences and changes in attendance.",
      "Combines several models to group students by their estimated attendance risk.",
      "Shows what contributed to a flag and suggests ways to follow up.",
    ],
  },
  {
    name: "Election Path Assistant",
    summary:
      "Deterministic-first civic tech with Logic Sandwich architecture, zero AI-generated facts, and verified election rule packs.",
    tech: ["TypeScript", "JavaScript", "CSS", "HTML"],
    github: "https://github.com/Angel-ai1612/EPA.git",
    signal: "Civic information",
    gradient: "from-sage/90 via-white/70 to-cyan-100/80",
    highlights: [
      "Uses AI to understand the question, then looks up election facts in verified rule packs.",
      "Returns voting steps and deadlines from those rules.",
      "Keeps the rule-based answers available when AI features are turned off.",
    ],
  },
  {
    name: "SpoProof",
    summary:
      "AI-powered sports media verification platform with a 6-signal pipeline for images, videos, and articles.",
    tech: ["React + Vite", "Node + Express", "Supabase", "Redis", "Gemini"],
    github: "https://github.com/Angel-ai1612/gdgc-solutions.git",
    live: "https://spoproof.vercel.app",
    signal: "Sports media verification",
    gradient: "from-amber/40 via-white/75 to-cyan-100/80",
    highlights: [
      "Checks where an image came from and compares claims with trusted sports coverage.",
      "Examines video frames for signs of editing or manipulation.",
      "Shows which checks influenced the result so users can review the evidence.",
    ],
  },
  {
    name: "Budget Tracker",
    summary:
      "Smart expense prediction app for real-time tracking, overspending risk, budget recommendations, and educational ML forecasting.",
    tech: ["Flutter", "React Native", "TypeScript", "Firebase", "Python ML"],
    github: "https://github.com/Angel-ai1612/budget-tracker.git",
    signal: "Expense forecasting",
    gradient: "from-lavender/90 via-white/70 to-sage/80",
    status: "Academic mini project, educational use",
    highlights: [
      "Groups expenses by category and updates the charts when spending changes.",
      "Uses past spending to estimate how much a user may spend by month-end.",
      "Shows a warning when the estimate is higher than the monthly budget.",
    ],
  },
];

export const experience = [
  {
    role: "Google Build with AI Program",
    meta: "Google Developer Groups · 2024 · Active",
    body: "Experimenting with AI tools and building projects with the Google Developer Groups community.",
  },
  {
    role: "Virtual Prompt War",
    meta: "Active",
    body: "Practicing prompt strategy, model steering, and system design under competitive constraints.",
  },
  {
    role: "Open Source Contributor",
    meta: "GitHub contributions",
    body: "Making small improvements to open-source repositories, including typo fixes.",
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
