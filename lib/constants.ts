// ─── Profile ───────────────────────────────────────────────────────────────
export const PROFILE = {
  name: "Vasanthi A",
  role: "Tech Consultant",
  company: "ZS",
  location: "Toronto, Ontario, Canada",
  flag: "\u{1F1E8}\u{1F1E6}",
  target: "Product Leadership in Healthcare Analytics",
  background: "Software Engineering \u2192 Data Analytics \u2192 Product Management",
  education: "M.S. Management Information Systems, University of Illinois at Chicago",
  journey: "India \u2192 Chicago \u2192 New York \u2192 Toronto",
  currently:
    "Building scalable data products and driving strategic analytics initiatives at ZS",
  certifications: [
    "Tableau Data Scientist",
    "SQL Server: Triggers, Stored Procedures and Functions",
    "SQL Server 2008 Essential Training",
    "Programming Foundations: Databases",
  ],
  tools: [
    "SQL",
    "Tableau",
    "Python",
    "QlikSense",
    "SAS VA",
    "InfluxDB",
    "Grafana",
    "Jira",
  ],
  hasHeadshot: true,
  easterEggWord: "zs",
};

// ─── Hero ───────────────────────────────────────────────────────────────────
export const HERO = {
  tagline: "DATA PRODUCTS \u00B7 HEALTHCARE ANALYTICS \u00B7 CROSS-FUNCTIONAL LEADERSHIP",
  wordStatement: [
    "I", "build", "data", "products", "that", "drive", "decisions.",
    "Six", "years", "leading", "complex,", "multi-disciplinary",
    "product", "initiatives", "across", "healthcare", "and", "technology",
    "\u2014", "from", "stakeholder", "discovery", "to", "scalable",
    "analytics", "delivery.",
  ],
};

// ─── Metrics (5 cards — all from source, zero invented) ─────────────────────
export const METRICS = [
  {
    label: "REPORTING TIME CUT",
    displayValue: "70%",
    progress: 95,
    progressLabel: "automated manual reports via QlikSense & SAS VA",
    trend: "down" as const,
  },
  {
    label: "DATA SHARING GAINS",
    displayValue: "50%",
    progress: 80,
    progressLabel: "real-time connection between InfluxDB & Python API",
    trend: "up" as const,
  },
  {
    label: "QA ISSUES REDUCED",
    displayValue: "40%",
    progress: 70,
    progressLabel: "SQL-driven QA/QC framework",
    trend: "down" as const,
  },
  {
    label: "EMPLOYEE PRODUCTIVITY",
    displayValue: "+30%",
    progress: 75,
    progressLabel: "HR 360\u00B0 Workforce Analytics product",
    trend: "up" as const,
  },
  {
    label: "MACHINE FAILURES SAVED",
    displayValue: "30%",
    progress: 60,
    progressLabel: "IoT monitoring with InfluxDB & Grafana",
    trend: "down" as const,
  },
];

// ─── Career (3 roles + NEXT target) ────────────────────────────────────────
export const CAREER = [
  {
    stage: "FOUNDATION",
    stageColor: "#94a3b8",
    company: "Larsen & Toubro Infotech",
    role: "Software Engineer (Technology Business Analyst)",
    dates: "Jul 2017 \u2013 Jul 2019",
    location: "Pune, India",
    win: "Built BI dashboards and performed end-to-end functional testing of complex software systems across insurance domains, enhancing stability and user satisfaction.",
    metric: "",
    isCurrent: false,
    isTarget: false,
  },
  {
    stage: "GROWTH",
    stageColor: "#f59e0b",
    company: "Bosch Rexroth",
    role: "Data Analyst Intern (Capstone)",
    dates: "Jan 2021 \u2013 May 2021",
    location: "Chicago, IL",
    win: "Automated an IoT monitoring system with end-to-end data pipelines, alert notifications, and statistical process control for real-time machine health.",
    metric: "30% fewer machine failures \u00B7 50% better data sharing",
    isCurrent: false,
    isTarget: false,
  },
  {
    stage: "LEADERSHIP",
    stageColor: "#2563eb",
    company: "ZS",
    role: "Tech Consultant",
    dates: "Jul 2021 \u2013 Present",
    location: "Toronto, ON",
    win: "Leading multi-disciplinary teams driving strategic initiatives to deliver scalable data products and insights across business units. Own product lifecycle management from stakeholder discovery to delivery.",
    metric: "",
    isCurrent: true,
    isTarget: false,
  },
  {
    stage: "NEXT",
    stageColor: "#2563eb",
    company: "Your Company",
    role: "Next Challenge",
    dates: "",
    location: "",
    win: "Next role. Actively exploring.",
    metric: "",
    isCurrent: false,
    isTarget: true,
  },
];

// ─── Skills (5) ─────────────────────────────────────────────────────────────
export const SKILLS = [
  { name: "Product Management", level: 90, example: "End-to-end product lifecycle at ZS" },
  { name: "Data Analytics & Visualization", level: 85, example: "IoT pipelines, BI dashboards, Tableau" },
  { name: "Cross-functional Leadership", level: 88, example: "Multi-disciplinary team leadership at ZS" },
  { name: "SQL & Databases", level: 82, example: "SQL views, procedures, QA/QC frameworks" },
  { name: "Healthcare Technology", level: 80, example: "Pharma consulting & analytics solutions" },
];

// ─── Value Props (1 large, 2 medium) ────────────────────────────────────────
export const VALUE_PROPS = [
  {
    title: "Data Product Strategy",
    description:
      "I translate business problems into scalable data products. From stakeholder discovery and requirements gathering through delivery and performance optimization \u2014 owning the full product lifecycle to ensure every solution drives measurable impact.",
    tools: ["Product Lifecycle", "Stakeholder Engagement", "Agile Delivery", "Roadmapping"],
    size: "large" as const,
    tagline: "Strategy to shipped product",
  },
  {
    title: "Analytics & Automation",
    description:
      "Building automated data pipelines, real-time monitoring systems, and advanced analytics solutions that turn raw data into actionable insights. Experienced with IoT systems, BI platforms, and machine learning techniques.",
    tools: ["Python", "SQL", "Tableau", "InfluxDB", "Grafana", "QlikSense"],
    size: "medium" as const,
    tagline: "",
  },
  {
    title: "Cross-functional Delivery",
    description:
      "Bridging engineering, analytics, and business stakeholders to align product vision with organizational goals. Experienced in collaborating across teams to deliver complex, multi-disciplinary initiatives on time.",
    tools: ["Jira", "Kanban", "Sprint Planning", "Requirements Docs"],
    size: "medium" as const,
    tagline: "",
  },
];

// ─── Intel Posts (hidden) ──────────────────────────────────────────────────
export const INTEL_POSTS = [] as const;

// ─── Off the Clock (hidden) ────────────────────────────────────────────────
export const OFF_CLOCK = [] as const;

// ─── Contact ────────────────────────────────────────────────────────────────
export const CONTACT = {
  headline: "Let's Talk.",
  subCopy: [
    "Building something that needs data-driven product leadership?",
    "I'm always open to connecting with fellow builders, innovators, and problem-solvers in healthcare and technology.",
  ],
  responseTime: "Response time: usually same day.",
};

// ─── Links ──────────────────────────────────────────────────────────────────
export const LINKS = {
  linkedin: "https://www.linkedin.com/in/vasanthi-a",
  email: "vasanthi1933@gmail.com",
  phone: "",
  github: "",
  twitter: "",
  calendly: "#", // REPLACE with your Calendly link before deploying
  resume: "",
  dashboard: "",
};

// ─── Nav ────────────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Numbers", href: "#numbers" },
  { label: "Career", href: "#career" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];
