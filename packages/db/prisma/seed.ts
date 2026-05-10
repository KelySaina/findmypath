import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // ── Roadmaps ──
  const roadmaps = [
    {
      slug: "frontend",
      title: "Frontend Developer",
      description: "Complete path to becoming a modern frontend developer. Covers HTML, CSS, JavaScript, frameworks, testing, and performance.",
      category: "ROLE" as const,
      targetProfile: "FRONTEND" as const,
      difficulty: "BEGINNER" as const,
      estimatedHours: 400,
      sortOrder: 1,
    },
    {
      slug: "backend",
      title: "Backend Developer",
      description: "Master server-side development with APIs, databases, authentication, caching, and system design.",
      category: "ROLE" as const,
      targetProfile: "BACKEND" as const,
      difficulty: "BEGINNER" as const,
      estimatedHours: 450,
      sortOrder: 2,
    },
    {
      slug: "fullstack",
      title: "Full Stack Developer",
      description: "End-to-end web development covering both frontend and backend technologies.",
      category: "ROLE" as const,
      targetProfile: "FULLSTACK" as const,
      difficulty: "INTERMEDIATE" as const,
      estimatedHours: 600,
      sortOrder: 3,
    },
    {
      slug: "devops",
      title: "DevOps Engineer",
      description: "Infrastructure, CI/CD, containers, orchestration, monitoring, and cloud platforms.",
      category: "ROLE" as const,
      targetProfile: "DEVOPS" as const,
      difficulty: "INTERMEDIATE" as const,
      estimatedHours: 350,
      sortOrder: 4,
    },
    {
      slug: "react",
      title: "React Developer",
      description: "Deep dive into React ecosystem: hooks, state management, routing, testing, and Next.js.",
      category: "FRAMEWORK" as const,
      targetProfile: "FRONTEND" as const,
      difficulty: "BEGINNER" as const,
      estimatedHours: 200,
      sortOrder: 5,
    },
    {
      slug: "nodejs",
      title: "Node.js Developer",
      description: "Server-side JavaScript with Node.js, Express/Fastify, databases, and deployment.",
      category: "FRAMEWORK" as const,
      targetProfile: "BACKEND" as const,
      difficulty: "BEGINNER" as const,
      estimatedHours: 250,
      sortOrder: 6,
    },
    {
      slug: "python",
      title: "Python Developer",
      description: "Python fundamentals to advanced topics: web frameworks, data science, automation.",
      category: "LANGUAGE" as const,
      targetProfile: "BACKEND" as const,
      difficulty: "BEGINNER" as const,
      estimatedHours: 300,
      sortOrder: 7,
    },
    {
      slug: "ai-data-scientist",
      title: "AI & Data Scientist",
      description: "Machine learning, deep learning, data analysis, statistics, and model deployment.",
      category: "ROLE" as const,
      targetProfile: "AI_ML" as const,
      difficulty: "INTERMEDIATE" as const,
      estimatedHours: 500,
      sortOrder: 8,
    },
    {
      slug: "cyber-security",
      title: "Cyber Security Specialist",
      description: "Network security, ethical hacking, cryptography, compliance, and incident response.",
      category: "ROLE" as const,
      targetProfile: "CYBER_SECURITY" as const,
      difficulty: "INTERMEDIATE" as const,
      estimatedHours: 400,
      sortOrder: 9,
    },
    {
      slug: "docker",
      title: "Docker & Containers",
      description: "Containerization fundamentals, Docker Compose, networking, volumes, and best practices.",
      category: "TOOL" as const,
      targetProfile: "DEVOPS" as const,
      difficulty: "BEGINNER" as const,
      estimatedHours: 80,
      sortOrder: 10,
    },
  ];

  for (const roadmap of roadmaps) {
    await prisma.roadmap.upsert({
      where: { slug: roadmap.slug },
      update: roadmap,
      create: roadmap,
    });
  }

  // ── Frontend Roadmap Topics (real data from roadmap.sh) ──
  const frontend = await prisma.roadmap.findUnique({ where: { slug: "frontend" } });
  if (frontend) {
    const topics = [
      {
        slug: "internet-basics",
        title: "Internet Basics",
        description: "Understand how the internet works, the protocols it uses, and the infrastructure that powers it.",
        difficulty: "BEGINNER" as const,
        estimatedMinutes: 180,
        sortOrder: 1,
        tags: ["fundamentals", "networking"],
        children: [
          {
            slug: "how-internet-works", title: "How does the Internet work?", estimatedMinutes: 30, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["fundamentals"],
            description: "Learn the basics of how data travels across the internet — packets, IP addresses, routing, and ISPs.",
            resourceLinks: [
              { title: "How Does the Internet Work? — Stanford", url: "https://web.stanford.edu/class/msande91si/www-spr04/readings/week1/InternetWhitepaper.htm", type: "article" },
              { title: "How the Internet Works in 5 Minutes (YouTube)", url: "https://www.youtube.com/watch?v=7_LPdttKXPc", type: "video" },
              { title: "MDN: How does the Internet work?", url: "https://developer.mozilla.org/en-US/docs/Learn/Common_questions/How_does_the_Internet_work", type: "docs" },
            ],
          },
          {
            slug: "http-https", title: "What is HTTP?", estimatedMinutes: 45, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["protocols", "http"],
            description: "HTTP is the protocol that powers the web. Learn about request/response cycles, methods, headers, and HTTPS.",
            resourceLinks: [
              { title: "MDN: An overview of HTTP", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview", type: "docs" },
              { title: "HTTP Crash Course (Traversy Media)", url: "https://www.youtube.com/watch?v=iYM2zFP3Zn0", type: "video" },
              { title: "Everything you need to know about HTTP", url: "https://cs.fyi/guide/http-in-depth", type: "article" },
            ],
          },
          {
            slug: "domain-names", title: "What is a Domain Name?", estimatedMinutes: 20, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["fundamentals"],
            description: "Understand domain names, TLDs, registrars, and how domain resolution works.",
            resourceLinks: [
              { title: "MDN: What is a domain name?", url: "https://developer.mozilla.org/en-US/docs/Learn/Common_questions/What_is_a_domain_name", type: "docs" },
              { title: "What is a domain name? (Cloudflare)", url: "https://www.cloudflare.com/learning/dns/glossary/what-is-a-domain-name/", type: "article" },
            ],
          },
          {
            slug: "hosting", title: "What is Web Hosting?", estimatedMinutes: 20, sortOrder: 4, difficulty: "BEGINNER" as const, tags: ["fundamentals", "hosting"],
            resourceLinks: [
              { title: "What Is Web Hosting? Explained", url: "https://www.youtube.com/watch?v=htbY9-yggB0", type: "video" },
              { title: "MDN: What is a web server?", url: "https://developer.mozilla.org/en-US/docs/Learn/Common_questions/What_is_a_web_server", type: "docs" },
            ],
          },
          {
            slug: "dns", title: "DNS and how it works", estimatedMinutes: 30, sortOrder: 5, difficulty: "BEGINNER" as const, tags: ["networking", "dns"],
            description: "The Domain Name System translates domain names to IP addresses. Learn how DNS resolution works.",
            resourceLinks: [
              { title: "How DNS Works (comic)", url: "https://howdns.works/", type: "interactive" },
              { title: "DNS Explained in 100 Seconds (Fireship)", url: "https://www.youtube.com/watch?v=UVR9lhUGAyU", type: "video" },
              { title: "Cloudflare: What is DNS?", url: "https://www.cloudflare.com/learning/dns/what-is-dns/", type: "article" },
            ],
          },
          {
            slug: "browsers", title: "Browsers and how they work", estimatedMinutes: 45, sortOrder: 6, difficulty: "BEGINNER" as const, tags: ["fundamentals", "browser"],
            description: "Learn about browser engines, rendering pipeline, DOM construction, CSSOM, and the critical rendering path.",
            resourceLinks: [
              { title: "How Browsers Work (web.dev)", url: "https://web.dev/howbrowserswork/", type: "article" },
              { title: "Inside look at modern web browser (Chrome team)", url: "https://developer.chrome.com/blog/inside-browser-part1", type: "article" },
            ],
          },
        ],
      },
      {
        slug: "html",
        title: "HTML",
        description: "The backbone of every web page. Learn to structure content with semantic, accessible HTML.",
        difficulty: "BEGINNER" as const,
        estimatedMinutes: 600,
        sortOrder: 2,
        tags: ["html", "fundamentals"],
        children: [
          {
            slug: "html-basics", title: "Learn the Basics", estimatedMinutes: 120, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["html"],
            description: "Elements, attributes, document structure, head vs body, headings, paragraphs, lists, links, and images.",
            resourceLinks: [
              { title: "MDN: Getting started with HTML", url: "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML", type: "docs" },
              { title: "HTML Full Course for Beginners (freeCodeCamp)", url: "https://www.youtube.com/watch?v=kUMe1FH4CHE", type: "video" },
              { title: "W3Schools HTML Tutorial", url: "https://www.w3schools.com/html/", type: "tutorial" },
              { title: "freeCodeCamp Responsive Web Design", url: "https://www.freecodecamp.org/learn/2022/responsive-web-design/", type: "course" },
            ],
          },
          {
            slug: "semantic-html", title: "Writing Semantic HTML", estimatedMinutes: 90, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["html", "accessibility", "seo"],
            description: "Use header, main, section, article, nav, footer, aside — not just divs. Semantic HTML improves SEO and accessibility.",
            resourceLinks: [
              { title: "MDN: HTML elements reference", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element", type: "docs" },
              { title: "Semantic HTML Guide (web.dev)", url: "https://web.dev/learn/html/semantic-html/", type: "article" },
            ],
          },
          {
            slug: "forms-validation", title: "Forms and Validations", estimatedMinutes: 120, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["html", "forms"],
            description: "HTML form elements, input types, validation attributes, form submission, and the constraint validation API.",
            resourceLinks: [
              { title: "MDN: Web forms guide", url: "https://developer.mozilla.org/en-US/docs/Learn/Forms", type: "docs" },
              { title: "web.dev: Learn Forms", url: "https://web.dev/learn/forms/", type: "course" },
            ],
          },
          {
            slug: "accessibility", title: "Accessibility (a11y)", estimatedMinutes: 90, sortOrder: 4, difficulty: "INTERMEDIATE" as const, tags: ["accessibility", "aria"],
            description: "Make websites usable by everyone. ARIA roles, keyboard navigation, screen readers, and WCAG guidelines.",
            resourceLinks: [
              { title: "web.dev: Learn Accessibility", url: "https://web.dev/learn/accessibility/", type: "course" },
              { title: "MDN: Accessibility", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility", type: "docs" },
              { title: "A11Y Project Checklist", url: "https://www.a11yproject.com/checklist/", type: "tool" },
            ],
          },
          {
            slug: "seo-basics", title: "SEO Basics", estimatedMinutes: 60, sortOrder: 5, difficulty: "BEGINNER" as const, tags: ["seo"],
            description: "Title tags, meta descriptions, Open Graph, structured data, sitemaps, and robots.txt.",
            resourceLinks: [
              { title: "Google SEO Starter Guide", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide", type: "docs" },
              { title: "web.dev: Discoverable", url: "https://web.dev/discoverable/", type: "article" },
            ],
          },
        ],
      },
      {
        slug: "css",
        title: "CSS",
        description: "Style and layout web pages with CSS. From basics to modern layouts and responsive design.",
        difficulty: "BEGINNER" as const,
        estimatedMinutes: 900,
        sortOrder: 3,
        tags: ["css", "styling"],
        children: [
          {
            slug: "css-basics", title: "Learn the Basics", estimatedMinutes: 150, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["css"],
            description: "Selectors, properties, specificity, the box model, colors, typography, and units.",
            resourceLinks: [
              { title: "web.dev: Learn CSS", url: "https://web.dev/learn/css/", type: "course" },
              { title: "MDN: CSS first steps", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps", type: "docs" },
              { title: "CSS Crash Course (Traversy Media)", url: "https://www.youtube.com/watch?v=yfoY53QXEnI", type: "video" },
            ],
          },
          {
            slug: "css-layouts", title: "Making Layouts", estimatedMinutes: 180, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["css", "layout", "flexbox", "grid"],
            description: "Master Flexbox and CSS Grid to create any layout. Understand float, positioning, and stacking context.",
            resourceLinks: [
              { title: "CSS-Tricks: A Complete Guide to Flexbox", url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/", type: "article" },
              { title: "CSS-Tricks: A Complete Guide to Grid", url: "https://css-tricks.com/snippets/css/complete-guide-grid/", type: "article" },
              { title: "Flexbox Froggy (game)", url: "https://flexboxfroggy.com/", type: "interactive" },
              { title: "Grid Garden (game)", url: "https://cssgridgarden.com/", type: "interactive" },
            ],
          },
          {
            slug: "responsive-design", title: "Responsive Design", estimatedMinutes: 120, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["css", "responsive", "mobile"],
            description: "Media queries, mobile-first design, viewport units, fluid typography, and container queries.",
            resourceLinks: [
              { title: "web.dev: Responsive web design basics", url: "https://web.dev/responsive-web-design-basics/", type: "article" },
              { title: "MDN: Responsive design", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design", type: "docs" },
            ],
          },
        ],
      },
      {
        slug: "javascript",
        title: "JavaScript",
        description: "The programming language of the web. From basics to async patterns and ES6+ features.",
        difficulty: "BEGINNER" as const,
        estimatedMinutes: 1800,
        sortOrder: 4,
        tags: ["javascript", "programming"],
        children: [
          {
            slug: "js-basics", title: "Learn the Basics", estimatedMinutes: 300, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["javascript"],
            description: "Variables, data types, operators, control flow, loops, functions, scope, and error handling.",
            resourceLinks: [
              { title: "javascript.info — The Modern JavaScript Tutorial", url: "https://javascript.info/", type: "tutorial" },
              { title: "MDN: JavaScript Guide", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", type: "docs" },
              { title: "freeCodeCamp: JavaScript Algorithms and Data Structures", url: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/", type: "course" },
              { title: "Eloquent JavaScript (free book)", url: "https://eloquentjavascript.net/", type: "article" },
            ],
          },
          {
            slug: "dom-manipulation", title: "Learn DOM Manipulation", estimatedMinutes: 180, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["javascript", "dom"],
            description: "Select, create, modify, and remove DOM elements. Handle events and understand event delegation.",
            resourceLinks: [
              { title: "MDN: Introduction to the DOM", url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction", type: "docs" },
              { title: "JavaScript DOM Crash Course (Traversy Media)", url: "https://www.youtube.com/watch?v=0ik6X4DJKCc", type: "video" },
            ],
          },
          {
            slug: "fetch-api", title: "Fetch API / Ajax (XHR)", estimatedMinutes: 90, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["javascript", "http", "api"],
            description: "Make HTTP requests from the browser. Fetch API, response handling, JSON parsing, and error handling.",
            resourceLinks: [
              { title: "MDN: Using Fetch", url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch", type: "docs" },
              { title: "javascript.info: Fetch", url: "https://javascript.info/fetch", type: "tutorial" },
            ],
          },
          {
            slug: "async-js", title: "Async JavaScript (Promises, Async/Await)", estimatedMinutes: 240, sortOrder: 4, difficulty: "INTERMEDIATE" as const, tags: ["javascript", "async"],
            description: "Callbacks, Promises, async/await, the event loop, microtasks, and concurrent patterns.",
            resourceLinks: [
              { title: "javascript.info: Promises, async/await", url: "https://javascript.info/async", type: "tutorial" },
              { title: "What the heck is the event loop? (JSConf)", url: "https://www.youtube.com/watch?v=8aGhZQkoFbQ", type: "video" },
              { title: "MDN: Asynchronous JavaScript", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous", type: "docs" },
            ],
          },
          {
            slug: "es6-plus", title: "ES6+ Features", estimatedMinutes: 180, sortOrder: 5, difficulty: "INTERMEDIATE" as const, tags: ["javascript", "es6"],
            description: "Destructuring, spread/rest, template literals, arrow functions, classes, modules, Map/Set, optional chaining.",
            resourceLinks: [
              { title: "ES6 Features Overview", url: "https://es6-features.org/", type: "article" },
              { title: "javascript.info: The Modern JS Tutorial", url: "https://javascript.info/", type: "tutorial" },
            ],
          },
        ],
      },
      {
        slug: "version-control",
        title: "Version Control Systems",
        description: "Track changes to your code and collaborate with others using Git.",
        difficulty: "BEGINNER" as const,
        estimatedMinutes: 180,
        sortOrder: 5,
        tags: ["git", "version-control"],
        children: [
          {
            slug: "git-basics", title: "Git", estimatedMinutes: 120, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["git"],
            description: "Init, add, commit, branch, merge, rebase, stash, log, and working with remotes.",
            resourceLinks: [
              { title: "Git Handbook (GitHub)", url: "https://guides.github.com/introduction/git-handbook/", type: "article" },
              { title: "Learn Git Branching (interactive)", url: "https://learngitbranching.js.org/", type: "interactive" },
              { title: "Pro Git Book (free)", url: "https://git-scm.com/book/en/v2", type: "article" },
              { title: "Git & GitHub Crash Course (Traversy Media)", url: "https://www.youtube.com/watch?v=SWYqp7iY_Tc", type: "video" },
            ],
          },
          {
            slug: "github", title: "GitHub", estimatedMinutes: 60, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["github", "git"],
            description: "Pull requests, issues, actions, forks, code review, and open source contribution workflows.",
            resourceLinks: [
              { title: "GitHub Skills (official courses)", url: "https://skills.github.com/", type: "course" },
              { title: "GitHub Docs: Hello World", url: "https://docs.github.com/en/get-started/quickstart/hello-world", type: "docs" },
            ],
          },
        ],
      },
      {
        slug: "package-managers",
        title: "Package Managers",
        description: "Install and manage third-party libraries and dependencies for your projects.",
        difficulty: "BEGINNER" as const,
        estimatedMinutes: 90,
        sortOrder: 6,
        tags: ["tooling", "npm"],
        children: [
          {
            slug: "npm", title: "npm", estimatedMinutes: 45, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["npm", "tooling"],
            description: "The default Node.js package manager. npm install, scripts, package.json, and the npm registry.",
            resourceLinks: [
              { title: "npm Docs: Getting started", url: "https://docs.npmjs.com/getting-started", type: "docs" },
              { title: "NPM Crash Course (Traversy Media)", url: "https://www.youtube.com/watch?v=jHDhaSSKmB0", type: "video" },
            ],
          },
          {
            slug: "pnpm", title: "pnpm", estimatedMinutes: 30, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["pnpm", "tooling"], isOptional: true,
            resourceLinks: [
              { title: "pnpm Official Docs", url: "https://pnpm.io/", type: "docs" },
            ],
          },
          {
            slug: "yarn", title: "yarn", estimatedMinutes: 30, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["yarn", "tooling"], isOptional: true,
            resourceLinks: [
              { title: "Yarn Official Docs", url: "https://yarnpkg.com/getting-started", type: "docs" },
            ],
          },
        ],
      },
      {
        slug: "frameworks",
        title: "Pick a Framework",
        description: "Modern UI frameworks for building interactive web applications.",
        difficulty: "INTERMEDIATE" as const,
        estimatedMinutes: 1200,
        sortOrder: 7,
        tags: ["frameworks"],
        children: [
          {
            slug: "react", title: "React", estimatedMinutes: 480, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["react", "javascript"],
            description: "Component-based UI library. JSX, hooks, state, props, context, effects, and the React ecosystem.",
            resourceLinks: [
              { title: "React Official Tutorial", url: "https://react.dev/learn", type: "docs" },
              { title: "Full React Course 2024 (freeCodeCamp)", url: "https://www.youtube.com/watch?v=bMknfKXIFA8", type: "video" },
              { title: "React TypeScript Cheatsheet", url: "https://react-typescript-cheatsheet.netlify.app/", type: "article" },
            ],
          },
          {
            slug: "vue", title: "Vue.js", estimatedMinutes: 360, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["vue", "javascript"], isOptional: true,
            description: "Progressive framework with single-file components, Composition API, and Vue Router.",
            resourceLinks: [
              { title: "Vue.js Official Guide", url: "https://vuejs.org/guide/introduction.html", type: "docs" },
              { title: "Vue 3 Crash Course (Traversy Media)", url: "https://www.youtube.com/watch?v=ZqgiuPt5QZo", type: "video" },
            ],
          },
          {
            slug: "angular", title: "Angular", estimatedMinutes: 360, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["angular", "typescript"], isOptional: true,
            description: "Full-featured framework with TypeScript, dependency injection, RxJS, and the Angular CLI.",
            resourceLinks: [
              { title: "Angular Official Tutorial", url: "https://angular.dev/tutorials", type: "docs" },
            ],
          },
          {
            slug: "svelte", title: "Svelte", estimatedMinutes: 240, sortOrder: 4, difficulty: "INTERMEDIATE" as const, tags: ["svelte", "javascript"], isOptional: true,
            description: "Compiler-based framework with no virtual DOM. Reactive declarations and minimal boilerplate.",
            resourceLinks: [
              { title: "Svelte Official Tutorial", url: "https://svelte.dev/tutorial", type: "interactive" },
            ],
          },
        ],
      },
      {
        slug: "writing-css",
        title: "Writing CSS",
        description: "CSS frameworks and utility-first approaches for rapid UI development.",
        difficulty: "INTERMEDIATE" as const,
        estimatedMinutes: 180,
        sortOrder: 8,
        tags: ["css", "tailwind"],
        children: [
          {
            slug: "tailwind", title: "Tailwind CSS", estimatedMinutes: 120, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["tailwind", "css"],
            description: "Utility-first CSS framework. Compose styles directly in your HTML with a consistent design system.",
            resourceLinks: [
              { title: "Tailwind CSS Docs", url: "https://tailwindcss.com/docs", type: "docs" },
              { title: "Tailwind CSS Crash Course (Traversy Media)", url: "https://www.youtube.com/watch?v=UBOj6rqRUME", type: "video" },
            ],
          },
          {
            slug: "css-architecture-bem", title: "BEM", estimatedMinutes: 60, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["css", "architecture"], isOptional: true,
            resourceLinks: [
              { title: "BEM Methodology", url: "https://en.bem.info/methodology/", type: "docs" },
            ],
          },
        ],
      },
      {
        slug: "css-preprocessors",
        title: "CSS Preprocessors",
        description: "Extend CSS with variables, nesting, mixins, and functions.",
        difficulty: "INTERMEDIATE" as const,
        estimatedMinutes: 120,
        sortOrder: 9,
        tags: ["css", "sass"],
        children: [
          {
            slug: "sass", title: "Sass", estimatedMinutes: 60, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["sass", "css"],
            resourceLinks: [
              { title: "Sass Official Guide", url: "https://sass-lang.com/guide/", type: "docs" },
              { title: "Sass Crash Course (Traversy Media)", url: "https://www.youtube.com/watch?v=nu5mdN2JIwM", type: "video" },
            ],
          },
          {
            slug: "postcss", title: "PostCSS", estimatedMinutes: 60, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["postcss", "css"], isOptional: true,
            resourceLinks: [
              { title: "PostCSS Documentation", url: "https://postcss.org/", type: "docs" },
            ],
          },
        ],
      },
      {
        slug: "linters-formatters",
        title: "Linters and Formatters",
        description: "Enforce code quality and consistent formatting automatically.",
        difficulty: "BEGINNER" as const,
        estimatedMinutes: 90,
        sortOrder: 10,
        tags: ["tooling", "quality"],
        children: [
          {
            slug: "prettier", title: "Prettier", estimatedMinutes: 30, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["prettier", "formatting"],
            resourceLinks: [
              { title: "Prettier Docs", url: "https://prettier.io/docs/en/", type: "docs" },
            ],
          },
          {
            slug: "eslint", title: "ESLint", estimatedMinutes: 60, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["eslint", "linting"],
            resourceLinks: [
              { title: "ESLint Getting Started", url: "https://eslint.org/docs/latest/use/getting-started", type: "docs" },
            ],
          },
        ],
      },
      {
        slug: "build-tools",
        title: "Build Tools",
        description: "Module bundlers and build tools that transform and optimize your code.",
        difficulty: "INTERMEDIATE" as const,
        estimatedMinutes: 300,
        sortOrder: 11,
        tags: ["tooling", "build"],
        children: [
          {
            slug: "vite", title: "Vite", estimatedMinutes: 60, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["vite", "build"],
            description: "Lightning-fast dev server and build tool. ESM-based with HMR, plugin system, and framework agnostic.",
            resourceLinks: [
              { title: "Vite Official Guide", url: "https://vitejs.dev/guide/", type: "docs" },
              { title: "Vite in 100 Seconds (Fireship)", url: "https://www.youtube.com/watch?v=KCrXgy8qtjM", type: "video" },
            ],
          },
          {
            slug: "esbuild", title: "esbuild", estimatedMinutes: 30, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["esbuild", "build"],
            resourceLinks: [
              { title: "esbuild Documentation", url: "https://esbuild.github.io/", type: "docs" },
            ],
          },
          {
            slug: "webpack", title: "Webpack", estimatedMinutes: 120, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["webpack", "build"], isOptional: true,
            resourceLinks: [
              { title: "Webpack Getting Started", url: "https://webpack.js.org/guides/getting-started/", type: "docs" },
            ],
          },
        ],
      },
      {
        slug: "testing",
        title: "Testing",
        description: "Ensure code quality with unit, integration, and end-to-end tests.",
        difficulty: "INTERMEDIATE" as const,
        estimatedMinutes: 480,
        sortOrder: 12,
        tags: ["testing", "quality"],
        children: [
          {
            slug: "vitest", title: "Vitest", estimatedMinutes: 120, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["testing", "vitest"],
            description: "Blazing fast unit testing framework powered by Vite. Compatible with Jest API.",
            resourceLinks: [
              { title: "Vitest Official Guide", url: "https://vitest.dev/guide/", type: "docs" },
            ],
          },
          {
            slug: "jest", title: "Jest", estimatedMinutes: 120, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["testing", "jest"], isOptional: true,
            resourceLinks: [
              { title: "Jest Getting Started", url: "https://jestjs.io/docs/getting-started", type: "docs" },
            ],
          },
          {
            slug: "playwright", title: "Playwright", estimatedMinutes: 120, sortOrder: 3, difficulty: "ADVANCED" as const, tags: ["testing", "e2e"],
            description: "End-to-end testing framework. Cross-browser testing, auto-waiting, tracing, and codegen.",
            resourceLinks: [
              { title: "Playwright Official Docs", url: "https://playwright.dev/docs/intro", type: "docs" },
              { title: "Playwright Tutorial (freeCodeCamp)", url: "https://www.youtube.com/watch?v=wawbt1cATsk", type: "video" },
            ],
          },
          {
            slug: "cypress", title: "Cypress", estimatedMinutes: 120, sortOrder: 4, difficulty: "ADVANCED" as const, tags: ["testing", "e2e"], isOptional: true,
            resourceLinks: [
              { title: "Cypress Official Docs", url: "https://docs.cypress.io/", type: "docs" },
            ],
          },
        ],
      },
      {
        slug: "authentication",
        title: "Authentication Strategies",
        description: "Secure your applications. JWT, OAuth, SSO, session-based auth, and more.",
        difficulty: "INTERMEDIATE" as const,
        estimatedMinutes: 180,
        sortOrder: 13,
        tags: ["auth", "security"],
        children: [
          {
            slug: "jwt", title: "JWT", estimatedMinutes: 60, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["jwt", "auth"],
            resourceLinks: [
              { title: "JWT.io Introduction", url: "https://jwt.io/introduction", type: "article" },
              { title: "JWT Authentication Tutorial", url: "https://www.youtube.com/watch?v=mbsmsi7l3r4", type: "video" },
            ],
          },
          {
            slug: "oauth", title: "OAuth 2.0", estimatedMinutes: 60, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["oauth", "auth"],
            resourceLinks: [
              { title: "OAuth 2.0 Simplified", url: "https://aaronparecki.com/oauth-2-simplified/", type: "article" },
            ],
          },
          {
            slug: "session-auth", title: "Session-based Auth", estimatedMinutes: 60, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["session", "auth"],
            resourceLinks: [
              { title: "Session vs Token Authentication", url: "https://www.youtube.com/watch?v=UBUNrFtufWo", type: "video" },
            ],
          },
        ],
      },
      {
        slug: "web-security",
        title: "Web Security Basics",
        description: "Protect your applications from common security threats.",
        difficulty: "INTERMEDIATE" as const,
        estimatedMinutes: 180,
        sortOrder: 14,
        tags: ["security"],
        children: [
          {
            slug: "cors", title: "CORS", estimatedMinutes: 30, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["cors", "security"],
            resourceLinks: [
              { title: "MDN: Cross-Origin Resource Sharing (CORS)", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS", type: "docs" },
            ],
          },
          {
            slug: "https", title: "HTTPS", estimatedMinutes: 30, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["https", "security"],
            resourceLinks: [
              { title: "How HTTPS Works (comic)", url: "https://howhttps.works/", type: "interactive" },
            ],
          },
          {
            slug: "csp", title: "Content Security Policy", estimatedMinutes: 30, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["csp", "security"],
            resourceLinks: [
              { title: "MDN: Content Security Policy (CSP)", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP", type: "docs" },
            ],
          },
          {
            slug: "owasp", title: "OWASP Security Risks", estimatedMinutes: 60, sortOrder: 4, difficulty: "INTERMEDIATE" as const, tags: ["owasp", "security"],
            resourceLinks: [
              { title: "OWASP Top Ten", url: "https://owasp.org/www-project-top-ten/", type: "article" },
            ],
          },
        ],
      },
      {
        slug: "typescript",
        title: "TypeScript",
        description: "Typed superset of JavaScript. Type safety, interfaces, generics, and tooling benefits.",
        difficulty: "INTERMEDIATE" as const,
        estimatedMinutes: 300,
        sortOrder: 15,
        tags: ["typescript", "javascript"],
        children: [
          {
            slug: "ts-basics", title: "TypeScript Basics", estimatedMinutes: 180, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["typescript"],
            description: "Types, interfaces, enums, generics, type narrowing, utility types, and tsconfig.",
            resourceLinks: [
              { title: "TypeScript Official Handbook", url: "https://www.typescriptlang.org/docs/handbook/", type: "docs" },
              { title: "TypeScript in 100 Seconds (Fireship)", url: "https://www.youtube.com/watch?v=zQnBQ4tB3ZA", type: "video" },
              { title: "Total TypeScript (Matt Pocock)", url: "https://www.totaltypescript.com/tutorials", type: "course" },
            ],
          },
          {
            slug: "ts-advanced", title: "Advanced TypeScript", estimatedMinutes: 120, sortOrder: 2, difficulty: "ADVANCED" as const, tags: ["typescript", "advanced"],
            description: "Conditional types, mapped types, template literal types, declaration merging, and module augmentation.",
            resourceLinks: [
              { title: "Type Challenges (GitHub)", url: "https://github.com/type-challenges/type-challenges", type: "interactive" },
            ],
          },
        ],
      },
      {
        slug: "ssr",
        title: "Server-Side Rendering (SSR)",
        description: "Render pages on the server for better performance and SEO.",
        difficulty: "ADVANCED" as const,
        estimatedMinutes: 300,
        sortOrder: 16,
        tags: ["ssr", "frameworks"],
        children: [
          {
            slug: "nextjs", title: "Next.js", estimatedMinutes: 180, sortOrder: 1, difficulty: "ADVANCED" as const, tags: ["nextjs", "react", "ssr"],
            description: "The React framework for the web. App Router, Server Components, SSR, SSG, ISR, and API routes.",
            resourceLinks: [
              { title: "Next.js Official Tutorial", url: "https://nextjs.org/learn", type: "course" },
              { title: "Next.js Documentation", url: "https://nextjs.org/docs", type: "docs" },
            ],
          },
          {
            slug: "astro", title: "Astro", estimatedMinutes: 120, sortOrder: 2, difficulty: "ADVANCED" as const, tags: ["astro", "ssr"],
            description: "Content-focused framework with zero-JS by default. Island architecture and multi-framework support.",
            resourceLinks: [
              { title: "Astro Official Tutorial", url: "https://docs.astro.build/en/tutorial/0-introduction/", type: "course" },
            ],
          },
        ],
      },
      {
        slug: "performance",
        title: "Performance",
        description: "Measure and improve web performance for better user experience.",
        difficulty: "ADVANCED" as const,
        estimatedMinutes: 300,
        sortOrder: 17,
        tags: ["performance", "optimization"],
        children: [
          {
            slug: "performance-metrics", title: "Performance Metrics", estimatedMinutes: 60, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["performance", "web-vitals"],
            description: "Core Web Vitals (LCP, FID, CLS), TTFB, FCP, and how to measure them.",
            resourceLinks: [
              { title: "web.dev: Web Vitals", url: "https://web.dev/vitals/", type: "article" },
              { title: "web.dev: Metrics", url: "https://web.dev/metrics/", type: "docs" },
            ],
          },
          {
            slug: "lighthouse", title: "Using Lighthouse", estimatedMinutes: 45, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["lighthouse", "performance"],
            resourceLinks: [
              { title: "Lighthouse Overview (Chrome Developers)", url: "https://developer.chrome.com/docs/lighthouse/overview", type: "docs" },
            ],
          },
          {
            slug: "prpl-pattern", title: "PRPL Pattern", estimatedMinutes: 30, sortOrder: 3, difficulty: "ADVANCED" as const, tags: ["performance", "architecture"],
            resourceLinks: [
              { title: "web.dev: Apply instant loading with the PRPL pattern", url: "https://web.dev/apply-instant-loading-with-prpl/", type: "article" },
            ],
          },
        ],
      },
    ];

    for (const topic of topics) {
      const { children, ...parentData } = topic;
      const parent = await prisma.roadmapTopic.upsert({
        where: { roadmapId_slug: { roadmapId: frontend.id, slug: parentData.slug } },
        update: { ...parentData, roadmapId: frontend.id },
        create: { ...parentData, roadmapId: frontend.id },
      });

      if (children) {
        for (const child of children) {
          const { resourceLinks, ...childData } = child as any;
          await prisma.roadmapTopic.upsert({
            where: { roadmapId_slug: { roadmapId: frontend.id, slug: childData.slug } },
            update: { ...childData, roadmapId: frontend.id, parentId: parent.id, resourceLinks: resourceLinks || undefined },
            create: { ...childData, roadmapId: frontend.id, parentId: parent.id, resourceLinks: resourceLinks || undefined },
          });
        }
      }
    }
  }

  // ── Helper to seed any roadmap's topics ──
  async function seedTopics(slug: string, topics: any[]) {
    const roadmap = await prisma.roadmap.findUnique({ where: { slug } });
    if (!roadmap) return;
    for (const topic of topics) {
      const { children, ...parentData } = topic;
      const parent = await prisma.roadmapTopic.upsert({
        where: { roadmapId_slug: { roadmapId: roadmap.id, slug: parentData.slug } },
        update: { ...parentData, roadmapId: roadmap.id },
        create: { ...parentData, roadmapId: roadmap.id },
      });
      if (children) {
        for (const child of children) {
          const { resourceLinks, ...childData } = child as any;
          await prisma.roadmapTopic.upsert({
            where: { roadmapId_slug: { roadmapId: roadmap.id, slug: childData.slug } },
            update: { ...childData, roadmapId: roadmap.id, parentId: parent.id, resourceLinks: resourceLinks || undefined },
            create: { ...childData, roadmapId: roadmap.id, parentId: parent.id, resourceLinks: resourceLinks || undefined },
          });
        }
      }
    }
    console.log(`  ✅ ${slug}: ${topics.reduce((s, t) => s + 1 + (t.children?.length || 0), 0)} topics`);
  }

  // ── Backend Roadmap Topics ──
  await seedTopics("backend", [
    {
      slug: "backend-internet", title: "Internet & Protocols", description: "Understand HTTP, HTTPS, TCP/IP, and how the web works from the server side.", difficulty: "BEGINNER" as const, estimatedMinutes: 120, sortOrder: 1, tags: ["fundamentals", "networking"],
      children: [
        { slug: "be-how-internet-works", title: "How does the Internet work?", estimatedMinutes: 30, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["fundamentals"], resourceLinks: [{ title: "How Does the Internet Work? — Stanford", url: "https://web.stanford.edu/class/msande91si/www-spr04/readings/week1/InternetWhitepaper.htm", type: "article" }] },
        { slug: "be-http", title: "HTTP/HTTPS in Depth", estimatedMinutes: 45, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["http", "protocols"], resourceLinks: [{ title: "MDN: HTTP Overview", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview", type: "docs" }] },
        { slug: "be-dns", title: "DNS and How It Works", estimatedMinutes: 25, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["dns", "networking"], resourceLinks: [{ title: "Cloudflare: What is DNS?", url: "https://www.cloudflare.com/learning/dns/what-is-dns/", type: "article" }] },
        { slug: "be-tcp-udp", title: "TCP vs UDP", estimatedMinutes: 20, sortOrder: 4, difficulty: "BEGINNER" as const, tags: ["networking", "protocols"], resourceLinks: [{ title: "TCP vs UDP (Fireship)", url: "https://www.youtube.com/watch?v=qqRYhcV0Fvg", type: "video" }] },
      ],
    },
    {
      slug: "backend-language", title: "Pick a Language", description: "Choose and master a backend language: Node.js, Python, Go, Java, or Rust.", difficulty: "BEGINNER" as const, estimatedMinutes: 300, sortOrder: 2, tags: ["language"],
      children: [
        { slug: "be-nodejs-basics", title: "Node.js Fundamentals", estimatedMinutes: 120, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["nodejs", "javascript"], resourceLinks: [{ title: "Node.js Official Docs", url: "https://nodejs.org/en/learn", type: "docs" }, { title: "Node.js Full Course (freeCodeCamp)", url: "https://www.youtube.com/watch?v=Oe421EPjeBE", type: "video" }] },
        { slug: "be-python-basics", title: "Python Fundamentals", estimatedMinutes: 120, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["python"], resourceLinks: [{ title: "Python Official Tutorial", url: "https://docs.python.org/3/tutorial/", type: "docs" }, { title: "Python for Beginners (freeCodeCamp)", url: "https://www.youtube.com/watch?v=rfscVS0vtbw", type: "video" }] },
        { slug: "be-go-basics", title: "Go Fundamentals", estimatedMinutes: 60, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["go", "golang"], resourceLinks: [{ title: "Go by Example", url: "https://gobyexample.com/", type: "tutorial" }, { title: "A Tour of Go", url: "https://go.dev/tour/welcome/1", type: "interactive" }] },
      ],
    },
    {
      slug: "backend-databases", title: "Databases", description: "Relational and NoSQL databases, ORMs, and data modeling.", difficulty: "BEGINNER" as const, estimatedMinutes: 400, sortOrder: 3, tags: ["databases"],
      children: [
        { slug: "be-sql-fundamentals", title: "SQL Fundamentals", estimatedMinutes: 120, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["sql", "databases"], resourceLinks: [{ title: "SQLBolt — Interactive SQL Lessons", url: "https://sqlbolt.com/", type: "interactive" }, { title: "SQL Tutorial (W3Schools)", url: "https://www.w3schools.com/sql/", type: "tutorial" }] },
        { slug: "be-postgresql", title: "PostgreSQL", estimatedMinutes: 90, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["postgresql", "sql"], resourceLinks: [{ title: "PostgreSQL Tutorial", url: "https://www.postgresqltutorial.com/", type: "tutorial" }, { title: "PostgreSQL Official Docs", url: "https://www.postgresql.org/docs/current/tutorial.html", type: "docs" }] },
        { slug: "be-mongodb", title: "MongoDB Basics", estimatedMinutes: 60, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["mongodb", "nosql"], resourceLinks: [{ title: "MongoDB University (Free)", url: "https://learn.mongodb.com/", type: "course" }] },
        { slug: "be-orms", title: "ORMs (Prisma, Sequelize, SQLAlchemy)", estimatedMinutes: 90, sortOrder: 4, difficulty: "INTERMEDIATE" as const, tags: ["orm", "prisma"], resourceLinks: [{ title: "Prisma Official Docs", url: "https://www.prisma.io/docs", type: "docs" }, { title: "Prisma Crash Course (Traversy Media)", url: "https://www.youtube.com/watch?v=RebA5J-rlwg", type: "video" }] },
        { slug: "be-data-modeling", title: "Database Design & Normalization", estimatedMinutes: 60, sortOrder: 5, difficulty: "INTERMEDIATE" as const, tags: ["database-design", "normalization"], resourceLinks: [{ title: "Database Normalization Explained", url: "https://www.youtube.com/watch?v=GFQaEYEc8_8", type: "video" }] },
      ],
    },
    {
      slug: "backend-apis", title: "APIs", description: "Design and build RESTful and GraphQL APIs.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 350, sortOrder: 4, tags: ["api"],
      children: [
        { slug: "be-rest-apis", title: "REST API Design", estimatedMinutes: 90, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["rest", "api"], resourceLinks: [{ title: "RESTful API Design (Best Practices)", url: "https://stackoverflow.blog/2020/03/02/best-practices-for-rest-api-design/", type: "article" }, { title: "REST API Tutorial", url: "https://restfulapi.net/", type: "tutorial" }] },
        { slug: "be-graphql", title: "GraphQL Basics", estimatedMinutes: 90, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["graphql", "api"], resourceLinks: [{ title: "GraphQL Official Docs", url: "https://graphql.org/learn/", type: "docs" }, { title: "GraphQL Crash Course (Traversy Media)", url: "https://www.youtube.com/watch?v=BcLNfwF04Kw", type: "video" }] },
        { slug: "be-authentication", title: "Authentication (JWT, OAuth, Sessions)", estimatedMinutes: 120, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["auth", "jwt", "oauth"], resourceLinks: [{ title: "JWT.io Introduction", url: "https://jwt.io/introduction", type: "docs" }, { title: "Session vs Token Auth (Fireship)", url: "https://www.youtube.com/watch?v=UBUNrFtufWo", type: "video" }] },
        { slug: "be-rate-limiting", title: "Rate Limiting & Throttling", estimatedMinutes: 30, sortOrder: 4, difficulty: "INTERMEDIATE" as const, tags: ["security", "api"], resourceLinks: [{ title: "Rate Limiting (Cloudflare)", url: "https://www.cloudflare.com/learning/bots/what-is-rate-limiting/", type: "article" }] },
      ],
    },
    {
      slug: "backend-caching", title: "Caching", description: "Caching strategies, Redis, CDNs, and HTTP caching.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 150, sortOrder: 5, tags: ["caching", "performance"],
      children: [
        { slug: "be-caching-strategies", title: "Caching Strategies", estimatedMinutes: 45, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["caching"], resourceLinks: [{ title: "Caching Overview (AWS)", url: "https://aws.amazon.com/caching/", type: "article" }] },
        { slug: "be-redis", title: "Redis", estimatedMinutes: 60, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["redis", "caching"], resourceLinks: [{ title: "Redis Official Docs", url: "https://redis.io/docs/", type: "docs" }, { title: "Redis Crash Course (Traversy Media)", url: "https://www.youtube.com/watch?v=jgpVdJB2sKQ", type: "video" }] },
        { slug: "be-http-caching", title: "HTTP Caching Headers", estimatedMinutes: 30, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["http", "caching"], resourceLinks: [{ title: "MDN: HTTP Caching", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching", type: "docs" }] },
      ],
    },
    {
      slug: "backend-testing", title: "Testing", description: "Unit, integration, and end-to-end testing for backend applications.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 200, sortOrder: 6, tags: ["testing"],
      children: [
        { slug: "be-unit-testing", title: "Unit Testing", estimatedMinutes: 60, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["testing", "unit-tests"], resourceLinks: [{ title: "Jest Official Docs", url: "https://jestjs.io/docs/getting-started", type: "docs" }, { title: "Vitest Guide", url: "https://vitest.dev/guide/", type: "docs" }] },
        { slug: "be-integration-testing", title: "Integration Testing", estimatedMinutes: 60, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["testing"], resourceLinks: [{ title: "Supertest for HTTP Testing", url: "https://github.com/ladjs/supertest", type: "github" }] },
        { slug: "be-e2e-testing", title: "End-to-End Testing", estimatedMinutes: 45, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["testing", "e2e"], resourceLinks: [{ title: "Playwright Official Docs", url: "https://playwright.dev/docs/intro", type: "docs" }] },
      ],
    },
    {
      slug: "backend-deployment", title: "Deployment & DevOps Basics", description: "Deploy backend apps with Docker, CI/CD, and cloud platforms.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 200, sortOrder: 7, tags: ["deployment", "devops"],
      children: [
        { slug: "be-docker-basics", title: "Docker for Backend Devs", estimatedMinutes: 60, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["docker"], resourceLinks: [{ title: "Docker Official Getting Started", url: "https://docs.docker.com/get-started/", type: "docs" }, { title: "Docker in 100 Seconds (Fireship)", url: "https://www.youtube.com/watch?v=Gjnup-PuquQ", type: "video" }] },
        { slug: "be-cicd", title: "CI/CD Basics", estimatedMinutes: 45, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["cicd", "devops"], resourceLinks: [{ title: "GitHub Actions Docs", url: "https://docs.github.com/en/actions", type: "docs" }] },
        { slug: "be-cloud-deploy", title: "Deploying to Cloud (AWS/GCP/Vercel)", estimatedMinutes: 60, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["cloud", "deployment"], resourceLinks: [{ title: "Deploy Node.js to Railway", url: "https://docs.railway.app/", type: "docs" }] },
        { slug: "be-monitoring", title: "Logging & Monitoring", estimatedMinutes: 45, sortOrder: 4, difficulty: "ADVANCED" as const, tags: ["monitoring", "logging"], resourceLinks: [{ title: "The Art of Logging (article)", url: "https://www.loggly.com/ultimate-guide/node-logging-basics/", type: "article" }] },
      ],
    },
  ]);

  // ── DevOps Roadmap Topics ──
  await seedTopics("devops", [
    {
      slug: "devops-linux", title: "Linux Fundamentals", description: "Command line, file system, permissions, shell scripting.", difficulty: "BEGINNER" as const, estimatedMinutes: 300, sortOrder: 1, tags: ["linux", "fundamentals"],
      children: [
        { slug: "do-terminal-basics", title: "Terminal & Shell Basics", estimatedMinutes: 60, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["linux", "bash"], resourceLinks: [{ title: "Linux Command Line Basics (freeCodeCamp)", url: "https://www.youtube.com/watch?v=ZtqBQ68cfJc", type: "video" }] },
        { slug: "do-bash-scripting", title: "Bash Scripting", estimatedMinutes: 90, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["bash", "scripting"], resourceLinks: [{ title: "Bash Scripting Tutorial", url: "https://linuxconfig.org/bash-scripting-tutorial-for-beginners", type: "tutorial" }] },
        { slug: "do-file-permissions", title: "File Permissions & Users", estimatedMinutes: 30, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["linux", "security"], resourceLinks: [{ title: "Linux File Permissions Explained", url: "https://www.guru99.com/file-permissions.html", type: "article" }] },
        { slug: "do-process-management", title: "Process Management", estimatedMinutes: 30, sortOrder: 4, difficulty: "BEGINNER" as const, tags: ["linux"], resourceLinks: [{ title: "Linux Process Management", url: "https://www.digitalocean.com/community/tutorials/process-management-in-linux", type: "tutorial" }] },
        { slug: "do-networking-basics", title: "Networking Commands", estimatedMinutes: 45, sortOrder: 5, difficulty: "BEGINNER" as const, tags: ["networking", "linux"], resourceLinks: [{ title: "Essential Networking Commands", url: "https://www.geeksforgeeks.org/linux-networking-tools/", type: "article" }] },
      ],
    },
    {
      slug: "devops-vcs", title: "Version Control (Git)", description: "Git workflows, branching strategies, and collaboration.", difficulty: "BEGINNER" as const, estimatedMinutes: 120, sortOrder: 2, tags: ["git", "vcs"],
      children: [
        { slug: "do-git-basics", title: "Git Fundamentals", estimatedMinutes: 60, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["git"], resourceLinks: [{ title: "Git Official Docs", url: "https://git-scm.com/doc", type: "docs" }, { title: "Git & GitHub Crash Course (Traversy Media)", url: "https://www.youtube.com/watch?v=SWYqp7iY_Tc", type: "video" }] },
        { slug: "do-git-branching", title: "Branching Strategies (GitFlow, Trunk)", estimatedMinutes: 30, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["git", "workflow"], resourceLinks: [{ title: "Atlassian: Git Branching Strategies", url: "https://www.atlassian.com/git/tutorials/comparing-workflows", type: "article" }] },
      ],
    },
    {
      slug: "devops-containers", title: "Containers & Docker", description: "Docker images, containers, Compose, networking, volumes.", difficulty: "BEGINNER" as const, estimatedMinutes: 300, sortOrder: 3, tags: ["docker", "containers"],
      children: [
        { slug: "do-docker-fundamentals", title: "Docker Fundamentals", estimatedMinutes: 90, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["docker"], resourceLinks: [{ title: "Docker Getting Started", url: "https://docs.docker.com/get-started/", type: "docs" }, { title: "Docker Tutorial (TechWorld with Nana)", url: "https://www.youtube.com/watch?v=3c-iBn73dDE", type: "video" }] },
        { slug: "do-docker-compose", title: "Docker Compose", estimatedMinutes: 60, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["docker", "docker-compose"], resourceLinks: [{ title: "Docker Compose Docs", url: "https://docs.docker.com/compose/", type: "docs" }] },
        { slug: "do-dockerfile-best", title: "Dockerfile Best Practices", estimatedMinutes: 45, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["docker"], resourceLinks: [{ title: "Dockerfile Best Practices", url: "https://docs.docker.com/develop/develop-images/dockerfile_best-practices/", type: "docs" }] },
        { slug: "do-docker-networking", title: "Docker Networking", estimatedMinutes: 30, sortOrder: 4, difficulty: "INTERMEDIATE" as const, tags: ["docker", "networking"], resourceLinks: [{ title: "Docker Networking (official)", url: "https://docs.docker.com/network/", type: "docs" }] },
      ],
    },
    {
      slug: "devops-cicd", title: "CI/CD", description: "Continuous integration and deployment pipelines.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 200, sortOrder: 4, tags: ["cicd"],
      children: [
        { slug: "do-cicd-concepts", title: "CI/CD Concepts", estimatedMinutes: 30, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["cicd"], resourceLinks: [{ title: "CI/CD Explained (RedHat)", url: "https://www.redhat.com/en/topics/devops/what-is-ci-cd", type: "article" }] },
        { slug: "do-github-actions", title: "GitHub Actions", estimatedMinutes: 60, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["github-actions", "cicd"], resourceLinks: [{ title: "GitHub Actions Docs", url: "https://docs.github.com/en/actions", type: "docs" }, { title: "GitHub Actions Tutorial (TechWorld with Nana)", url: "https://www.youtube.com/watch?v=R8_veQiYBjI", type: "video" }] },
        { slug: "do-jenkins", title: "Jenkins Basics", estimatedMinutes: 60, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["jenkins", "cicd"], resourceLinks: [{ title: "Jenkins Official Tutorial", url: "https://www.jenkins.io/doc/tutorials/", type: "docs" }] },
      ],
    },
    {
      slug: "devops-orchestration", title: "Container Orchestration", description: "Kubernetes fundamentals and container orchestration.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 300, sortOrder: 5, tags: ["kubernetes", "orchestration"],
      children: [
        { slug: "do-k8s-basics", title: "Kubernetes Fundamentals", estimatedMinutes: 120, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["kubernetes"], resourceLinks: [{ title: "Kubernetes Official Tutorial", url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/", type: "docs" }, { title: "Kubernetes Crash Course (TechWorld with Nana)", url: "https://www.youtube.com/watch?v=s_o8dwzRlu4", type: "video" }] },
        { slug: "do-k8s-deployments", title: "Deployments, Services, Ingress", estimatedMinutes: 90, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["kubernetes"], resourceLinks: [{ title: "Kubernetes Concepts", url: "https://kubernetes.io/docs/concepts/", type: "docs" }] },
        { slug: "do-helm", title: "Helm Charts", estimatedMinutes: 60, sortOrder: 3, difficulty: "ADVANCED" as const, tags: ["helm", "kubernetes"], resourceLinks: [{ title: "Helm Official Docs", url: "https://helm.sh/docs/", type: "docs" }] },
      ],
    },
    {
      slug: "devops-monitoring", title: "Monitoring & Observability", description: "Prometheus, Grafana, logging, and alerting.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 200, sortOrder: 6, tags: ["monitoring"],
      children: [
        { slug: "do-prometheus", title: "Prometheus", estimatedMinutes: 60, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["prometheus", "monitoring"], resourceLinks: [{ title: "Prometheus Official Docs", url: "https://prometheus.io/docs/introduction/overview/", type: "docs" }] },
        { slug: "do-grafana", title: "Grafana Dashboards", estimatedMinutes: 45, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["grafana", "monitoring"], resourceLinks: [{ title: "Grafana Getting Started", url: "https://grafana.com/docs/grafana/latest/getting-started/", type: "docs" }] },
        { slug: "do-elk-stack", title: "ELK Stack (Elasticsearch, Logstash, Kibana)", estimatedMinutes: 60, sortOrder: 3, difficulty: "ADVANCED" as const, tags: ["elk", "logging"], resourceLinks: [{ title: "ELK Stack Tutorial", url: "https://www.elastic.co/guide/en/elastic-stack-get-started/current/get-started-elastic-stack.html", type: "docs" }] },
      ],
    },
    {
      slug: "devops-cloud", title: "Cloud Providers", description: "AWS, GCP, or Azure fundamentals.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 250, sortOrder: 7, tags: ["cloud"],
      children: [
        { slug: "do-aws-basics", title: "AWS Core Services", estimatedMinutes: 120, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["aws", "cloud"], resourceLinks: [{ title: "AWS Free Tier & Getting Started", url: "https://aws.amazon.com/getting-started/", type: "docs" }, { title: "AWS Certified Cloud Practitioner (freeCodeCamp)", url: "https://www.youtube.com/watch?v=SOTamWNgDKc", type: "video" }] },
        { slug: "do-iac-terraform", title: "Infrastructure as Code (Terraform)", estimatedMinutes: 90, sortOrder: 2, difficulty: "ADVANCED" as const, tags: ["terraform", "iac"], resourceLinks: [{ title: "Terraform Official Tutorial", url: "https://developer.hashicorp.com/terraform/tutorials", type: "docs" }, { title: "Terraform in 100 Seconds (Fireship)", url: "https://www.youtube.com/watch?v=tomUWcQ0P3k", type: "video" }] },
      ],
    },
  ]);

  // ── React Roadmap Topics ──
  await seedTopics("react", [
    {
      slug: "react-fundamentals", title: "React Fundamentals", description: "JSX, components, props, and rendering.", difficulty: "BEGINNER" as const, estimatedMinutes: 300, sortOrder: 1, tags: ["react", "fundamentals"],
      children: [
        { slug: "re-jsx", title: "JSX & Rendering", estimatedMinutes: 60, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["react", "jsx"], resourceLinks: [{ title: "React Official Tutorial", url: "https://react.dev/learn", type: "docs" }, { title: "React in 100 Seconds (Fireship)", url: "https://www.youtube.com/watch?v=Tn6-PIqc4UM", type: "video" }] },
        { slug: "re-components-props", title: "Components & Props", estimatedMinutes: 60, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["react", "components"], resourceLinks: [{ title: "React: Describing the UI", url: "https://react.dev/learn/describing-the-ui", type: "docs" }] },
        { slug: "re-conditional-rendering", title: "Conditional Rendering", estimatedMinutes: 30, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["react"], resourceLinks: [{ title: "React: Conditional Rendering", url: "https://react.dev/learn/conditional-rendering", type: "docs" }] },
        { slug: "re-lists-keys", title: "Lists & Keys", estimatedMinutes: 30, sortOrder: 4, difficulty: "BEGINNER" as const, tags: ["react"], resourceLinks: [{ title: "React: Rendering Lists", url: "https://react.dev/learn/rendering-lists", type: "docs" }] },
      ],
    },
    {
      slug: "react-hooks", title: "React Hooks", description: "useState, useEffect, useRef, useMemo, custom hooks.", difficulty: "BEGINNER" as const, estimatedMinutes: 300, sortOrder: 2, tags: ["react", "hooks"],
      children: [
        { slug: "re-usestate", title: "useState", estimatedMinutes: 45, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["react", "hooks"], resourceLinks: [{ title: "React: useState", url: "https://react.dev/reference/react/useState", type: "docs" }] },
        { slug: "re-useeffect", title: "useEffect", estimatedMinutes: 60, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["react", "hooks"], resourceLinks: [{ title: "React: useEffect", url: "https://react.dev/reference/react/useEffect", type: "docs" }, { title: "useEffect Explained (Web Dev Simplified)", url: "https://www.youtube.com/watch?v=0ZJgIjIuY7U", type: "video" }] },
        { slug: "re-useref", title: "useRef", estimatedMinutes: 30, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["react", "hooks"], resourceLinks: [{ title: "React: useRef", url: "https://react.dev/reference/react/useRef", type: "docs" }] },
        { slug: "re-usememo-callback", title: "useMemo & useCallback", estimatedMinutes: 45, sortOrder: 4, difficulty: "INTERMEDIATE" as const, tags: ["react", "performance"], resourceLinks: [{ title: "React: useMemo", url: "https://react.dev/reference/react/useMemo", type: "docs" }] },
        { slug: "re-custom-hooks", title: "Custom Hooks", estimatedMinutes: 60, sortOrder: 5, difficulty: "INTERMEDIATE" as const, tags: ["react", "hooks"], resourceLinks: [{ title: "React: Reusing Logic with Custom Hooks", url: "https://react.dev/learn/reusing-logic-with-custom-hooks", type: "docs" }] },
      ],
    },
    {
      slug: "react-state-management", title: "State Management", description: "Context, Zustand, Redux, and server state.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 250, sortOrder: 3, tags: ["react", "state"],
      children: [
        { slug: "re-context-api", title: "Context API", estimatedMinutes: 45, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["react", "context"], resourceLinks: [{ title: "React: Passing Data with Context", url: "https://react.dev/learn/passing-data-deeply-with-context", type: "docs" }] },
        { slug: "re-zustand", title: "Zustand", estimatedMinutes: 45, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["zustand", "state"], resourceLinks: [{ title: "Zustand GitHub", url: "https://github.com/pmndrs/zustand", type: "github" }, { title: "Zustand in 100 Seconds (Fireship)", url: "https://www.youtube.com/watch?v=KEc0LLQjyfQ", type: "video" }] },
        { slug: "re-tanstack-query", title: "TanStack Query (React Query)", estimatedMinutes: 60, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["react-query", "data-fetching"], resourceLinks: [{ title: "TanStack Query Docs", url: "https://tanstack.com/query/latest/docs/framework/react/overview", type: "docs" }] },
      ],
    },
    {
      slug: "react-routing", title: "Routing", description: "Client-side routing with React Router and Next.js.", difficulty: "BEGINNER" as const, estimatedMinutes: 120, sortOrder: 4, tags: ["react", "routing"],
      children: [
        { slug: "re-react-router", title: "React Router", estimatedMinutes: 60, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["react-router", "routing"], resourceLinks: [{ title: "React Router Official Docs", url: "https://reactrouter.com/en/main", type: "docs" }] },
        { slug: "re-nextjs-routing", title: "Next.js App Router", estimatedMinutes: 60, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["nextjs", "routing"], resourceLinks: [{ title: "Next.js Routing Docs", url: "https://nextjs.org/docs/app/building-your-application/routing", type: "docs" }] },
      ],
    },
    {
      slug: "react-styling", title: "Styling", description: "CSS-in-JS, Tailwind CSS, and component libraries.", difficulty: "BEGINNER" as const, estimatedMinutes: 150, sortOrder: 5, tags: ["css", "styling"],
      children: [
        { slug: "re-tailwind", title: "Tailwind CSS", estimatedMinutes: 60, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["tailwind", "css"], resourceLinks: [{ title: "Tailwind CSS Docs", url: "https://tailwindcss.com/docs", type: "docs" }, { title: "Tailwind CSS Full Course (freeCodeCamp)", url: "https://www.youtube.com/watch?v=ft30zcMlFao", type: "video" }] },
        { slug: "re-css-modules", title: "CSS Modules", estimatedMinutes: 30, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["css"], resourceLinks: [{ title: "CSS Modules GitHub", url: "https://github.com/css-modules/css-modules", type: "github" }] },
        { slug: "re-shadcn", title: "shadcn/ui Components", estimatedMinutes: 45, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["shadcn", "ui"], resourceLinks: [{ title: "shadcn/ui Docs", url: "https://ui.shadcn.com/", type: "docs" }] },
      ],
    },
    {
      slug: "react-testing", title: "Testing React Apps", description: "Unit testing, integration testing, and E2E.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 200, sortOrder: 6, tags: ["testing", "react"],
      children: [
        { slug: "re-vitest", title: "Vitest & React Testing Library", estimatedMinutes: 90, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["vitest", "testing"], resourceLinks: [{ title: "React Testing Library Docs", url: "https://testing-library.com/docs/react-testing-library/intro/", type: "docs" }] },
        { slug: "re-playwright", title: "E2E with Playwright", estimatedMinutes: 60, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["playwright", "e2e"], resourceLinks: [{ title: "Playwright Official Docs", url: "https://playwright.dev/", type: "docs" }] },
      ],
    },
  ]);

  // ── Node.js Roadmap Topics ──
  await seedTopics("nodejs", [
    {
      slug: "node-fundamentals", title: "Node.js Core", description: "Event loop, modules, streams, buffers, and the runtime.", difficulty: "BEGINNER" as const, estimatedMinutes: 250, sortOrder: 1, tags: ["nodejs", "fundamentals"],
      children: [
        { slug: "no-event-loop", title: "Event Loop & Async Model", estimatedMinutes: 60, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["nodejs", "async"], resourceLinks: [{ title: "Node.js Event Loop (Official)", url: "https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick", type: "docs" }, { title: "What the heck is the event loop? (JSConf)", url: "https://www.youtube.com/watch?v=8aGhZQkoFbQ", type: "video" }] },
        { slug: "no-modules", title: "Modules (CommonJS & ESM)", estimatedMinutes: 30, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["nodejs", "modules"], resourceLinks: [{ title: "Node.js Modules Docs", url: "https://nodejs.org/api/modules.html", type: "docs" }] },
        { slug: "no-fs-path", title: "File System & Path", estimatedMinutes: 30, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["nodejs", "fs"], resourceLinks: [{ title: "Node.js File System Docs", url: "https://nodejs.org/api/fs.html", type: "docs" }] },
        { slug: "no-streams", title: "Streams & Buffers", estimatedMinutes: 45, sortOrder: 4, difficulty: "INTERMEDIATE" as const, tags: ["nodejs", "streams"], resourceLinks: [{ title: "Node.js Streams (Official)", url: "https://nodejs.org/api/stream.html", type: "docs" }] },
        { slug: "no-error-handling", title: "Error Handling Patterns", estimatedMinutes: 30, sortOrder: 5, difficulty: "BEGINNER" as const, tags: ["nodejs", "errors"], resourceLinks: [{ title: "Node.js Error Handling Best Practices", url: "https://www.joyent.com/node-js/production/design/errors", type: "article" }] },
      ],
    },
    {
      slug: "node-frameworks", title: "Web Frameworks", description: "Express, Fastify, Koa — building web servers.", difficulty: "BEGINNER" as const, estimatedMinutes: 250, sortOrder: 2, tags: ["nodejs", "frameworks"],
      children: [
        { slug: "no-express", title: "Express.js", estimatedMinutes: 90, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["express", "nodejs"], resourceLinks: [{ title: "Express Official Guide", url: "https://expressjs.com/en/guide/routing.html", type: "docs" }, { title: "Express.js Crash Course (Traversy Media)", url: "https://www.youtube.com/watch?v=SccSCuHhOw0", type: "video" }] },
        { slug: "no-fastify", title: "Fastify", estimatedMinutes: 60, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["fastify", "nodejs"], resourceLinks: [{ title: "Fastify Official Docs", url: "https://fastify.dev/docs/latest/", type: "docs" }] },
        { slug: "no-middleware", title: "Middleware Patterns", estimatedMinutes: 30, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["middleware", "nodejs"], resourceLinks: [{ title: "Express Middleware (MDN)", url: "https://developer.mozilla.org/en-US/docs/Learn/Server-side/Express_Nodejs/middleware", type: "docs" }] },
      ],
    },
    {
      slug: "node-databases", title: "Databases with Node.js", description: "Connecting to SQL and NoSQL databases.", difficulty: "BEGINNER" as const, estimatedMinutes: 200, sortOrder: 3, tags: ["databases", "nodejs"],
      children: [
        { slug: "no-prisma", title: "Prisma ORM", estimatedMinutes: 90, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["prisma", "orm"], resourceLinks: [{ title: "Prisma Quickstart", url: "https://www.prisma.io/docs/getting-started/quickstart", type: "docs" }] },
        { slug: "no-mongoose", title: "Mongoose (MongoDB)", estimatedMinutes: 60, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["mongoose", "mongodb"], resourceLinks: [{ title: "Mongoose Official Docs", url: "https://mongoosejs.com/docs/", type: "docs" }] },
        { slug: "no-migrations", title: "Database Migrations", estimatedMinutes: 30, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["migrations", "databases"], resourceLinks: [{ title: "Prisma Migrate", url: "https://www.prisma.io/docs/concepts/components/prisma-migrate", type: "docs" }] },
      ],
    },
    {
      slug: "node-auth", title: "Authentication & Security", description: "JWT, OAuth, bcrypt, CORS, helmet.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 200, sortOrder: 4, tags: ["auth", "security"],
      children: [
        { slug: "no-jwt-auth", title: "JWT Authentication", estimatedMinutes: 60, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["jwt", "auth"], resourceLinks: [{ title: "JWT.io Introduction", url: "https://jwt.io/introduction", type: "docs" }] },
        { slug: "no-oauth", title: "OAuth 2.0 / Passport.js", estimatedMinutes: 60, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["oauth", "passport"], resourceLinks: [{ title: "Passport.js Official Docs", url: "https://www.passportjs.org/", type: "docs" }] },
        { slug: "no-security-headers", title: "Security Best Practices (Helmet, CORS)", estimatedMinutes: 30, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["security", "cors"], resourceLinks: [{ title: "Helmet.js", url: "https://helmetjs.github.io/", type: "docs" }] },
      ],
    },
    {
      slug: "node-realtime", title: "Real-Time Communication", description: "WebSockets, Server-Sent Events, Socket.io.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 120, sortOrder: 5, tags: ["websockets", "realtime"],
      children: [
        { slug: "no-websockets", title: "WebSockets", estimatedMinutes: 60, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["websockets"], resourceLinks: [{ title: "MDN: WebSocket API", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API", type: "docs" }] },
        { slug: "no-socketio", title: "Socket.io", estimatedMinutes: 45, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["socket.io", "realtime"], resourceLinks: [{ title: "Socket.io Official Docs", url: "https://socket.io/docs/v4/", type: "docs" }] },
      ],
    },
  ]);

  // ── Python Roadmap Topics ──
  await seedTopics("python", [
    {
      slug: "py-fundamentals", title: "Python Fundamentals", description: "Syntax, data types, control flow, functions, OOP.", difficulty: "BEGINNER" as const, estimatedMinutes: 400, sortOrder: 1, tags: ["python", "fundamentals"],
      children: [
        { slug: "py-syntax", title: "Syntax & Data Types", estimatedMinutes: 60, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["python"], resourceLinks: [{ title: "Python Official Tutorial", url: "https://docs.python.org/3/tutorial/", type: "docs" }, { title: "Python for Beginners (freeCodeCamp)", url: "https://www.youtube.com/watch?v=rfscVS0vtbw", type: "video" }] },
        { slug: "py-control-flow", title: "Control Flow & Loops", estimatedMinutes: 45, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["python"], resourceLinks: [{ title: "Python Control Flow (Real Python)", url: "https://realpython.com/python-conditional-statements/", type: "article" }] },
        { slug: "py-functions", title: "Functions & Decorators", estimatedMinutes: 60, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["python", "functions"], resourceLinks: [{ title: "Python Functions (Real Python)", url: "https://realpython.com/defining-your-own-python-function/", type: "article" }] },
        { slug: "py-oop", title: "Object-Oriented Programming", estimatedMinutes: 90, sortOrder: 4, difficulty: "BEGINNER" as const, tags: ["python", "oop"], resourceLinks: [{ title: "Python OOP (Real Python)", url: "https://realpython.com/python3-object-oriented-programming/", type: "article" }] },
        { slug: "py-modules-packages", title: "Modules & Packages", estimatedMinutes: 30, sortOrder: 5, difficulty: "BEGINNER" as const, tags: ["python", "modules"], resourceLinks: [{ title: "Python Modules (Official)", url: "https://docs.python.org/3/tutorial/modules.html", type: "docs" }] },
        { slug: "py-error-handling", title: "Error Handling", estimatedMinutes: 30, sortOrder: 6, difficulty: "BEGINNER" as const, tags: ["python", "errors"], resourceLinks: [{ title: "Python Exceptions (Real Python)", url: "https://realpython.com/python-exceptions/", type: "article" }] },
      ],
    },
    {
      slug: "py-web", title: "Web Development", description: "Django, Flask, FastAPI for building web apps and APIs.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 300, sortOrder: 2, tags: ["python", "web"],
      children: [
        { slug: "py-flask", title: "Flask", estimatedMinutes: 90, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["flask", "web"], resourceLinks: [{ title: "Flask Official Tutorial", url: "https://flask.palletsprojects.com/en/stable/tutorial/", type: "docs" }] },
        { slug: "py-django", title: "Django", estimatedMinutes: 120, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["django", "web"], resourceLinks: [{ title: "Django Official Tutorial", url: "https://docs.djangoproject.com/en/5.0/intro/tutorial01/", type: "docs" }, { title: "Django for Beginners (freeCodeCamp)", url: "https://www.youtube.com/watch?v=F5mRW0jo-U4", type: "video" }] },
        { slug: "py-fastapi", title: "FastAPI", estimatedMinutes: 90, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["fastapi", "api"], resourceLinks: [{ title: "FastAPI Official Docs", url: "https://fastapi.tiangolo.com/tutorial/", type: "docs" }] },
      ],
    },
    {
      slug: "py-data", title: "Data & Automation", description: "NumPy, Pandas, scripting, and automation.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 250, sortOrder: 3, tags: ["python", "data"],
      children: [
        { slug: "py-numpy", title: "NumPy", estimatedMinutes: 60, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["numpy", "data"], resourceLinks: [{ title: "NumPy Quickstart", url: "https://numpy.org/doc/stable/user/quickstart.html", type: "docs" }] },
        { slug: "py-pandas", title: "Pandas", estimatedMinutes: 90, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["pandas", "data"], resourceLinks: [{ title: "Pandas Getting Started", url: "https://pandas.pydata.org/docs/getting_started/index.html", type: "docs" }, { title: "Pandas Tutorial (freeCodeCamp)", url: "https://www.youtube.com/watch?v=vmEHCJofslg", type: "video" }] },
        { slug: "py-automation", title: "Scripting & Automation", estimatedMinutes: 60, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["python", "automation"], resourceLinks: [{ title: "Automate the Boring Stuff with Python", url: "https://automatetheboringstuff.com/", type: "course" }] },
      ],
    },
    {
      slug: "py-testing", title: "Testing", description: "pytest, unittest, and test-driven development.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 120, sortOrder: 4, tags: ["testing", "python"],
      children: [
        { slug: "py-pytest", title: "pytest", estimatedMinutes: 60, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["pytest", "testing"], resourceLinks: [{ title: "pytest Official Docs", url: "https://docs.pytest.org/en/stable/", type: "docs" }] },
        { slug: "py-tdd", title: "Test-Driven Development", estimatedMinutes: 45, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["tdd", "testing"], resourceLinks: [{ title: "TDD in Python (Real Python)", url: "https://realpython.com/python-testing/", type: "article" }] },
      ],
    },
  ]);

  // ── AI & Data Science Roadmap Topics ──
  await seedTopics("ai-data-scientist", [
    {
      slug: "ai-math", title: "Mathematics for ML", description: "Linear algebra, calculus, statistics, and probability.", difficulty: "BEGINNER" as const, estimatedMinutes: 400, sortOrder: 1, tags: ["math", "fundamentals"],
      children: [
        { slug: "ai-linear-algebra", title: "Linear Algebra", estimatedMinutes: 120, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["math", "linear-algebra"], resourceLinks: [{ title: "3Blue1Brown: Essence of Linear Algebra", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab", type: "video" }, { title: "Khan Academy: Linear Algebra", url: "https://www.khanacademy.org/math/linear-algebra", type: "course" }] },
        { slug: "ai-calculus", title: "Calculus (Derivatives & Gradients)", estimatedMinutes: 90, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["math", "calculus"], resourceLinks: [{ title: "3Blue1Brown: Essence of Calculus", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr", type: "video" }] },
        { slug: "ai-statistics", title: "Statistics & Probability", estimatedMinutes: 120, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["statistics", "probability"], resourceLinks: [{ title: "StatQuest (YouTube Channel)", url: "https://www.youtube.com/c/joshstarmer", type: "video" }, { title: "Khan Academy: Statistics", url: "https://www.khanacademy.org/math/statistics-probability", type: "course" }] },
      ],
    },
    {
      slug: "ai-python-ds", title: "Python for Data Science", description: "NumPy, Pandas, Matplotlib, Jupyter.", difficulty: "BEGINNER" as const, estimatedMinutes: 300, sortOrder: 2, tags: ["python", "data-science"],
      children: [
        { slug: "ai-numpy-pandas", title: "NumPy & Pandas", estimatedMinutes: 120, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["numpy", "pandas"], resourceLinks: [{ title: "Python Data Science Handbook", url: "https://jakevdp.github.io/PythonDataScienceHandbook/", type: "article" }] },
        { slug: "ai-matplotlib", title: "Data Visualization (Matplotlib/Seaborn)", estimatedMinutes: 60, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["matplotlib", "visualization"], resourceLinks: [{ title: "Matplotlib Official Tutorials", url: "https://matplotlib.org/stable/tutorials/index.html", type: "docs" }] },
        { slug: "ai-jupyter", title: "Jupyter Notebooks", estimatedMinutes: 30, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["jupyter"], resourceLinks: [{ title: "Jupyter Official Docs", url: "https://jupyter.org/documentation", type: "docs" }] },
      ],
    },
    {
      slug: "ai-ml", title: "Machine Learning", description: "Supervised, unsupervised learning, scikit-learn.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 400, sortOrder: 3, tags: ["machine-learning"],
      children: [
        { slug: "ai-supervised", title: "Supervised Learning (Regression, Classification)", estimatedMinutes: 120, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["ml", "supervised"], resourceLinks: [{ title: "Google ML Crash Course", url: "https://developers.google.com/machine-learning/crash-course", type: "course" }, { title: "Scikit-learn Tutorials", url: "https://scikit-learn.org/stable/tutorial/index.html", type: "docs" }] },
        { slug: "ai-unsupervised", title: "Unsupervised Learning (Clustering, PCA)", estimatedMinutes: 90, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["ml", "unsupervised"], resourceLinks: [{ title: "StatQuest: Clustering", url: "https://www.youtube.com/watch?v=4b5d3muPQmA", type: "video" }] },
        { slug: "ai-model-eval", title: "Model Evaluation & Tuning", estimatedMinutes: 60, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["ml", "evaluation"], resourceLinks: [{ title: "Scikit-learn: Model Evaluation", url: "https://scikit-learn.org/stable/modules/model_evaluation.html", type: "docs" }] },
        { slug: "ai-feature-eng", title: "Feature Engineering", estimatedMinutes: 60, sortOrder: 4, difficulty: "INTERMEDIATE" as const, tags: ["ml", "features"], resourceLinks: [{ title: "Feature Engineering (Kaggle)", url: "https://www.kaggle.com/learn/feature-engineering", type: "course" }] },
      ],
    },
    {
      slug: "ai-deep-learning", title: "Deep Learning", description: "Neural networks, CNNs, RNNs, Transformers.", difficulty: "ADVANCED" as const, estimatedMinutes: 400, sortOrder: 4, tags: ["deep-learning"],
      children: [
        { slug: "ai-neural-nets", title: "Neural Networks Fundamentals", estimatedMinutes: 120, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["neural-networks", "deep-learning"], resourceLinks: [{ title: "3Blue1Brown: Neural Networks", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi", type: "video" }, { title: "Fast.ai Course", url: "https://course.fast.ai/", type: "course" }] },
        { slug: "ai-pytorch", title: "PyTorch / TensorFlow", estimatedMinutes: 120, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["pytorch", "tensorflow"], resourceLinks: [{ title: "PyTorch Official Tutorial", url: "https://pytorch.org/tutorials/beginner/basics/intro.html", type: "docs" }] },
        { slug: "ai-transformers", title: "Transformers & LLMs", estimatedMinutes: 90, sortOrder: 3, difficulty: "ADVANCED" as const, tags: ["transformers", "llm", "nlp"], resourceLinks: [{ title: "Hugging Face NLP Course", url: "https://huggingface.co/learn/nlp-course/chapter1/1", type: "course" }, { title: "Attention Is All You Need (Paper)", url: "https://arxiv.org/abs/1706.03762", type: "article" }] },
      ],
    },
  ]);

  // ── Cyber Security Roadmap Topics ──
  await seedTopics("cyber-security", [
    {
      slug: "cs-fundamentals", title: "Security Fundamentals", description: "CIA triad, threat models, security principles.", difficulty: "BEGINNER" as const, estimatedMinutes: 200, sortOrder: 1, tags: ["security", "fundamentals"],
      children: [
        { slug: "cs-cia-triad", title: "CIA Triad & Security Principles", estimatedMinutes: 30, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["security"], resourceLinks: [{ title: "OWASP Security Principles", url: "https://owasp.org/www-project-developer-guide/draft/foundations/security_principles/", type: "docs" }] },
        { slug: "cs-threat-models", title: "Threat Modeling", estimatedMinutes: 45, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["security", "threat-modeling"], resourceLinks: [{ title: "OWASP Threat Modeling", url: "https://owasp.org/www-community/Threat_Modeling", type: "article" }] },
        { slug: "cs-owasp-top10", title: "OWASP Top 10", estimatedMinutes: 60, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["owasp", "web-security"], resourceLinks: [{ title: "OWASP Top 10 (2021)", url: "https://owasp.org/Top10/", type: "docs" }, { title: "OWASP Top 10 Explained", url: "https://www.youtube.com/watch?v=rWHvp7rUka8", type: "video" }] },
      ],
    },
    {
      slug: "cs-networking", title: "Network Security", description: "Firewalls, VPNs, IDS/IPS, network protocols.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 250, sortOrder: 2, tags: ["networking", "security"],
      children: [
        { slug: "cs-protocols", title: "Network Protocols & Security", estimatedMinutes: 60, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["networking", "protocols"], resourceLinks: [{ title: "Networking Fundamentals (CompTIA)", url: "https://www.youtube.com/watch?v=IPvYjXCsTg8", type: "video" }] },
        { slug: "cs-firewalls", title: "Firewalls & IDS/IPS", estimatedMinutes: 45, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["firewall", "ids"], resourceLinks: [{ title: "Firewall Explained (Cloudflare)", url: "https://www.cloudflare.com/learning/security/what-is-a-firewall/", type: "article" }] },
        { slug: "cs-vpn-tls", title: "VPN & TLS/SSL", estimatedMinutes: 30, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["vpn", "tls"], resourceLinks: [{ title: "Cloudflare: What is SSL/TLS?", url: "https://www.cloudflare.com/learning/ssl/what-is-ssl/", type: "article" }] },
        { slug: "cs-wireshark", title: "Packet Analysis (Wireshark)", estimatedMinutes: 45, sortOrder: 4, difficulty: "INTERMEDIATE" as const, tags: ["wireshark", "networking"], resourceLinks: [{ title: "Wireshark Tutorial for Beginners", url: "https://www.youtube.com/watch?v=TkCSr30UojM", type: "video" }] },
      ],
    },
    {
      slug: "cs-web-security", title: "Web Application Security", description: "XSS, CSRF, SQLi, and secure coding.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 300, sortOrder: 3, tags: ["web-security"],
      children: [
        { slug: "cs-xss", title: "Cross-Site Scripting (XSS)", estimatedMinutes: 60, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["xss", "web-security"], resourceLinks: [{ title: "PortSwigger: XSS", url: "https://portswigger.net/web-security/cross-site-scripting", type: "tutorial" }] },
        { slug: "cs-sqli", title: "SQL Injection", estimatedMinutes: 60, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["sqli", "web-security"], resourceLinks: [{ title: "PortSwigger: SQL Injection", url: "https://portswigger.net/web-security/sql-injection", type: "tutorial" }] },
        { slug: "cs-csrf", title: "Cross-Site Request Forgery (CSRF)", estimatedMinutes: 30, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["csrf", "web-security"], resourceLinks: [{ title: "OWASP: CSRF", url: "https://owasp.org/www-community/attacks/csrf", type: "docs" }] },
        { slug: "cs-secure-coding", title: "Secure Coding Practices", estimatedMinutes: 60, sortOrder: 4, difficulty: "INTERMEDIATE" as const, tags: ["secure-coding"], resourceLinks: [{ title: "OWASP Secure Coding Practices", url: "https://owasp.org/www-project-secure-coding-practices-quick-reference-guide/", type: "docs" }] },
      ],
    },
    {
      slug: "cs-crypto", title: "Cryptography", description: "Encryption, hashing, digital signatures, PKI.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 200, sortOrder: 4, tags: ["cryptography"],
      children: [
        { slug: "cs-encryption", title: "Symmetric & Asymmetric Encryption", estimatedMinutes: 60, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["encryption", "cryptography"], resourceLinks: [{ title: "Encryption Explained (Fireship)", url: "https://www.youtube.com/watch?v=NuyzuNBFWxQ", type: "video" }] },
        { slug: "cs-hashing", title: "Hashing (SHA, bcrypt)", estimatedMinutes: 30, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["hashing", "cryptography"], resourceLinks: [{ title: "Hashing vs Encryption (Computerphile)", url: "https://www.youtube.com/watch?v=b4b8ktEV4Bg", type: "video" }] },
        { slug: "cs-pki", title: "PKI & Digital Certificates", estimatedMinutes: 45, sortOrder: 3, difficulty: "ADVANCED" as const, tags: ["pki", "certificates"], resourceLinks: [{ title: "PKI Explained (SSL.com)", url: "https://www.ssl.com/faqs/what-is-public-key-infrastructure-pki/", type: "article" }] },
      ],
    },
    {
      slug: "cs-ethical-hacking", title: "Ethical Hacking & Pentesting", description: "Reconnaissance, scanning, exploitation, reporting.", difficulty: "ADVANCED" as const, estimatedMinutes: 300, sortOrder: 5, tags: ["pentesting", "ethical-hacking"],
      children: [
        { slug: "cs-recon", title: "Reconnaissance & OSINT", estimatedMinutes: 60, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["recon", "osint"], resourceLinks: [{ title: "OSINT Framework", url: "https://osintframework.com/", type: "tool" }] },
        { slug: "cs-nmap", title: "Scanning (Nmap)", estimatedMinutes: 45, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["nmap", "scanning"], resourceLinks: [{ title: "Nmap Official Docs", url: "https://nmap.org/book/man.html", type: "docs" }] },
        { slug: "cs-metasploit", title: "Exploitation (Metasploit)", estimatedMinutes: 60, sortOrder: 3, difficulty: "ADVANCED" as const, tags: ["metasploit", "exploitation"], resourceLinks: [{ title: "Metasploit Unleashed (Free Course)", url: "https://www.offsec.com/metasploit-unleashed/", type: "course" }] },
        { slug: "cs-ctf", title: "CTF Challenges", estimatedMinutes: 60, sortOrder: 4, difficulty: "INTERMEDIATE" as const, tags: ["ctf", "practice"], resourceLinks: [{ title: "TryHackMe", url: "https://tryhackme.com/", type: "interactive" }, { title: "HackTheBox", url: "https://www.hackthebox.com/", type: "interactive" }] },
      ],
    },
  ]);

  // ── Docker & Containers Roadmap Topics ──
  await seedTopics("docker", [
    {
      slug: "dk-basics", title: "Container Basics", description: "What are containers, images, and how they differ from VMs.", difficulty: "BEGINNER" as const, estimatedMinutes: 120, sortOrder: 1, tags: ["docker", "fundamentals"],
      children: [
        { slug: "dk-what-are-containers", title: "What Are Containers?", estimatedMinutes: 30, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["docker", "containers"], resourceLinks: [{ title: "Docker in 100 Seconds (Fireship)", url: "https://www.youtube.com/watch?v=Gjnup-PuquQ", type: "video" }, { title: "Docker Overview (Official)", url: "https://docs.docker.com/get-started/overview/", type: "docs" }] },
        { slug: "dk-containers-vs-vms", title: "Containers vs Virtual Machines", estimatedMinutes: 20, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["docker", "virtualization"], resourceLinks: [{ title: "Containers vs VMs (IBM)", url: "https://www.ibm.com/think/topics/containers-vs-vms", type: "article" }] },
        { slug: "dk-install", title: "Installing Docker", estimatedMinutes: 20, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["docker"], resourceLinks: [{ title: "Docker Install Docs", url: "https://docs.docker.com/get-docker/", type: "docs" }] },
      ],
    },
    {
      slug: "dk-images", title: "Docker Images", description: "Building, tagging, and managing images.", difficulty: "BEGINNER" as const, estimatedMinutes: 200, sortOrder: 2, tags: ["docker", "images"],
      children: [
        { slug: "dk-dockerfile", title: "Writing Dockerfiles", estimatedMinutes: 60, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["dockerfile", "docker"], resourceLinks: [{ title: "Dockerfile Reference", url: "https://docs.docker.com/engine/reference/builder/", type: "docs" }, { title: "Dockerfile Best Practices", url: "https://docs.docker.com/develop/develop-images/dockerfile_best-practices/", type: "docs" }] },
        { slug: "dk-image-layers", title: "Image Layers & Caching", estimatedMinutes: 30, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["docker", "optimization"], resourceLinks: [{ title: "Understanding Image Layers", url: "https://docs.docker.com/storage/storagedriver/", type: "docs" }] },
        { slug: "dk-multi-stage", title: "Multi-Stage Builds", estimatedMinutes: 45, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["docker", "optimization"], resourceLinks: [{ title: "Multi-stage Builds (Official)", url: "https://docs.docker.com/build/building/multi-stage/", type: "docs" }] },
        { slug: "dk-registries", title: "Container Registries (Docker Hub, GHCR)", estimatedMinutes: 30, sortOrder: 4, difficulty: "BEGINNER" as const, tags: ["docker", "registry"], resourceLinks: [{ title: "Docker Hub Docs", url: "https://docs.docker.com/docker-hub/", type: "docs" }] },
      ],
    },
    {
      slug: "dk-compose", title: "Docker Compose", description: "Multi-container applications with Compose.", difficulty: "BEGINNER" as const, estimatedMinutes: 150, sortOrder: 3, tags: ["docker-compose"],
      children: [
        { slug: "dk-compose-basics", title: "Compose File Basics", estimatedMinutes: 45, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["docker-compose"], resourceLinks: [{ title: "Docker Compose Getting Started", url: "https://docs.docker.com/compose/gettingstarted/", type: "docs" }] },
        { slug: "dk-compose-services", title: "Services, Networks, Volumes", estimatedMinutes: 60, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["docker-compose"], resourceLinks: [{ title: "Compose File Reference", url: "https://docs.docker.com/compose/compose-file/", type: "docs" }] },
        { slug: "dk-compose-dev", title: "Dev Environments with Compose", estimatedMinutes: 30, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["docker-compose", "dev"], resourceLinks: [{ title: "Docker Compose for Development", url: "https://docs.docker.com/compose/environment-variables/", type: "docs" }] },
      ],
    },
    {
      slug: "dk-networking", title: "Docker Networking", description: "Bridge, host, overlay networks and service discovery.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 100, sortOrder: 4, tags: ["docker", "networking"],
      children: [
        { slug: "dk-network-types", title: "Network Types (Bridge, Host, Overlay)", estimatedMinutes: 45, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["docker", "networking"], resourceLinks: [{ title: "Docker Networking Overview", url: "https://docs.docker.com/network/", type: "docs" }] },
        { slug: "dk-dns-discovery", title: "DNS & Service Discovery", estimatedMinutes: 30, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["docker", "dns"], resourceLinks: [{ title: "Docker Embedded DNS", url: "https://docs.docker.com/config/containers/container-networking/#dns-services", type: "docs" }] },
      ],
    },
    {
      slug: "dk-volumes", title: "Docker Volumes & Storage", description: "Persist data with volumes and bind mounts.", difficulty: "BEGINNER" as const, estimatedMinutes: 80, sortOrder: 5, tags: ["docker", "storage"],
      children: [
        { slug: "dk-volume-types", title: "Volumes vs Bind Mounts", estimatedMinutes: 30, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["docker", "volumes"], resourceLinks: [{ title: "Docker Volumes (Official)", url: "https://docs.docker.com/storage/volumes/", type: "docs" }] },
        { slug: "dk-data-persistence", title: "Data Persistence Strategies", estimatedMinutes: 30, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["docker", "databases"], resourceLinks: [{ title: "Manage Data in Docker", url: "https://docs.docker.com/storage/", type: "docs" }] },
      ],
    },
    {
      slug: "dk-security", title: "Docker Security", description: "Image security, least privilege, secrets management.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 100, sortOrder: 6, tags: ["docker", "security"],
      children: [
        { slug: "dk-security-best", title: "Security Best Practices", estimatedMinutes: 45, sortOrder: 1, difficulty: "INTERMEDIATE" as const, tags: ["docker", "security"], resourceLinks: [{ title: "Docker Security (Official)", url: "https://docs.docker.com/engine/security/", type: "docs" }] },
        { slug: "dk-secrets", title: "Secrets Management", estimatedMinutes: 30, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["docker", "secrets"], resourceLinks: [{ title: "Docker Secrets", url: "https://docs.docker.com/engine/swarm/secrets/", type: "docs" }] },
      ],
    },
  ]);

  // ── Full Stack Roadmap Topics ──
  await seedTopics("fullstack", [
    {
      slug: "fs-frontend-basics", title: "Frontend Fundamentals", description: "HTML, CSS, JavaScript essentials.", difficulty: "BEGINNER" as const, estimatedMinutes: 400, sortOrder: 1, tags: ["frontend", "fundamentals"],
      children: [
        { slug: "fs-html-css", title: "HTML & CSS", estimatedMinutes: 120, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["html", "css"], resourceLinks: [{ title: "MDN: Getting started with the web", url: "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web", type: "docs" }] },
        { slug: "fs-javascript", title: "JavaScript Essentials", estimatedMinutes: 180, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["javascript"], resourceLinks: [{ title: "JavaScript.info", url: "https://javascript.info/", type: "tutorial" }, { title: "freeCodeCamp JavaScript Course", url: "https://www.youtube.com/watch?v=PkZNo7MFNFg", type: "video" }] },
        { slug: "fs-responsive", title: "Responsive Design", estimatedMinutes: 60, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["css", "responsive"], resourceLinks: [{ title: "web.dev: Responsive Design", url: "https://web.dev/responsive-web-design-basics/", type: "article" }] },
      ],
    },
    {
      slug: "fs-frontend-framework", title: "Frontend Framework", description: "React, Vue, or Svelte.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 300, sortOrder: 2, tags: ["frontend", "framework"],
      children: [
        { slug: "fs-react", title: "React Fundamentals", estimatedMinutes: 120, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["react"], resourceLinks: [{ title: "React Official Tutorial", url: "https://react.dev/learn", type: "docs" }] },
        { slug: "fs-nextjs", title: "Next.js", estimatedMinutes: 120, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["nextjs", "react"], resourceLinks: [{ title: "Next.js Official Tutorial", url: "https://nextjs.org/learn", type: "docs" }] },
        { slug: "fs-state-mgmt", title: "State Management", estimatedMinutes: 60, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["state", "react"], resourceLinks: [{ title: "React: Managing State", url: "https://react.dev/learn/managing-state", type: "docs" }] },
      ],
    },
    {
      slug: "fs-backend", title: "Backend Development", description: "APIs, databases, authentication.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 400, sortOrder: 3, tags: ["backend"],
      children: [
        { slug: "fs-api-design", title: "REST API Design", estimatedMinutes: 90, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["rest", "api"], resourceLinks: [{ title: "REST API Best Practices", url: "https://stackoverflow.blog/2020/03/02/best-practices-for-rest-api-design/", type: "article" }] },
        { slug: "fs-node-express", title: "Node.js & Express/Fastify", estimatedMinutes: 120, sortOrder: 2, difficulty: "BEGINNER" as const, tags: ["nodejs", "express"], resourceLinks: [{ title: "Express.js Guide", url: "https://expressjs.com/en/guide/routing.html", type: "docs" }] },
        { slug: "fs-databases", title: "SQL & PostgreSQL", estimatedMinutes: 90, sortOrder: 3, difficulty: "BEGINNER" as const, tags: ["sql", "postgresql"], resourceLinks: [{ title: "SQLBolt", url: "https://sqlbolt.com/", type: "interactive" }] },
        { slug: "fs-auth", title: "Authentication (JWT, OAuth)", estimatedMinutes: 90, sortOrder: 4, difficulty: "INTERMEDIATE" as const, tags: ["auth", "jwt"], resourceLinks: [{ title: "JWT.io Introduction", url: "https://jwt.io/introduction", type: "docs" }] },
      ],
    },
    {
      slug: "fs-devops", title: "Deployment & DevOps", description: "Docker, CI/CD, hosting.", difficulty: "INTERMEDIATE" as const, estimatedMinutes: 200, sortOrder: 4, tags: ["deployment", "devops"],
      children: [
        { slug: "fs-git", title: "Git & GitHub", estimatedMinutes: 60, sortOrder: 1, difficulty: "BEGINNER" as const, tags: ["git"], resourceLinks: [{ title: "Git Handbook (GitHub)", url: "https://guides.github.com/introduction/git-handbook/", type: "article" }] },
        { slug: "fs-docker", title: "Docker Basics", estimatedMinutes: 60, sortOrder: 2, difficulty: "INTERMEDIATE" as const, tags: ["docker"], resourceLinks: [{ title: "Docker Getting Started", url: "https://docs.docker.com/get-started/", type: "docs" }] },
        { slug: "fs-cicd", title: "CI/CD Pipelines", estimatedMinutes: 45, sortOrder: 3, difficulty: "INTERMEDIATE" as const, tags: ["cicd"], resourceLinks: [{ title: "GitHub Actions Docs", url: "https://docs.github.com/en/actions", type: "docs" }] },
        { slug: "fs-hosting", title: "Deploying (Vercel, Railway, AWS)", estimatedMinutes: 45, sortOrder: 4, difficulty: "INTERMEDIATE" as const, tags: ["deployment"], resourceLinks: [{ title: "Vercel Docs", url: "https://vercel.com/docs", type: "docs" }] },
      ],
    },
  ]);

  console.log("✅ Seed complete.");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
