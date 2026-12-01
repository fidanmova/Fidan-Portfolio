// ============================================================
//  ALL YOUR PORTFOLIO CONTENT LIVES HERE.
//  Edit this file and the site updates — nothing else to touch.
// ============================================================

export const profile = {
  name: "Fidan Mova",
  // The hero types these one after another (first one is also used in the code card)
  roles: ["Full Stack Web Developer", "React & Next.js Developer", "Node.js API Builder"],
  tagline: "I design and build fast, accessible web applications — from clean interfaces to reliable APIs.",
  location: "Your City, Country",
  // Green "available" badge in the hero. Set available: false to hide it.
  available: true,
  availableText: "Available for new projects",
  // Main stack shown in the code card at the top
  stack: ["React", "Next.js", "TypeScript", "Node.js"],
  // Put a file like /public/cv.pdf and set "/cv.pdf" here, or leave "" to hide the button
  cvUrl: "",
  // Background the site starts with: "yellow" or "silver" (visitors can switch with the toggle)
  defaultTheme: "yellow" as "yellow" | "silver",
};

export const about = [
  "I'm a full stack developer who turns ideas into simple, working products. I care about clean code, readable interfaces and shipping things people actually use.",
  "I work mostly with React, Next.js and Node.js, and I enjoy the whole journey — from the database to the last pixel.",
];

// Small facts shown next to the About text
export const facts = [
  { label: "Based in", value: "Your City" },
  { label: "Focus", value: "Full stack web apps" },
  { label: "Experience", value: "X+ years" },
];

// Each project = one row in the list. The whole row is a link to `url`.
export type Project = {
  title: string;
  info: string; // very short: what it is / what it's for
  tag: string;  // kind of project, e.g. "Web App", "E-commerce", "API"
  year: string;
  url: string;  // live site or GitHub link
};

export const projects: Project[] = [
  {
    title: "Project One",
    info: "Online store for a small clothing brand",
    tag: "E-commerce",
    year: "2026",
    url: "https://example.com",
  },
  {
    title: "Project Two",
    info: "Task manager with login and team dashboard",
    tag: "Web App",
    year: "2025",
    url: "https://example.com",
  },
  {
    title: "Project Three",
    info: "REST API for a booking system",
    tag: "Backend / API",
    year: "2025",
    url: "https://github.com/",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "MongoDB", "PostgreSQL"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Vercel", "Figma"] },
];

export const contact = {
  email: "you@example.com",
  links: [
    { label: "GitHub", url: "https://github.com/" },
    { label: "LinkedIn", url: "https://linkedin.com/in/" },
  ],
};
