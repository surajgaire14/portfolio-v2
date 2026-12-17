export const navItems = [
  ["About", "about"],
  ["Toolkit", "toolkit"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Contact", "contact"],
] as const;
export const mobileNavItems = [
  ["Overview", "about", "dashboard"],
  ["Toolkit", "toolkit", "code"],
  ["Projects", "projects", "folder_open"],
  ["History", "experience", "history"],
  ["Cloud", "cloud", "cloud"],
  ["Contact", "contact", "alternate_email"],
] as const;

export const skills = [
  [
    "Frontend",
    "web",
    [
      "React / Next.js|Advanced",
      "Svelte & SvelteKit|Skilled",
      "TypeScript / JS|Advanced",
      "Tailwind CSS|Advanced",
      "Semantic HTML & CSS|Standard",
    ],
  ],
  [
    "Backend",
    "sync_alt",
    [
      "Laravel (PHP)|Advanced",
      "REST API Architecture|Advanced",
      "Node.js / Express|Skilled",
      "Auth & Session / JWT|Advanced",
      "Stripe & Webhooks|Skilled",
    ],
  ],
  [
    "Data & DevOps",
    "database",
    [
      "PostgreSQL / MySQL|Advanced",
      "AWS EC2, S3, RDS|Certified",
      "Docker Containers|Skilled",
      "Nginx Reverse Proxy|Skilled",
      "Prisma & Eloquent ORM|Advanced",
    ],
  ],
  [
    "Foundations",
    "architecture",
    [
      "Data Structures & Alg|Strong",
      "Web Vitals & Perf|95+ Scores",
      "Git CI/CD Actions|Standard",
      "SEO & OpenGraph|Audited",
      "Technical Documentation|Clean",
    ],
  ],
] as const;


export const projects = [
  {
    name: "Afsana Stores",
    label: "E-commerce Platform",
    stack: "Next.js · Docker · Nginx",
    description:
      "E-commerce platform deployment and production management using Docker, PM2, and Nginx reverse proxy, with containerized application delivery and health monitoring.",
    color: "emerald",
    tags: ["Next.js", "Docker", "Nginx", "Devops"],
  },
  // {
  //   name: "EasyFiling",
  //   label: "Business Formation & Document Management",
  //   stack: "Svelte · Laravel · AWS · Stripe",
  //   description:
  //     "Digital business formation platform featuring multi-step registration, subscription packages, Stripe payments, company onboarding, and document management. Deployed applications using AWS EC2, ECR, and S3.",
  //   color: "indigo",
  //   tags: ["Svelte", "Laravel", "MySQL", "Stripe", "AWS"],
  // },
] as const;

