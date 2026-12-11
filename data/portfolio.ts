// ============================================================
//  ALL YOUR PORTFOLIO CONTENT LIVES HERE.
//  Edit this file and the site updates — nothing else to touch.
// ============================================================

export const profile = {
  name: "Fidan",
  // The hero types these one after another (first one is also used in the code card)
  roles: ["Full Stack Web Developer", "React & Next.js Developer", "Node.js API Builder"],
  tagline: "I design and build fast, accessible web applications — from clean interfaces to reliable APIs.",
  location: "Berlin, Germany",
  // Green "available" badge in the hero. Set available: false to hide it.
  available: true,
  availableText: "Available for new projects",
  // Main stack shown in the code card at the top
  stack: ["React", "Next.js", "TypeScript", "Node.js"],
  // Put a file like /public/cv.pdf and set "/cv.pdf" here, or leave "" to hide the button
  cvUrl: "/Fidan_Resume.pdf",
  // Background the site starts with: "orange" or "silver" (visitors can switch with the toggle)
  defaultTheme: "orange" as "orange" | "silver",
};

export const about = [
  "I'm a full stack developer who turns ideas into simple, working products. I care about clean code, readable interfaces and shipping things people actually use.",
  "I work mostly with React, Next.js and Node.js, and I enjoy the whole journey — from the database to the last pixel.",
];

// Small facts shown next to the About text
export const facts = [
  { label: "Based in", value: "Berlin" },
  { label: "Focus", value: "Full stack web apps" },
  { label: "Experience", value: "3+ years" },
];

// Each project = one row in the list.
// `url` and `year` are optional: a project without a url is shown but not clickable.
export type Project = {
  title: string;
  info: string; // very short: what it is / what it's for
  tag: string;  // kind of project
  year?: string;
  url?: string;
};

export const projects: Project[] = [
  {
    title: "Wirtschafts-Service-Portal.NRW",
    info: "The official business service portal of the NRW state government, built with Next.js.",
    tag: "Government Portal",
    url: "https://service.wirtschaft.nrw/",
  },
  {
    title: "National Feedback Microfrontend",
    info: "Standalone feedback form that lets WSP users give anonymous feedback on services and Single Digital Gateway (SDG) information.",
    tag: "Microfrontend",
    url: "https://service.wirtschaft.nrw/",
  },
  {
    title: "Quinn",
    info: "Personal project: a website for an artist and designer, designed and built by me.",
    tag: "Personal Project",
    url: "https://quinn-mocha.vercel.app/",
  },
  {
    title: "Etud Film",
    info: "Website for a film production company.",
    tag: "Film Production",
    url: "https://www.etudfilm.com/",
  },
  {
    title: "Designer Portfolio",
    info: "Portfolio website for a designer.",
    tag: "Portfolio",
    // url: "https://...",  <- add the link here when you have it
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "MongoDB", "PostgreSQL"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Vercel", "Figma"] },
  { group: "AI", items: ["Claude AI", "Building apps with Claude"] },
];

export const contact = {
  email: "fidanmova@gmail.com",
  links: [
    { label: "GitHub", url: "https://github.com/fidanmova" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/fidandev" },
  ],
};
