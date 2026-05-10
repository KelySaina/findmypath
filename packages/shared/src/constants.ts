export const IT_PROFILES = [
  { value: "FRONTEND", label: "Frontend Developer", icon: "🎨" },
  { value: "BACKEND", label: "Backend Developer", icon: "⚙️" },
  { value: "FULLSTACK", label: "Full Stack Developer", icon: "🔄" },
  { value: "DEVOPS", label: "DevOps Engineer", icon: "🚀" },
  { value: "MOBILE", label: "Mobile Developer", icon: "📱" },
  { value: "DATA_SCIENCE", label: "Data Scientist", icon: "📊" },
  { value: "AI_ML", label: "AI / ML Engineer", icon: "🤖" },
  { value: "CYBER_SECURITY", label: "Cyber Security Specialist", icon: "🔒" },
  { value: "CLOUD", label: "Cloud Engineer", icon: "☁️" },
  { value: "DATABASE", label: "Database Administrator", icon: "🗄️" },
  { value: "QA", label: "QA Engineer", icon: "✅" },
  { value: "GAME_DEV", label: "Game Developer", icon: "🎮" },
  { value: "SYSTEM_DESIGN", label: "System Architect", icon: "🏗️" },
  { value: "OTHER", label: "Other", icon: "💻" },
] as const;

export const EXPERIENCE_LEVELS = [
  { value: "BEGINNER", label: "Beginner", description: "0-1 years, learning the basics" },
  { value: "INTERMEDIATE", label: "Intermediate", description: "1-3 years, building projects" },
  { value: "ADVANCED", label: "Advanced", description: "3-6 years, deep expertise" },
  { value: "EXPERT", label: "Expert", description: "6+ years, industry leader" },
] as const;

export const LEARNING_STYLES = [
  { value: "VISUAL", label: "Visual", description: "Diagrams, charts, infographics" },
  { value: "READING", label: "Reading", description: "Articles, documentation, books" },
  { value: "HANDS_ON", label: "Hands-On", description: "Projects, exercises, coding challenges" },
  { value: "VIDEO", label: "Video", description: "Tutorials, courses, screencasts" },
  { value: "MIXED", label: "Mixed", description: "A combination of all styles" },
] as const;

export const COMMON_TECHNOLOGIES = [
  // Languages
  "JavaScript", "TypeScript", "Python", "Java", "C#", "C++", "Go", "Rust", "PHP", "Ruby", "Swift", "Kotlin",
  // Frontend
  "HTML", "CSS", "React", "Vue.js", "Angular", "Next.js", "Svelte", "Tailwind CSS", "Sass",
  // Backend
  "Node.js", "Express", "Fastify", "Django", "Flask", "Spring Boot", "Laravel", "Ruby on Rails", "ASP.NET",
  // Databases
  "PostgreSQL", "MySQL", "MongoDB", "Redis", "SQLite", "Elasticsearch",
  // DevOps & Cloud
  "Docker", "Kubernetes", "AWS", "GCP", "Azure", "Terraform", "CI/CD", "Linux", "Nginx",
  // Tools
  "Git", "GitHub", "VS Code", "Figma", "Postman", "Jest", "Playwright",
  // Data / AI
  "Pandas", "NumPy", "TensorFlow", "PyTorch", "Scikit-learn", "Jupyter",
] as const;

export const WEEKLY_HOURS_OPTIONS = [
  { value: 5, label: "~5 hours/week" },
  { value: 10, label: "~10 hours/week" },
  { value: 15, label: "~15 hours/week" },
  { value: 20, label: "~20 hours/week" },
  { value: 30, label: "~30 hours/week" },
  { value: 40, label: "40+ hours/week (full-time)" },
] as const;
