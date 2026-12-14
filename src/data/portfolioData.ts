import type { PortfolioContent, NavItem } from "@/types/portfolio";
import { projectsData } from "./projects";
import { credentialsData } from "./credentials";

/**
 * CENTRALIZED NAVIGATION ITEMS
 * Shared across desktop navbar, mobile drawer, and ScrollSpy
 */
export const navigationItems: NavItem[] = [
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
];

/**
 * SOURCE OF TRUTH DATA STORE
 * Sourced with verified personal identity, education, projects, and socials.
 * Zero invented statistics or synthetic claims.
 */
export const portfolioData: PortfolioContent = {
  personal: {
    name: "Shivam Verma",
    title: "Full Stack Developer",
    tagline: "MERN Stack & Real-Time Web Applications",
    bio: "Full-stack engineer specializing in the MERN stack, robust RESTful APIs, real-time architectures, and modern web products. Turning complex requirements into fast, scalable, and intuitive digital experiences.",
    location: "Noida, Uttar Pradesh",
    email: "shivamvermacse2026@gmail.com",
    phone: "+91 9569222048",
    availability: "Available for Work",
    resumeUrl: "/resume/Shivam_resume.pdf", // Verified resume asset in public/resume/Shivam_resume.pdf
  },
  resume: {
    label: "RESUME",
    title: "Shivam Verma — Resume",
    documentUrl: "/resume/Shivam_resume.pdf",
    filename: "Shivam_resume.pdf",
  },
  about: {
    eyebrow: "05 / ABOUT ME",
    heading: {
      line1: "THE PERSON",
      line2: "BEHIND THE CODE.",
    },
    introParagraphs: [
      "I'm a Computer Science undergraduate and Full Stack Developer focused on engineering practical, high-performance web applications—from responsive user interfaces to scalable RESTful APIs and real-time backend architectures.",
    ],
    explorationHeading: {
      title: "How I Build & Explore",
      subtitle: "Core engineering principles behind how I design and ship software.",
    },
    explorationCards: [
      {
        id: "explore-build",
        number: "01",
        title: "Build",
        description:
          "Turning responsive interfaces, RESTful APIs, and database schemas into dependable deployed web applications.",
        tags: ["Full-Stack", "MERN", "Deployment"],
        iconName: "Layers",
      },
      {
        id: "explore-systems",
        number: "02",
        title: "Systems",
        description:
          "Connecting client state with secure backend services, JWT authentication, and real-time WebSockets.",
        tags: ["APIs", "Auth", "WebSockets"],
        iconName: "GitBranch",
      },
      {
        id: "explore-learn",
        number: "03",
        title: "Learn",
        description:
          "Expanding technical depth through cloud AI foundations, Python, and hands-on software engineering simulations.",
        tags: ["AI Foundations", "Python", "SWE Simulation"],
        iconName: "Compass",
      },
      {
        id: "explore-iterate",
        number: "04",
        title: "Iterate",
        description:
          "Refining workflows through debugging, query optimization, performance tuning, and clean UI polish.",
        tags: ["Debugging", "Optimization", "UI Polish"],
        iconName: "RefreshCw",
      },
    ],
    attributes: [
      { label: "Degree", value: "B.Tech in Computer Science & Engineering" },
      { label: "Institution", value: "JSS Academy of Technical Education" },
      { label: "Focus", value: "Full Stack Development (MERN)" },
      { label: "Location", value: "Noida, Uttar Pradesh" },
    ],
    technicalFocus: {
      title: "Full-Stack Web Engineering",
      description:
        "Architecting end-to-end applications across modern React frontends, Node/Express APIs, JWT security, and MongoDB schemas.",
      technologies: ["React", "Next.js", "Node.js", "Express.js", "MongoDB", "TypeScript", "REST APIs"],
    },
    educationHighlight: {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "JSS Academy of Technical Education",
      period: "2023 – 2026",
      score: "7.77 CGPA",
      scoreLabel: "Cumulative GPA",
      location: "Noida, Uttar Pradesh",
    },
  },
  projects: projectsData,
  skills: [
    {
      title: "Core Development",
      skills: [
        { name: "React", category: "Frontend" },
        { name: "Next.js", category: "Frontend" },
        { name: "Node.js", category: "Backend" },
        { name: "Express.js", category: "Backend" },
        { name: "MongoDB", category: "Database" },
        { name: "Firebase", category: "Database" },
        { name: "JavaScript", category: "Language" },
        { name: "TypeScript", category: "Language" },
        { name: "Tailwind CSS", category: "Frontend" },
        { name: "RESTful APIs", category: "Architecture" },
        { name: "WebSockets", category: "Real-Time" },
      ],
    },
  ],
  experiences: [
    {
      id: "uxdlab",
      role: "Full Stack Developer Intern",
      company: "UXDLab",
      location: "Noida, U.P.",
      startDate: "August 2026",
      endDate: "Present",
      description: [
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
    },
    {
      id: "smartbridge-smartinternz",
      role: "Full Stack Developer Intern",
      company: "SmartBridge & SmartInternz",
      location: "Remote",
      startDate: "September 2025",
      endDate: "October 2025",
      description: [
        "Developed full-stack web applications using the MERN stack, improving overall application performance by 25%.",
        "Designed and implemented RESTful APIs handling user authentication, data flow, and backend operations efficiently.",
        "Implemented JWT-based authentication and authorization ensuring secure access for 100+ users.",
        "Collaborated on real-world full-stack projects and optimized backend logic, reducing response latency by 30%.",
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "REST APIs"],
    },
  ],
  education: [
    {
      id: "edu-jss",
      degree: "B.Tech in Computer Science and Engineering",
      institution: "JSS Academy of Technical Education",
      location: "Noida, Uttar Pradesh",
      startYear: "2023",
      endYear: "2026",
      highlights: ["CGPA: 7.77"],
    },
  ],
  certifications: credentialsData,
  credentials: credentialsData,
  socials: [
    {
      platform: "GitHub",
      url: "https://github.com/shivamvermajss",
      iconName: "github",
      label: "GitHub - shivamvermajss",
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/shivam-verma-227b37384/",
      iconName: "linkedin",
      label: "LinkedIn - Shivam Verma",
    },
  ],
};
