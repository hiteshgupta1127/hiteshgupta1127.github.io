// Placeholder content from the V3.2 Figma designs. Replace with real certifications,
// and point each href at the credential or course page.

export const certifications = [
  {
    label: "2026",
    value: "AWS Certified Solutions Architect, Associate",
    issuer: "Amazon Web Services",
    meta: "Verify ↗",
    href: "https://aws.amazon.com/verification",
  },
  {
    label: "2025",
    value: "AWS Certified Developer, Associate",
    issuer: "Amazon Web Services",
    meta: "Verify ↗",
    href: "https://aws.amazon.com/verification",
  },
  {
    label: "2024",
    value: "Oracle Certified Professional, Java SE",
    issuer: "Oracle",
    meta: "Verify ↗",
    href: "https://education.oracle.com/",
  },
] as const;

export const courses = [
  { label: "2025", value: "Designing Data-Intensive Applications (study group)", meta: "Notes ↗", href: "/notes" },
  { label: "2024", value: "Building LLM-powered applications", meta: "Certificate ↗" },
  { label: "2023", value: "Distributed systems lecture series", meta: "Notes ↗", href: "/notes" },
] as const;
