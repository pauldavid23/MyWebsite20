export const profile = {
  name: "Paul Gelario",
  title: "Senior DevOps Engineer",
  company: "Macquarie Group",
  location: "Metro Manila, Philippines",
  email: "paul.david.gelario@gmail.com",
  linkedin: "https://www.linkedin.com/in/pauldavidgelario",
  github: "https://github.com/pauldavid23",
  resume: "/Paul-Gelario-DevOps-Resume.pdf",
  tagline:
    "I automate, maintain and ship production workloads across AWS and GCP, keeping critical enterprise systems reliable.",
  summary: [
    "I'm an Executive DevOps Engineer (L3) at Macquarie Group with more than five years of DevOps experience. At Macquarie I manage, maintain and automate AWS and GCP cloud environments. Before that, at Accenture, I patched and secured AWS and Azure servers and automated Oracle Fusion Middleware at scale.",
    "Today I lead GitHub and CyberArk vault migrations across 10 applications, remediate vulnerabilities every sprint and manage production data at scale. Before that I ran weekly production releases and led application migrations across multiple teams.",
  ],
};

export const stats = [
  { value: "5+", label: "Years in DevOps" },
  { value: "600+", label: "Servers automated" },
  { value: "10", label: "Apps in migrations I lead" },
  { value: "1.8M", label: "Production files disposed yearly" },
];

export const experience = [
  {
    company: "Macquarie Group",
    logo: "/logos/macquarie.jpg",
    period: "Jan 2023 — Present",
    roles: [
      {
        title: "Executive DevOps Engineer (L3)",
        period: "May 2026 — Present",
        location: "Manila, Philippines",
        points: [
          "Executes 3–4 vulnerability remediations every sprint.",
          "Leads the GitHub migration and CyberArk vault migration across 10 applications.",
          "Disposes of 1.8 million production files in SQL databases annually.",
        ],
      },
      {
        title: "Senior Associate Java DevOps Engineer (L2)",
        period: "Jan 2023 — May 2026",
        location: "Manila, Philippines",
        points: [
          "Resolved 3–4 production JIRA tickets weekly involving critical documents and applications.",
          "Performed 2–3 weekly production releases to upgrade, automate and maintain production environments.",
          "Led production application migrations across 3–4 teams in multiple divisions.",
        ],
      },
    ],
  },
  {
    company: "Accenture",
    logo: "/logos/accenture.jpg",
    period: "Mar 2021 — Jan 2023",
    roles: [
      {
        title: "Cloud Enterprise Architect Analyst",
        period: "Mar 2021 — Jan 2023",
        location: "Manila, Philippines",
        points: [
          "Performed system patching and security checks on 10–20 AWS and Azure servers per week.",
          "Created automation pipelines covering more than 600 Oracle Fusion Middleware servers.",
        ],
      },
    ],
  },
];

export const projects = [
  {
    title: "Kanban with AI chat",
    description:
      "A full-stack Kanban board with a built-in AI assistant. Sign in, drag and edit cards, and rename columns, with every change saved to a database. Or just ask in the chat: the assistant answers questions about the board and creates, edits, moves or deletes cards for you. Packaged in Docker, covered by unit and end-to-end tests, and hosted on Azure.",
    image: "/projects/kanban-ai.png",
    url: "https://kanban-ai.pauldavidgelario.com",
    tags: ["Next.js 16", "Python", "FastAPI", "SQLite", "OpenRouter AI", "Docker", "Azure Container Apps", "Playwright"],
  },
  {
    title: "Kanban Project Manager",
    description:
      "A polished drag-and-drop Kanban board with inline column renaming, card management and full keyboard accessibility, covered by unit and end-to-end tests.",
    image: "/projects/kanban.png",
    url: "https://kanban.pauldavidgelario.com",
    tags: ["Next.js 16", "React 19", "Tailwind CSS 4", "dnd-kit", "Vitest", "Playwright"],
  },
];

export const skills = [
  { group: "Cloud", items: ["Amazon Web Services", "Google Cloud", "Microsoft Azure"] },
  { group: "DevOps & CI/CD", items: ["Terraform", "Kubernetes", "Jenkins", "GitHub Actions", "GitHub", "Bitbucket"] },
  { group: "Programming & Scripting", items: ["Python", "Java", "SQL", "Bash"] },
  { group: "Platforms & Security", items: ["Linux", "Oracle Fusion Middleware", "CyberArk", "Sumo Logic"] },
];

export const education = [
  { school: "University of London", degree: "Bachelor of Science in Computer Science", period: "2023 — Present" },
  { school: "California Institute of Technology (Caltech)", degree: "Postgraduate Program in DevOps", period: "2021 — 2022" },
  { school: "University of Santo Tomas", degree: "Bachelor of Arts in Journalism", period: "2014 — 2019" },
];

export const certifications = [
  {
    name: "Terraform Associate (003)",
    issuer: "HashiCorp",
    logo: "/logos/hashicorp.svg",
    year: "2023",
    file: "/certificates/terraform-associate.pdf",
  },
  {
    name: "Cloud SIEM Fundamentals",
    issuer: "Sumo Logic",
    logo: "/logos/sumologic.png",
    year: "2023",
    file: "/certificates/sumo-logic-cloud-siem-fundamentals.pdf",
  },
  {
    name: "Cloud Security Analytics",
    issuer: "Sumo Logic",
    logo: "/logos/sumologic.png",
    year: "2023",
    file: "/certificates/sumo-logic-cloud-security-analytics.pdf",
  },
  {
    name: "Associate Cloud Engineer",
    issuer: "Google Cloud",
    logo: "/logos/googlecloud.svg",
    year: "2022",
    file: "/certificates/gcp-associate-cloud-engineer.pdf",
  },
  {
    name: "AWS Certified Developer — Associate",
    issuer: "Amazon Web Services",
    logo: "/logos/aws.svg",
    year: "2021",
    file: "/certificates/aws-developer-associate.png",
  },
  {
    name: "AWS Certified Solutions Architect — Associate",
    issuer: "Amazon Web Services",
    logo: "/logos/aws.svg",
    year: "2021",
    file: "/certificates/aws-solutions-architect-associate.png",
  },
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", logo: "/logos/aws.svg" },
  { name: "Cloud Digital Leader", issuer: "Google Cloud", logo: "/logos/googlecloud.svg" },
  { name: "Certified Entry-Level Python Programmer", issuer: "Python Institute", logo: "/logos/python.svg" },
];

export const languages = [
  { name: "English", level: "Native" },
  { name: "Japanese", level: "Professional working" },
];
