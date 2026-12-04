export const profile = {
  name: "Paul Gelario",
  title: "Senior DevOps Engineer",
  company: "Macquarie Group",
  location: "Metro Manila, Philippines",
  email: "paul.david.gelario@gmail.com",
  linkedin: "https://www.linkedin.com/in/pauldavidgelario",
  resume: "/Paul-Gelario-DevOps-Resume.pdf",
  tagline:
    "I automate, maintain and ship production workloads across AWS and GCP, keeping critical enterprise systems reliable.",
  summary: [
    "I'm an L3 Executive Java DevOps Engineer at Macquarie Group with more than five years of DevOps experience managing, maintaining and automating AWS and GCP cloud environments, Linux systems and Oracle WebLogic servers.",
    "Day to day I orchestrate production deployments across multiple teams, lead data, database and application migrations, and mentor junior engineers in debugging, querying and releasing to production.",
  ],
};

export const stats = [
  { value: "5+", label: "Years in DevOps" },
  { value: "600+", label: "Servers automated" },
  { value: "3–5", label: "Production releases weekly" },
  { value: "4", label: "Teams coordinated" },
];

export const experience = [
  {
    company: "Macquarie Group",
    period: "Jan 2023 — Present",
    roles: [
      {
        title: "L3 — Executive Java DevOps Engineer",
        period: "May 2026 — Present",
        location: "Manila, Philippines",
        points: [
          "Point of contact for four teams, orchestrating 3–5 weekly production deployments, SQL queries and bug fixes.",
          "Guides junior teammates across queries, account provisioning and alert monitoring.",
        ],
      },
      {
        title: "L2 — Senior Associate Java DevOps Engineer",
        period: "Jan 2023 — May 2026",
        location: "National Capital Region, Philippines",
        points: [
          "Resolved 3–4 production JIRA tickets weekly involving critical documents and applications.",
          "Performed 2–3 weekly production releases to upgrade, automate and maintain production environments.",
          "Led data, database and application migrations across 3–4 teams in multiple divisions.",
        ],
      },
    ],
  },
  {
    company: "Accenture",
    period: "Mar 2021 — Jan 2023",
    roles: [
      {
        title: "Cloud Enterprise Architect Analyst",
        period: "Mar 2021 — Jan 2023",
        location: "Philippines",
        points: [
          "Built a Jenkins pipeline that automated stop/start of 600+ Oracle WebLogic servers.",
          "Patched 10–20 servers per week, delivering JDK upgrades, TLS upgrades and certificate renewals.",
          "Deployed Ansible playbooks that traced vulnerabilities across 70+ production and non-production servers for a multinational client.",
        ],
      },
    ],
  },
];

export const projects = [
  {
    title: "Kanban Project Manager",
    description:
      "A polished drag-and-drop Kanban board with inline column renaming, card management and full keyboard accessibility, covered by unit and end-to-end tests.",
    image: "/projects/kanban.png",
    // Replace with the deployed URL once the Kanban app is hosted.
    url: "http://localhost:3001",
    tags: ["Next.js 16", "React 19", "Tailwind CSS 4", "dnd-kit", "Vitest", "Playwright"],
  },
];

export const skills = [
  { group: "Cloud", items: ["Amazon Web Services", "Google Cloud", "Microsoft Azure"] },
  { group: "Automation & CI/CD", items: ["Terraform", "Jenkins", "Ansible", "Release orchestration"] },
  { group: "Platforms", items: ["Linux", "Oracle WebLogic", "Sumo Logic", "JDK & TLS patching", "Certificate management"] },
  { group: "Engineering", items: ["Java", "SQL", "Migrations", "Production support"] },
];

export const education = [
  { school: "University of London", degree: "BSc Computer Science", period: "2023 — 2028" },
  { school: "Caltech", degree: "Postgraduate Program, Software Engineering", period: "2021 — 2022" },
  { school: "University of Santo Tomas", degree: "Bachelor's degree, Journalism", period: "2014 — 2019" },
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
  { name: "Box Certified Professional", issuer: "Box", logo: "/logos/box.svg", year: "2021" },
];

export const languages = [
  { name: "English", level: "Native" },
  { name: "Japanese", level: "Professional working" },
];
