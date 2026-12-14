export interface ExperienceMetric {
  value: string;
  label: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  companyMonogram: string;
  role: string;
  type?: string;
  location: string;
  startDate: string;
  endDate: string;
  period: string;
  isCurrent?: boolean;
  summary: string;
  responsibilities: string[];
  metrics?: ExperienceMetric[];
  technologies: string[];
  isFeatured?: boolean;
  certificateUrl?: string;
  certificateLabel?: string;
}

import type { VerifiedCredential } from "@/types/portfolio";
export { credentialsData } from "./credentials";

export type CredentialItem = VerifiedCredential;

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field?: string;
  period: string;
  startYear: string;
  endYear: string;
  score: string;
  scoreLabel: string;
  location: string;
  isPrimary?: boolean;
}

export interface ProgressMarker {
  id: string;
  title: string;
  subtitle: string;
  category: "experience" | "credential" | "education";
  period: string;
}

/**
 * SINGLE SOURCE OF TRUTH: EXPERIENCE DATA
 * Reverse chronological order (most recent first).
 */
export const experienceData: ExperienceItem[] = [
  {
    id: "uxdlab",
    company: "UXDLab",
    companyMonogram: "UX",
    role: "Full Stack Developer Intern",
    location: "Noida, U.P.",
    startDate: "August 2026",
    endDate: "Present",
    period: "Aug 2026 – Present",
    isCurrent: true,
    summary:
      "Developing responsive full-stack web applications and scalable component-based interfaces with real-time workflows, authentication, and role-based access control.",
    responsibilities: [
      "Developed responsive web interfaces using React.js, TypeScript, Tailwind CSS, and modular UI components.",
      "Integrated REST APIs and Firebase for dynamic data fetching, CRUD operations, and real-time application workflows.",
      "Implemented authentication, role-based access control (RBAC), search, filtering, pagination, and form-based features across web applications.",
      "Debugged and optimized frontend-backend integrations while maintaining scalable component-based architecture.",
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Firebase",
      "REST APIs",
      "Node.js",
      "MongoDB",
    ],
    isFeatured: true,
  },
  {
    id: "smartbridge-smartinternz",
    company: "SmartBridge & SmartInternz",
    companyMonogram: "SB",
    role: "Full Stack Developer Intern",
    location: "Remote",
    startDate: "September 2025",
    endDate: "October 2025",
    period: "Sep 2025 – Oct 2025",
    isCurrent: false,
    summary:
      "Developed full-stack web applications using the MERN stack, focusing on scalable RESTful APIs, secure JWT authentication, and backend query optimization.",
    responsibilities: [
      "Developed full-stack web applications using the MERN stack, improving overall application performance by 25%.",
      "Designed and implemented RESTful APIs handling user authentication, data flow, and backend operations efficiently.",
      "Implemented JWT-based authentication and authorization ensuring secure access for 100+ users.",
      "Collaborated on real-world full-stack projects and optimized backend logic, reducing response latency by 30%.",
    ],
    metrics: [
      {
        value: "25%",
        label: "Application Performance",
        description: "Frontend & API optimization",
      },
      {
        value: "100+",
        label: "Authenticated Users",
        description: "Secured via JWT & RBAC",
      },
      {
        value: "30%",
        label: "Faster API Responses",
        description: "Backend logic & query tuning",
      },
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "REST APIs"],
    isFeatured: false,
    certificateUrl: "/certificates/smartinternz.pdf",
    certificateLabel: "View Certificate",
  },
];


/**
 * SINGLE SOURCE OF TRUTH: EDUCATION FOUNDATION
 * Strictly sourced from uploaded resume.
 */
export const educationData: EducationItem[] = [
  {
    id: "edu-btech",
    institution: "JSS Academy of Technical Education",
    degree: "B.Tech in Computer Science and Engineering",
    field: "Computer Science & Engineering",
    period: "2023 – 2026",
    startYear: "2023",
    endYear: "2026",
    score: "7.77 CGPA",
    scoreLabel: "Cumulative GPA",
    location: "Noida, U.P.",
    isPrimary: true,
  },
  {
    id: "edu-diploma",
    institution: "Hewett Polytechnic Lucknow",
    degree: "Diploma in Electrical Engineering",
    field: "Electrical Engineering",
    period: "2021 – 2023",
    startYear: "2021",
    endYear: "2023",
    score: "72%",
    scoreLabel: "Academic Aggregate",
    location: "Lucknow, U.P.",
  },
  {
    id: "edu-highschool",
    institution: "St Thomas Inter College",
    degree: "High School (Class X)",
    field: "General Science & Mathematics",
    period: "2018",
    startYear: "2018",
    endYear: "2018",
    score: "86%",
    scoreLabel: "Board Examination",
    location: "Mirzapur, U.P.",
  },
];

/**
 * PROGRESS MARKERS STRIP
 * High-level verified milestone indicators
 */
export const progressMarkers: ProgressMarker[] = [
  {
    id: "pm-1",
    title: "Full Stack Developer Intern",
    subtitle: "UXDLab · React, TypeScript, Firebase & REST APIs",
    category: "experience",
    period: "Aug 2026 – Present",
  },
  {
    id: "pm-2",
    title: "Full Stack Developer Intern",
    subtitle: "SmartBridge & SmartInternz · Production APIs & Auth",
    category: "experience",
    period: "Sep – Oct 2025",
  },
  {
    id: "pm-3",
    title: "AI Foundations Associate",
    subtitle: "Oracle Cloud Infrastructure 2025 Certified",
    category: "credential",
    period: "Nov 2025",
  },
  {
    id: "pm-4",
    title: "Software Engineering Job Simulation",
    subtitle: "Forage · JPMorgan Chase · Kafka, H2 & REST APIs",
    category: "credential",
    period: "Nov 2025",
  },
];
