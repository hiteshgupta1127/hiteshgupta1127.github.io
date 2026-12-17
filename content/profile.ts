/** Single source of truth for personal details shown across the site. */
export const profile = {
  name: "Hitesh Gupta",
  role: "Software engineer",
  /** Home hero (full site): the role line and the one-sentence pitch under it. */
  tagline: "Software engineer: Java, Spring Boot, AWS",
  /** Grid layout: the hero's eyebrow and role line. */
  availability: "Open to backend and AI roles",
  taglineGrid: "Software engineer, backend and AI: Java, Spring Boot, AWS",
  pitch: "I build reliable distributed systems and ship LLM‑powered products.",
  location: "Pune, IN",
  /** The one-page site's intro. */
  bio: "I architect and design distributed backend systems, building them with Java and Spring Boot. I work with AWS and Python, and build LLM‑powered products on top of model APIs.",
  /** Search and social snippet; kept under ~155 characters so it isn't cut off. */
  description:
    "Software engineer building distributed systems with Java, Spring Boot and AWS, and LLM-powered products on model APIs.",
  skills: ["Java", "Spring Boot", "AWS", "Python", "Distributed systems", "LLM applications"],
  url: "https://hiteshgupta.pages.dev",
  email: "hitesh1127g@gmail.com",
  /** Put the file in public/ under this name; the Resume page links to it. */
  resumePdf: "/hitesh-gupta-resume.pdf",
  links: {
    github: "https://github.com/hiteshgupta1127",
    linkedin: "https://www.linkedin.com/in/hiteshgupta1127",
  },
  /** Static on purpose: the page is prerendered, so no runtime clock. */
  copyrightYear: 2026,
} as const;
