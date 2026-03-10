export const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "lab", label: "Lab" },
  { id: "games", label: "Games" },
  { id: "contact", label: "Contact" }
];

export const socialLinks = {
  github: "https://github.com/jainpalash30",
  linkedin: "https://www.linkedin.com/in/palash-jain-b55547259",
  email: "jainpalash63@gmail.com"
};

export const themes = [
  {
    name: "Ocean",
    accent: "56 189 248",
    accentStrong: "14 165 233",
    accentSoft: "14 116 144",
    bg: "4 19 46",
    bgSoft: "8 28 63",
    card: "10 35 71",
    cardSoft: "16 42 82",
    stroke: "34 69 111",
    textMain: "226 237 248",
    textSub: "155 178 204",
    shadow: "2 8 24",
    gradientA: "14 116 144",
    gradientB: "30 64 175",
    gradientC: "4 31 63",
    scrollbarThumb: "30 74 122"
  },
  {
    name: "Sunset",
    accent: "251 146 60",
    accentStrong: "249 115 22",
    accentSoft: "236 72 153",
    bg: "43 17 20",
    bgSoft: "66 26 31",
    card: "87 35 40",
    cardSoft: "105 42 54",
    stroke: "143 63 74",
    textMain: "255 237 230",
    textSub: "251 196 171",
    shadow: "34 10 12",
    gradientA: "249 115 22",
    gradientB: "236 72 153",
    gradientC: "88 28 43",
    scrollbarThumb: "194 65 12"
  },
  {
    name: "Forest",
    accent: "52 211 153",
    accentStrong: "16 185 129",
    accentSoft: "22 163 74",
    bg: "7 31 24",
    bgSoft: "12 50 37",
    card: "17 69 52",
    cardSoft: "22 101 68",
    stroke: "45 121 91",
    textMain: "225 247 236",
    textSub: "168 218 194",
    shadow: "4 23 16",
    gradientA: "21 128 61",
    gradientB: "6 182 212",
    gradientC: "5 46 22",
    scrollbarThumb: "21 128 61"
  }
];

export const sectionVisuals = {
  home: {
    title: "Palash Jain",
    subtitle: "Product-focused software developer",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80"
  },
  about: {
    title: "Professional Profile",
    subtitle: "Building polished products end-to-end",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80"
  },
  skills: {
    title: "Coding & Engineering",
    subtitle: "Modern tooling with production rigor",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80"
  },
  projects: {
    title: "Project Showcase",
    subtitle: "Real product problems and solutions",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80"
  },
  contact: {
    title: "Let's Connect",
    subtitle: "Open for collaboration and opportunities",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80"
  }
};

export const heroStats = [
  { title: "Experience", value: "2+ Years Building Web Products" },
  { title: "Focus", value: "React, JavaScript, UX-Focused Engineering" }
];

export const experienceCards = [
  {
    company: "StartAppss System India Pvt. Ltd.",
    role: "Software Engineer",
    timeline: "2025 - Present",
    description:
      "Designing scalable frontend interfaces, integrating APIs, and shipping user-facing features with measurable business impact."
  },
  {
    company: "Hypweb Solutions LLP",
    role: "Software Developer Intern",
    timeline: "2024 - 2024",
    description:
      "Built MERN modules, improved response times for key endpoints, and collaborated in a fast iteration team environment."
  }
];

export const skillsColumns = [
  {
    title: "Languages & Core",
    items: ["JavaScript", "HTML5", "CSS3", "Data Structures", "REST API Design"]
  },
  {
    title: "Frameworks & Stack",
    items: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"]
  },
  {
    title: "Tools & Workflow",
    items: ["GitHub", "Vite", "Postman", "Figma", "Vercel"]
  }
];

export const projectList = [
  {
    name: "SettleInn",
    summary: "Student housing discovery platform built for speed and trust.",
    longDescription:
      "A practical product for faster accommodation search with profile verification, filtering, and modern dashboard UX.",
    stack: ["React", "Node.js", "MongoDB", "Express"],
    link: socialLinks.github,
    image:
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "AsyncLab",
    summary: "Interactive JavaScript learning platform for async concepts.",
    longDescription:
      "Hands-on exercises and scenario cards that explain promises, async/await, and API flows in a game-like format.",
    stack: ["React", "Vite", "Tailwind CSS"],
    link: socialLinks.github,
    image:
      "https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "MyShop",
    summary: "Full-stack e-commerce app with admin-friendly controls.",
    longDescription:
      "A storefront and management panel with inventory updates, order flow, and secure auth-driven routing.",
    stack: ["React", "Node.js", "MongoDB"],
    link: socialLinks.github,
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "PulseBoard",
    summary: "Analytics dashboard with real-time chart streams.",
    longDescription:
      "Product KPI dashboard with drill-down reports, alerting, and compact data visualizations for operational teams.",
    stack: ["React", "Recharts", "Node.js", "Postgres"],
    link: socialLinks.github,
    image:
      "https://images.unsplash.com/photo-1551281044-8b7e5f1f6f0b?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "HireFlow",
    summary: "Hiring workflow manager for screening and scheduling.",
    longDescription:
      "Built candidate tracking flows, interview scheduling and customizable pipelines with role-based access controls.",
    stack: ["React", "Express", "MongoDB"],
    link: socialLinks.github,
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "EventPulse",
    summary: "Community event planner with attendance insights.",
    longDescription:
      "An event management panel with RSVP tracking, notifications, and post-event engagement analytics.",
    stack: ["React", "Firebase", "Tailwind CSS"],
    link: socialLinks.github,
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "TrackMint",
    summary: "Personal productivity tracker with habit analytics.",
    longDescription:
      "Designed a lightweight productivity suite with streak tracking, notes, and trend graphs across monthly goals.",
    stack: ["React", "Node.js", "MongoDB"],
    link: socialLinks.github,
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "ShopNest",
    summary: "Mobile-first commerce shell for rapid catalog launch.",
    longDescription:
      "A flexible storefront starter with variant handling, coupon logic, and payment integration-friendly architecture.",
    stack: ["React", "Node.js", "Stripe"],
    link: socialLinks.github,
    image:
      "https://images.unsplash.com/photo-1481437156560-3205f6a55735?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "StreamNote",
    summary: "Collaborative notes and snippets app for teams.",
    longDescription:
      "Team workspace for shared notes, snippet collections, and quick commenting features for async collaboration.",
    stack: ["React", "Socket.io", "Express"],
    link: socialLinks.github,
    image:
      "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=1200&q=80"
  }
];

export const commandMap = {
  help: "Commands: help, about, skills, projects, contact, stack, clear",
  about: "Palash Jain is a software developer focused on delightful product engineering.",
  skills: "JavaScript, React, Tailwind CSS, Node.js, APIs, Product Thinking",
  projects: "SettleInn, AsyncLab, MyShop",
  contact:
    "email: jainpalash63@gmail.com | github: github.com/jainpalash30 | linkedin: linkedin.com/in/palash-jain-b55547259",
  stack: "Frontend: React + Tailwind | Backend: Node.js + Express | DB: MongoDB"
};

export const stackScenarios = [
  {
    prompt: "Hackathon Weekend",
    context: "Need fast launch, good UI, moderate scale.",
    answer: "Rapid MVP Stack"
  },
  {
    prompt: "B2B Internal Tool",
    context: "Data-heavy dashboard, reliability over animation.",
    answer: "Scale Ready Stack"
  },
  {
    prompt: "Consumer Mobile Web App",
    context: "Strong UI polish and iterative product growth.",
    answer: "Balanced Product Stack"
  }
];

export const infiniteFeedSeed = [
  "Built a reusable button + card system for consistent UI rhythm.",
  "Optimized scroll performance with passive listeners and observer hooks.",
  "Mapped every section from design references into modular React components.",
  "Integrated two mini games to keep the portfolio interactive.",
  "Added contact form validation and success message flow."
];
