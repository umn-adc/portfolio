// ============================================================
// EDIT THIS FILE to update your portfolio content.
// Every section of the site reads from here — no need to touch
// the components.
// ============================================================

export const site = {
  name: "Abdullahi Abdoullah",
  initials: "AA",
  // Set to a path like "/portrait.jpg" after adding your photo to /public
  photo: "/image0.jpg" as string,
  location: "Minneapolis, MN",
  email: "abdulabdoullah23@gmail.com",
  github: "https://github.com/Abdul1-CS",
  linkedin: "https://www.linkedin.com/in/abdullahi-abdoullah-0149002b5/",
  resumePath: "/resume.pdf",
  // Update after deploying (used for SEO/social preview tags)
  url: "https://abdullahi-portfolio.vercel.app",
};

export const hero = {
  // Optional status pill above your name — leave empty ("") to hide it
  badge: "",
  roles: [
    "Software Engineer",
    "Full-Stack Developer",
    "Backend Engineer",
    "CS Student @ UMN",
  ],
  pitch:
    "Computer Science student at the University of Minnesota building cloud-connected medical device software. I care about clean architecture, rigorous testing, and systems that hold up in production.",
  floatingChips: ["Go", ".NET", "C++", "React", "Azure"],
};

export const about = {
  paragraphs: [
    "I'm a senior CS student at the University of Minnesota – Twin Cities, currently interning as a Software Engineer at Veranex, where I write and test .NET/Azure services for a HIPAA-aligned wearable medical device platform.",
    "Outside of my internship I TA a 170+ student C/C++ course, build Go backend services for a campus fitness app used by students, and dig into systems-level work — from a C++/OpenGL video editor to CI pipelines. I'm drawn to backend engineering, distributed systems, and AI infrastructure.",
  ],
  stats: [
    { value: "3.6", label: "GPA · Computer Science" },
    { value: "May 2027", label: "Expected graduation" },
    { value: "170+", label: "Students taught as TA" },
    { value: "100%", label: "Test pass rate shipped at Veranex" },
  ],
};

export const skills = [
  {
    group: "Languages",
    items: [
      "Java", "Python", "C/C++", "C#", "Go", "TypeScript",
      "JavaScript", "SQL", "OCaml", "R", "HTML/CSS",
    ],
  },
  {
    group: "Frameworks & Libraries",
    items: [
      ".NET", "ASP.NET", "React", "React Native", "Next.js", "Node.js",
      "Express", "EF Core", "xUnit/NSubstitute", "JUnit", "NumPy", "Tailwind CSS",
    ],
  },
  {
    group: "Tools & Platforms",
    items: [
      "Git/Bitbucket", "Azure (IoT Central, Event Hub)", "Docker", "CI/CD",
      "Linux", "MongoDB", "SQLite", "GCP", "VS Code",
    ],
  },
];

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    role: "Software Engineer Intern",
    company: "Veranex",
    location: "Minneapolis, MN",
    period: "May 2026 – Present",
    current: true,
    bullets: [
      "Built the first unit test suites for the Device Service microservice on a HIPAA-aligned connected wearable medical device platform — extensive coverage across all API endpoints at a 100% pass rate.",
      "Refactored the Azure IoT Central integration behind an IIoTCentralClient interface, enabling dependency injection and full mockability across the device-management domain.",
      "Automated .NET test execution in CI with a parallel dotnet test stage in the Bitbucket pipeline that gates every pull request.",
      "Prototyped a C#/.NET AI agent (Semantic Kernel + Azure OpenAI) that drives live tracked-changes Word edits via an MCP server, exposed into Microsoft Copilot Studio through an Agent2Agent integration.",
    ],
    tech: [".NET", "C#", "Azure", "xUnit", "NSubstitute", "Semantic Kernel", "CI/CD"],
  },
  {
    role: "Computer Science Teaching Assistant",
    company: "College of Science & Engineering, UMN",
    location: "Minneapolis, MN",
    period: "Nov 2025 – Present",
    current: true,
    bullets: [
      "Deliver weekly lab instruction on C/C++, OOP, and debugging to a 170+ student course through live coding walkthroughs and structured exercises.",
      "Diagnose and resolve 20+ student code issues per session during office hours.",
    ],
    tech: ["C", "C++", "OOP", "Debugging"],
  },
  {
    role: "Back-End Developer",
    company: "App Developers Club, UMN",
    location: "Minneapolis, MN",
    period: "Sep 2025 – Present",
    current: true,
    bullets: [
      "Architect Go-based REST API services powering an AI-enhanced calorie and fitness tracking app targeting 30,000+ students.",
      "Design and enforce SQLite schemas with foreign-key constraints and indexed queries across 10+ endpoints.",
      "Ship features on a biweekly sprint cadence with front-end and ML teams.",
    ],
    tech: ["Go", "REST", "SQLite"],
  },
  {
    role: "AI Quality Assurance Intern",
    company: "Handshake",
    location: "Remote",
    period: "Oct 2025 – Jan 2026",
    bullets: [
      "Evaluated 800+ multimodal AI outputs per month across text, image, audio, and video, applying structured QA rubrics to flag failure modes.",
      "Documented critical model weaknesses; annotations directly informed retraining priorities.",
    ],
    tech: ["AI Evaluation", "QA", "Multimodal Models"],
  },
  {
    role: "Web Developer",
    company: "English Language & Literature",
    location: "Remote",
    period: "Sep 2025 – Nov 2025",
    bullets: [
      "Resolved 15+ front-end and back-end defects on a live e-learning platform serving international learners.",
      "Authored technical change documentation and coordinated deployments across a distributed team.",
    ],
    tech: ["WordPress", "JavaScript", "PHP"],
  },
];

export type Project = {
  title: string;
  description: string;
  tech: string[];
  repo?: string;
  live?: string;
  // Optional screenshot in /public, e.g. "/projects/video-editor.png".
  // Falls back to a generated gradient cover when empty.
  image?: string;
  gradient: [string, string];
  icon: "video" | "notebook" | "chart" | "sparkles" | "gamepad" | "cpu";
  featured?: boolean;
  // Shows an "In progress" badge on the card cover
  inProgress?: boolean;
};

export const projects: Project[] = [
  {
    title: "Game Boy Emulator",
    description:
      "Original Game Boy (DMG) emulator written from scratch in C++ — SM83 CPU interpreter, scanline PPU pixel pipeline, memory-mapped I/O, timers, and MBC cartridge support, validated against Blargg and Mooneye hardware test ROMs.",
    tech: ["C++", "SDL2", "Systems Programming", "Hardware Emulation"],
    gradient: ["#997E67", "#664930"],
    icon: "gamepad",
    inProgress: true,
  },
  {
    title: "LLM Inference Engine",
    description:
      "LLM serving engine built from scratch implementing PagedAttention, continuous batching, and prefix caching — benchmarked on throughput and time-to-first-token against nano-vllm-class engines.",
    tech: ["Python", "PyTorch", "CUDA", "PagedAttention", "ML Systems"],
    gradient: ["#CCBEB1", "#664930"],
    icon: "cpu",
    inProgress: true,
  },
  {
    title: "Video Editing Software",
    description:
      "Multi-track timeline video editor in C++ with OpenGL-accelerated rendering — frame-level manipulation and real-time playback, shipped across 4 Agile sprints with a developer team.",
    tech: ["C++", "OpenGL", "MVC", "Git"],
    image: "/video.jpg",
    repo: "https://github.com/Abdul1-CS/Video-Editing-Software-C-Project",
    gradient: ["#FFDBBB", "#664930"],
    icon: "video",
    featured: true,
  },
  {
    title: "Knowledge Base App",
    description:
      "Full-stack mobile note-taking app with tagging and organization — RESTful Node.js/Express backend with MongoDB cloud storage and a cross-platform React Native + Expo frontend.",
    tech: ["React Native", "Expo", "Node.js", "Express", "MongoDB"],
    image: "/notes.jpg",
    repo: "https://github.com/Abdul1-CS/Knowledge-Base-Application",
    gradient: ["#CCBEB1", "#997E67"],
    icon: "notebook",
  },
  {
    title: "Data Visualization Projects",
    description:
      "Interactive visualizations over large datasets in R and Quarto, including Google Maps API integration for geospatial trend analysis.",
    image: "/DATA.jpg",
    tech: ["R", "Quarto", "Google Maps API"],
    repo: "https://github.com/Abdul1-CS/data-visualization",
    gradient: ["#FFDBBB", "#997E67"],
    icon: "chart",
  },
];

export const leadership = [
  {
    title: "SEO EDGE Participant",
    org: "SEO Career",
    period: "Aug 2025 – Present",
    description:
      "Selected for a competitive career-readiness cohort — technical assessments, mock interviews, and industry-specific training.",
  },
  {
    title: "Member",
    org: "National Society of Black Engineers (NSBE)",
    period: "Jan 2025 – Present",
    description:
      "Technical workshops, networking events, and peer-led interview preparation.",
  },
];

export const seo = {
  title: "Abdullahi Abdoullah | Software Engineer",
  description:
    "Software Engineer Intern at Veranex and CS student at the University of Minnesota. Backend engineering with Go and .NET, systems programming in C++, and full-stack development with React and Next.js.",
  keywords: [
    "Abdullahi Abdoullah", "Software Engineer", "Backend Developer",
    "Go", ".NET", "C++", "React", "Next.js", "University of Minnesota",
    "Minneapolis", "Full Stack Developer",
  ],
};
