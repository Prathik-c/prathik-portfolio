export interface ProjectItem {
  slug: "sentinelai" | "interview-analyzer" | "quiz-battle";
  categoryLabel: string;
  title: string;
  subtitle: string;
  shortTag: string;
  storyText: string;
  narrative: string[];
  designPrinciple?: {
    label: string;
    statement: string;
  };
  features: string[];
  inProgressNote?: string;
  stack: string[];
  githubUrl: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  brand: "PRATHIK_C",
  name: "PRATHIK C.",
  fullName: "Prathik C",
  role: "AI / ML DEVELOPER",
  statusBadge: "SYSTEM ONLINE // DEVELOPER AVAILABLE",
  tagline: "Building intelligent systems and meaningful software experiences.",
  heroStack: "Python | Java | Machine Learning | FastAPI | React",
  availability: "2027 graduate, open to internships",
  email: "prathikchandramouli@gmail.com",
  linkedinUrl: "https://linkedin.com/in/prathik-c",
  githubUrl: "https://github.com/Prathik-c",
  resumePath: "/resume.pdf",
  summary:
    "Computer Engineering undergraduate specializing in Artificial Intelligence and Machine Learning, with strong foundations in machine learning algorithms and data analysis. Experienced in building predictive models and end-to-end ML solutions through academic and personal projects. Passionate about solving real-world problems using data-driven approaches and writing clean, maintainable code.",
} as const;

export const PIECE_ONE_DATA = {
  heading: "Prathik C.",
  educationLine:
    "B.E. Computer Engineering (AI & ML), JSSATE Bengaluru, 2027 | CGPA 8.97",
  whatIBuildHeading: "What I build",
  whatIBuildText:
    "Local AI systems, adaptive AI platforms and real-time full-stack apps.",
  goodAtHeading: "What I'm good at",
  goodAtTags: [
    "Python",
    "Java",
    "FastAPI",
    "React",
    "Machine Learning",
    "RAG",
    "REST APIs",
    "WebSockets",
  ],
} as const;

export const HOW_I_BUILD = [
  {
    number: "01",
    title: "Privacy first:",
    text: "SentinelAI runs its AI locally, without cloud services.",
  },
  {
    number: "02",
    title: "Right tool for the job:",
    text: "Python does the analysis; the local LLM only explains the results.",
  },
  {
    number: "03",
    title: "Built for people:",
    text: "from interview practice to multiplayer quizzes.",
  },
] as const;

export const FINALE_COPY = {
  heading: "DIFFERENT PIECES. ONE DEVELOPER.",
  body: "From intelligent systems to human-focused AI and real-time applications, every project has added a new piece to my journey. And this is only the beginning.",
} as const;

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.E. Computer Engineering (AI & ML)",
    institution: "JSS Academy of Technical Education",
    location: "Bengaluru",
    period: "2023-2027",
    score: "CGPA 8.97/10",
  },
  {
    degree: "PUC Science (PCMB)",
    institution: "Surana PU College",
    location: "Bengaluru",
    period: "2021-2023",
    score: "87%",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "sentinelai",
    categoryLabel: "SENTINELAI",
    title: "SentinelAI",
    subtitle: "Local AI Security & Monitoring System",
    shortTag: "PRIVACY-FIRST MONITORING",
    storyText:
      "I wanted to explore how artificial intelligence could make system monitoring smarter while keeping personal data private. This led me to build SentinelAI, a privacy-first local AI system that continuously monitors system health and identifies unusual behavioural patterns without depending on cloud services.",
    narrative: [
      "I wanted to explore how artificial intelligence could make system monitoring smarter while keeping personal data private.",
      "This led me to build SentinelAI, a privacy-first local AI system that continuously monitors system health and identifies unusual behavioural patterns without depending on cloud services.",
    ],
    designPrinciple: {
      label: "CORE DESIGN PRINCIPLE",
      statement:
        "Python does the analysis, and the local LLM only explains the results.",
    },
    features: [
      "CPU, RAM and disk monitoring",
      "Behavioural anomaly detection",
      "User-specific baselines",
      "Local AI with Ollama",
      "FastAPI backend",
      "React dashboard",
      "SQLite and SQLAlchemy",
      "RAG",
      "WebSockets",
    ],
    inProgressNote: "In progress: LoRA fine-tuning of Qwen2.5-1.5B with Unsloth",
    stack: ["Python", "FastAPI", "React", "SQLite", "Ollama", "SQLAlchemy"],
    githubUrl: "https://github.com/Prathik-c/SentinelAI",
  },
  {
    slug: "interview-analyzer",
    categoryLabel: "INTERVIEW ANALYZER",
    title: "AI Interview Analyzer",
    subtitle: "Adaptive Mock Interview Platform",
    shortTag: "ADAPTIVE AI INTERVIEWS",
    storyText:
      "After exploring intelligent system monitoring, I wanted to apply AI to a more human-focused problem. Interview preparation is challenging, and I wanted to explore how AI could make practice more personalized and insightful. This inspired me to develop an adaptive interview platform that generates personalized questions and evaluates candidate responses using language processing, speech recognition and visual analysis.",
    narrative: [
      "After exploring intelligent system monitoring, I wanted to apply AI to a more human-focused problem.",
      "Interview preparation is challenging, and I wanted to explore how AI could make practice more personalized and insightful.",
      "This inspired me to develop an adaptive interview platform that generates personalized questions and evaluates candidate responses using language processing, speech recognition and visual analysis.",
    ],
    features: [
      "Resume-based questions",
      "Role-specific sessions",
      "Groq LLM",
      "Whisper speech-to-text",
      "Adaptive follow-ups",
      "NLP evaluation",
      "Speaking speed and filler-word analysis",
      "OpenCV and MediaPipe",
      "Performance reports",
    ],
    stack: ["Python", "FastAPI", "Groq", "Whisper", "OpenCV", "MediaPipe", "SQLite"],
    githubUrl: "https://github.com/Prathik-c/interview-analyzer",
  },
  {
    slug: "quiz-battle",
    categoryLabel: "QUIZ BATTLE",
    title: "Quiz Battle",
    subtitle: "Real-Time Multiplayer Quiz Game",
    shortTag: "REAL-TIME MULTIPLAYER",
    storyText:
      "My development journey also pushed me beyond AI and into full-stack engineering. I wanted to understand how applications communicate in real time and how multiple users can interact through a synchronized system. This led me to build Quiz Battle, a multiplayer quiz platform using Spring Boot, React, MySQL and WebSockets.",
    narrative: [
      "My development journey also pushed me beyond AI and into full-stack engineering.",
      "I wanted to understand how applications communicate in real time and how multiple users can interact through a synchronized system.",
      "This led me to build Quiz Battle, a multiplayer quiz platform using Spring Boot, React, MySQL and WebSockets.",
    ],
    features: [
      "Real-time multiplayer",
      "Spring Boot REST APIs",
      "WebSockets with STOMP",
      "Live game-state sync",
      "MySQL design",
      "Spring Data JPA",
      "Real-time scoring",
      "Countdown timers",
    ],
    stack: ["Java", "Spring Boot", "React", "MySQL", "WebSockets"],
    githubUrl: "https://github.com/Prathik-c/Quiz-battle-game",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python", "Java", "C"],
  },
  {
    category: "Frameworks",
    items: ["FastAPI", "Spring Boot", "React", "TensorFlow", "Scikit-learn"],
  },
  {
    category: "Databases",
    items: ["MySQL", "SQLite"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Postman", "VS Code", "Power BI", "Tableau", "Excel"],
  },
  {
    category: "Concepts",
    items: [
      "Machine Learning",
      "CNNs",
      "RAG",
      "REST APIs",
      "WebSockets",
      "SQLAlchemy",
      "OOP",
    ],
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "/#hero" },
  { label: "About", href: "/#story-sequence" },
  { label: "Projects", href: "/quick#projects" },
  { label: "Skills", href: "/quick#skills" },
  { label: "Journey", href: "/#story-sequence" },
  { label: "Contact", href: "/#contact" },
] as const;
