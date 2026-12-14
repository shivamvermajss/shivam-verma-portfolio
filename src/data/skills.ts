export interface SkillItem {
  id: string;
  name: string;
  category: "languages" | "frontend" | "backend" | "database" | "realtime" | "tools" | "coreCS";
  description?: string;
  usedInProjects?: string[]; // Project IDs from projectsData
  isCore?: boolean;
  level?: 1 | 2 | 3 | 4; // Visual proficiency indicator dots (1-4)
  levelLabel?: string; // Qualitative proficiency context
}

export interface SkillCategory {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  skills: SkillItem[];
}

export interface ConstellationNode {
  id: string;
  name: string;
  category: string;
  x: number; // 0 to 100% relative coordinates
  y: number; // 0 to 100% relative coordinates
  isCenter?: boolean;
  connections: string[]; // Connected node IDs
}

/**
 * SINGLE SOURCE OF TRUTH: SKILLS DATA
 * Grounded in verified resume and project repositories.
 */
export const skillsData: Record<string, SkillCategory> = {
  fullstack: {
    id: "fullstack",
    title: "Full-Stack Development",
    eyebrow: "Core Architecture",
    description:
      "Architecting scalable end-to-end web applications with responsive modular frontends, RESTful APIs, and persistent databases.",
    skills: [
      {
        id: "react",
        name: "React.js",
        category: "frontend",
        isCore: true,
        usedInProjects: ["imagify", "quickchat", "threadly", "youtube-watch-party", "smart-meet"],
        description: "Component-driven UI & SPA architecture",
      },
      {
        id: "nodejs",
        name: "Node.js",
        category: "backend",
        isCore: true,
        usedInProjects: ["imagify", "quickchat", "staysphere", "threadly", "youtube-watch-party", "smart-meet"],
        description: "Event-driven runtime & asynchronous services",
      },
      {
        id: "express",
        name: "Express.js",
        category: "backend",
        isCore: true,
        usedInProjects: ["imagify", "quickchat", "staysphere", "threadly", "youtube-watch-party", "smart-meet"],
        description: "REST routing, middleware & controllers",
      },
      {
        id: "mongodb",
        name: "MongoDB",
        category: "database",
        isCore: true,
        usedInProjects: ["imagify", "quickchat", "staysphere", "threadly", "youtube-watch-party", "smart-meet"],
        description: "Document-oriented NoSQL storage",
      },
      {
        id: "rest",
        name: "RESTful APIs",
        category: "backend",
        isCore: true,
        usedInProjects: ["imagify", "quickchat", "staysphere", "threadly"],
        description: "Stateless client-server communication",
      },
      {
        id: "jwt",
        name: "JWT Auth",
        category: "backend",
        isCore: true,
        usedInProjects: ["imagify", "threadly"],
        description: "Token-based secure authentication & session guards",
      },
    ],
  },
  languages: {
    id: "languages",
    title: "Programming Languages",
    eyebrow: "Core Languages",
    description:
      "Core languages used for systems programming, data structures, and full-stack development.",
    skills: [
      {
        id: "js",
        name: "JavaScript (ES6+)",
        category: "languages",
        isCore: true,
        level: 4,
        levelLabel: "Primary",
        usedInProjects: ["imagify", "quickchat", "staysphere", "threadly", "youtube-watch-party", "smart-meet"],
        description: "Async/await, closures, DOM & ES modules across all projects",
      },
      {
        id: "ts",
        name: "TypeScript",
        category: "languages",
        isCore: true,
        level: 4,
        levelLabel: "Primary",
        description: "Strict static typing, interfaces & scalable React/Node codebases",
      },
      {
        id: "java",
        name: "Java (OOP)",
        category: "languages",
        level: 3,
        levelLabel: "Proficient",
        description: "Object-oriented principles, collections & DSA",
      },
      {
        id: "python",
        name: "Python",
        category: "languages",
        level: 3,
        levelLabel: "Proficient",
        description: "Scripting, algorithms & problem solving",
      },
      {
        id: "c",
        name: "C (Systems)",
        category: "languages",
        level: 2,
        levelLabel: "Foundational",
        description: "Low-level memory management, pointers & systems fundamentals",
      },
      {
        id: "sql",
        name: "SQL (Relational)",
        category: "languages",
        level: 3,
        levelLabel: "Proficient",
        description: "Relational queries, schema design & joins",
      },
    ],
  },
  frontend: {
    id: "frontend",
    title: "Frontend Engineering",
    eyebrow: "User Interface",
    description:
      "Building responsive, accessible, and high-performance client-side applications.",
    skills: [
      {
        id: "react-fe",
        name: "React.js",
        category: "frontend",
        isCore: true,
        usedInProjects: ["imagify", "quickchat", "threadly", "youtube-watch-party", "smart-meet"],
        description: "Component lifecycle, custom hooks & virtual DOM",
      },
      {
        id: "nextjs",
        name: "Next.js",
        category: "frontend",
        isCore: true,
        description: "App Router, Server Components & full-stack web architecture",
      },
      {
        id: "redux",
        name: "Redux Toolkit",
        category: "frontend",
        description: "Predictable global state management & slices",
      },
      {
        id: "context",
        name: "Context API",
        category: "frontend",
        description: "Scoped state sharing without prop drilling",
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        category: "frontend",
        isCore: true,
        usedInProjects: ["imagify", "quickchat", "threadly", "youtube-watch-party"],
        description: "Utility-first design systems & responsive layouts",
      },
      {
        id: "bootstrap",
        name: "Bootstrap",
        category: "frontend",
        usedInProjects: ["staysphere"],
        description: "Responsive grid systems & UI components",
      },
      {
        id: "html5",
        name: "HTML5",
        category: "frontend",
        isCore: true,
        description: "Semantic markup & web accessibility standards",
      },
      {
        id: "css3",
        name: "CSS3",
        category: "frontend",
        isCore: true,
        description: "Flexbox, Grid, keyframe animations & custom properties",
      },
      {
        id: "responsive-design",
        name: "Responsive Design",
        category: "frontend",
        isCore: true,
        description: "Mobile-first adaptive breakpoints & fluid layouts",
      },
    ],
  },
  backend: {
    id: "backend",
    title: "Backend & Systems",
    eyebrow: "Server & APIs",
    description:
      "Designing robust server-side services, data validation pipelines, and secure endpoints.",
    skills: [
      {
        id: "node-be",
        name: "Node.js",
        category: "backend",
        isCore: true,
        usedInProjects: ["imagify", "quickchat", "staysphere", "threadly", "youtube-watch-party", "smart-meet"],
        description: "Non-blocking I/O & server runtime",
      },
      {
        id: "express-be",
        name: "Express.js",
        category: "backend",
        isCore: true,
        usedInProjects: ["imagify", "quickchat", "staysphere", "threadly", "youtube-watch-party", "smart-meet"],
        description: "Middleware chains & endpoint routing",
      },
      {
        id: "rest-be",
        name: "RESTful API Design",
        category: "backend",
        isCore: true,
        description: "CRUD operations, HTTP semantics & clean resource modeling",
      },
      {
        id: "jwt-be",
        name: "JWT Authentication",
        category: "backend",
        isCore: true,
        usedInProjects: ["imagify", "threadly"],
        description: "Bearer token verification & protected route guards",
      },
      {
        id: "bcrypt",
        name: "Password Hashing (bcrypt)",
        category: "backend",
        usedInProjects: ["imagify", "threadly"],
        description: "Salted cryptographic hashing for credential security",
      },
      {
        id: "middleware",
        name: "Middleware",
        category: "backend",
        description: "Request validation, auth guards & centralized error handling",
      },
    ],
  },
  realtime: {
    id: "realtime",
    title: "Real-Time Systems",
    eyebrow: "Live Sync",
    description:
      "Bi-directional WebSocket communication, room synchronization, and live event handling.",
    skills: [
      {
        id: "socketio",
        name: "Socket.IO",
        category: "realtime",
        isCore: true,
        usedInProjects: ["quickchat", "youtube-watch-party", "smart-meet"],
        description: "Real-time bi-directional event communication",
      },
      {
        id: "websockets",
        name: "WebSockets",
        category: "realtime",
        isCore: true,
        usedInProjects: ["quickchat"],
        description: "Persistent low-latency full-duplex connections",
      },
      {
        id: "realtime-presence",
        name: "Real-Time Presence",
        category: "realtime",
        usedInProjects: ["quickchat", "smart-meet"],
        description: "Live online/offline status & active user tracking",
      },
      {
        id: "room-sync",
        name: "Room Synchronization",
        category: "realtime",
        usedInProjects: ["youtube-watch-party", "smart-meet"],
        description: "Multi-user playback state & room participant coordination",
      },
      {
        id: "event-handlers",
        name: "Event Handlers",
        category: "realtime",
        usedInProjects: ["quickchat", "youtube-watch-party", "smart-meet"],
        description: "Structured socket listeners, broadcasts & acknowledgments",
      },
    ],
  },
  database: {
    id: "database",
    title: "Databases & Storage",
    eyebrow: "Data & Media",
    description:
      "Schema modeling, relational and document stores, and cloud media asset pipelines.",
    skills: [
      {
        id: "mongodb-db",
        name: "MongoDB",
        category: "database",
        isCore: true,
        usedInProjects: ["imagify", "quickchat", "staysphere", "threadly", "youtube-watch-party", "smart-meet"],
        description: "Document collections & aggregation pipelines",
      },
      {
        id: "mongoose",
        name: "Mongoose ODM",
        category: "database",
        isCore: true,
        usedInProjects: ["staysphere", "threadly", "youtube-watch-party"],
        description: "Schema validation, population & model hooks",
      },
      {
        id: "mysql",
        name: "MySQL",
        category: "database",
        description: "Structured relational tables, foreign keys & queries",
      },
      {
        id: "postgresql",
        name: "PostgreSQL",
        category: "database",
        description: "ACID-compliant relational modeling, indexing & joins",
      },
      {
        id: "firebase",
        name: "Firebase",
        category: "database",
        description: "Authentication, Firestore real-time sync & cloud integrations",
      },
      {
        id: "cloudinary",
        name: "Cloudinary Media Pipeline",
        category: "database",
        isCore: true,
        usedInProjects: ["quickchat", "staysphere", "threadly"],
        description: "Cloud media uploads, transformations & CDN delivery",
      },
    ],
  },
  tools: {
    id: "tools",
    title: "Tools & Delivery",
    eyebrow: "Dev Workflow",
    description:
      "Version control, API testing, package management, and cloud deployment platforms.",
    skills: [
      { id: "git", name: "Git", category: "tools", isCore: true, description: "Branching, merging & commit workflows" },
      { id: "github", name: "GitHub", category: "tools", isCore: true, description: "Remote repository hosting & collaboration" },
      { id: "postman", name: "Postman", category: "tools", description: "API testing, endpoint debugging & collections" },
      { id: "vscode", name: "VS Code", category: "tools", description: "Primary IDE & developer tooling" },
      { id: "npm", name: "NPM", category: "tools", description: "Package dependency & script management" },
      {
        id: "vercel",
        name: "Vercel",
        category: "tools",
        isCore: true,
        usedInProjects: ["imagify", "threadly", "youtube-watch-party"],
        description: "Frontend edge deployment & serverless hosting",
      },
      {
        id: "render",
        name: "Render",
        category: "tools",
        isCore: true,
        usedInProjects: ["staysphere", "imagify"],
        description: "Web services & backend server deployment",
      },
    ],
  },
  coreCS: {
    id: "coreCS",
    title: "Core Computer Science",
    eyebrow: "CS Fundamentals",
    description:
      "Foundational computer science principles applied to software engineering and problem solving.",
    skills: [
      {
        id: "dsa",
        name: "Data Structures & Algorithms",
        category: "coreCS",
        isCore: true,
        description: "Arrays, Trees, Graphs, Sorting & Dynamic Programming",
      },
      {
        id: "oop",
        name: "Object-Oriented Programming (OOP)",
        category: "coreCS",
        isCore: true,
        description: "Encapsulation, Inheritance, Polymorphism & Abstraction",
      },
      {
        id: "dbms",
        name: "Database Management Systems (DBMS)",
        category: "coreCS",
        isCore: true,
        description: "ACID properties, Normalization & Query Optimization",
      },
      {
        id: "os",
        name: "Operating Systems",
        category: "coreCS",
        description: "Process scheduling, Memory management & Concurrency",
      },
      {
        id: "cn",
        name: "Computer Networks",
        category: "coreCS",
        description: "TCP/IP, OSI model, HTTP/HTTPS protocols & DNS",
      },
    ],
  },
};

/**
 * TECHNOLOGY CONSTELLATION NODES
 * Interactive graph visualizing full-stack architecture relationships
 */
export const constellationNodes: ConstellationNode[] = [
  {
    id: "center-fullstack",
    name: "Full Stack",
    category: "Core",
    x: 50,
    y: 50,
    isCenter: true,
    connections: [
      "node-react",
      "node-jwt",
      "node-node",
      "node-express",
      "node-mongo",
      "node-sql",
      "node-socket",
      "node-js",
    ],
  },
  {
    id: "node-react",
    name: "React.js",
    category: "Frontend",
    x: 22,
    y: 21,
    connections: ["center-fullstack", "node-js", "node-jwt"],
  },
  {
    id: "node-jwt",
    name: "JWT Auth",
    category: "Security",
    x: 50,
    y: 15,
    connections: ["center-fullstack", "node-react", "node-node", "node-express"],
  },
  {
    id: "node-node",
    name: "Node.js",
    category: "Runtime",
    x: 78,
    y: 21,
    connections: ["center-fullstack", "node-jwt", "node-express"],
  },
  {
    id: "node-express",
    name: "Express.js",
    category: "REST API",
    x: 84,
    y: 50,
    connections: ["center-fullstack", "node-node", "node-jwt", "node-mongo"],
  },
  {
    id: "node-mongo",
    name: "MongoDB",
    category: "Database",
    x: 78,
    y: 79,
    connections: ["center-fullstack", "node-express", "node-sql"],
  },
  {
    id: "node-sql",
    name: "SQL",
    category: "Database",
    x: 50,
    y: 85,
    connections: ["center-fullstack", "node-mongo", "node-socket"],
  },
  {
    id: "node-socket",
    name: "Socket.IO",
    category: "Real-Time",
    x: 22,
    y: 79,
    connections: ["center-fullstack", "node-sql", "node-js"],
  },
  {
    id: "node-js",
    name: "JavaScript",
    category: "Language",
    x: 16,
    y: 50,
    connections: ["center-fullstack", "node-react", "node-socket"],
  },
];
