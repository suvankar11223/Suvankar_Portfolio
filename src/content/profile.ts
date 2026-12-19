export interface SkillItem {
  label: string;
  projectSlug?: string;
}

export interface TechLayer {
  id: string;
  code: "L1" | "L2" | "L3" | "L4";
  title: string;
  summary: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  stack: string;
  highlights: string[];
  note: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

// TODO(owner): Confirm GitHub handle (suvankar11223 vs suvankar-nayak), graduation year,
// phone visibility (default: hidden), FastAPI vs Spring Boot at Judge India Solutions,
// and set NEXT_PUBLIC_FORM_ENDPOINT for the contact form.
export const SITE_CONFIG = {
  availableForOpportunities: true,
  githubHandle: "suvankar11223",
  githubUrl: "https://github.com/suvankar11223",
  linkedinUrl: "https://www.linkedin.com/in/suvankar-nayak-b40720295",
  email: "suvankarnayak207@gmail.com",
  resumePath: "/resume.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://suvankar-nayak.vercel.app",
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
} as const;

export const PROFILE = {
  name: "Suvankar Nayak",
  monogram: "SN®",
  roleLine: "Software & AI Developer",
  headline: "I build software that thinks.",
  heroSupport:
    "I'm Suvankar, a software developer working across machine learning, backend systems and the interfaces people actually use.",
  philosophyHeading: "Understand deeply. Build simply.",
  principles: [
    {
      index: "01",
      title: "Validate inputs at the edge",
      body: "Typed schemas, explicit category checks, and rate limits belong at the API boundary before a model or database ever sees a request.",
    },
    {
      index: "02",
      title: "Measure before claiming",
      body: "Use host-grouped splits, probability calibration, and honest error metrics rather than optimistic random-split accuracy.",
    },
    {
      index: "03",
      title: "Ship with CI",
      body: "Containerized builds, static type-checking, linting, and security scans keep small services predictable when they leave localhost.",
    },
  ],
  aboutHeading: "I like figuring out how things work.",
  aboutParagraph:
    "I study Electronics and Telecommunication Engineering at Vellore Institute of Technology, Bhopal (CGPA 8.0/10.0), and spend most of my time building full-stack web applications and FastAPI machine learning services. Moving from hardware and signals into software led me to ship calibrated inference APIs, event-driven dashboards, and real-time geospatial backends. Outside engineering, I follow chess, football, and music.",
  education: {
    institution: "Vellore Institute of Technology, Bhopal",
    degree: "Electronics and Telecommunication Engineering",
    cgpa: "8.0/10.0",
    // TODO(owner): Provide graduation year if you want it displayed.
  },
  experience: [
    {
      company: "Judge India Solutions",
      role: "Backend System Intern",
      period: "May 2026",
      // TODO(owner): confirm FastAPI vs Spring Boot
      stack: "Angular · OpenLayers · Geoserver · PostgreSQL/PostGIS · ActiveMQ · WebSocket/STOMP",
      highlights: [
        "Worked on a defence-grade, GIS-enabled real-time enterprise platform for operational asset tracking and geospatial visualization.",
        "Designed real-time GIS operations over WebSocket/STOMP with centralized event handling, adaptive map rendering and spatial queries for asset tracking, geofencing, zone management and high-volume operational data.",
      ],
      note: "Client details are confidential.",
    },
  ] satisfies ExperienceItem[],
  techLayers: [
    {
      id: "ai-ml",
      code: "L1",
      title: "AI & ML",
      summary: "Tabular classification, probability calibration, and leak-free evaluation pipelines.",
      items: [
        { label: "Machine Learning", projectSlug: "staywise" },
        { label: "scikit-learn", projectSlug: "staywise" },
        { label: "Pandas", projectSlug: "mental-health-pulse" },
        { label: "Model Evaluation", projectSlug: "staywise" },
        { label: "Python", projectSlug: "mental-health-pulse" },
      ],
    },
    {
      id: "backend",
      code: "L2",
      title: "Backend",
      summary: "Typed inference services, authentication, rate limiting, and real-time messaging.",
      items: [
        { label: "FastAPI", projectSlug: "staywise" },
        { label: "Node.js" },
        { label: "REST APIs", projectSlug: "koyoki" },
        { label: "OAuth & JWT" },
        { label: "Secure API Design", projectSlug: "mental-health-pulse" },
        { label: "Java (basic)" },
      ],
    },
    {
      id: "frontend",
      code: "L3",
      title: "Frontend",
      summary: "Server-first App Router interfaces, accessible controls, and strict TypeScript.",
      items: [
        { label: "React", projectSlug: "staywise" },
        { label: "Next.js", projectSlug: "koyoki" },
        { label: "TypeScript" },
        { label: "JavaScript" },
        { label: "Tailwind CSS", projectSlug: "staywise" },
        { label: "HTML / CSS", projectSlug: "mental-health-pulse" },
      ],
    },
    {
      id: "data-infra",
      code: "L4",
      title: "Data & Infrastructure",
      summary: "Database schema tuning, containerization, and automated CI/CD security checks.",
      items: [
        { label: "MongoDB" },
        { label: "SQL" },
        { label: "Schema Optimization" },
        { label: "Query Performance Tuning" },
        { label: "Docker", projectSlug: "mental-health-pulse" },
        { label: "GitHub Actions", projectSlug: "staywise" },
        { label: "CI/CD & Vercel", projectSlug: "mental-health-pulse" },
        { label: "Git & Postman" },
      ],
    },
  ] satisfies TechLayer[],
  certifications: [
    {
      title: "Applied Machine Learning in Python",
      issuer: "University of Michigan, Coursera",
      date: "Jan 2026",
    },
    {
      title: "Java (Basic)",
      issuer: "HackerRank",
      date: "Dec 2025",
    },
    {
      title: "Gemini Certified University Student",
      issuer: "Google for Education",
      date: "Nov 2025",
    },
  ] satisfies CertificationItem[],
} as const;
