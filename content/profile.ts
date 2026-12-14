/** Single source of truth for personal details shown across the site. */
export const profile = {
  name: "Hitesh Gupta",
  role: "Backend engineer",
  /** Home hero (full site): the role line and the one-sentence pitch under it. */
  tagline: "Backend engineer: Java, Spring Boot, AWS",
  /** V3.2 After: the hero's eyebrow and role line. */
  availability: "Open to backend and AI roles",
  /** Review redesign: the role line and the pitch, which names the stack. */
  roleReview: "Backend and AI engineer",
  pitchReview: "I build reliable distributed systems and ship LLM-powered products with Java, Spring Boot and AWS.",
  taglineAfter: "Backend and AI engineer: Java, Spring Boot, AWS",
  pitch: "I build reliable distributed systems and ship LLM‑powered products.",
  location: "Bengaluru, IN",
  /** The one-page site's intro. */
  bio: "I architect and design distributed backend systems, building them with Java and Spring Boot. I work with AWS and Python, and build LLM‑powered products on top of model APIs.",
  /** Search and social snippet; kept under ~155 characters so it isn't cut off. */
  description:
    "Backend engineer building distributed systems with Java, Spring Boot and AWS, and LLM-powered products on model APIs.",
  skills: ["Java", "Spring Boot", "AWS", "Python", "Distributed systems", "LLM applications"],
  url: "https://hiteshgupta.pages.dev",
  email: "hiteshgupta.swe@gmail.com",
  /** Put the file in public/ under this name; the Résumé page links to it. */
  resumePdf: "/hitesh-gupta-resume.pdf",
  links: {
    github: "https://github.com/hiteshgupta1127",
    linkedin: "https://www.linkedin.com/in/hiteshgupta1127",
  },
  /** Static on purpose: the page is prerendered, so no runtime clock. */
  copyrightYear: 2026,
} as const;
