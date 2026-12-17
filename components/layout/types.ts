export type SectionProps = {
  title: string;
  /** With `mobileLabel`, phones get the link under the content instead of in the header. */
  action?: { href: string; label: string; mobileLabel?: string };
  /** Anything else for the right side of the header, such as a button. */
  aside?: React.ReactNode;
  /** The home page: phones get the larger sans title in both layouts. */
  home?: boolean;
  children: React.ReactNode;
};

export type TitleStyle = "sans" | "serif" | "display" | "legacy" | "name";

export type PageIntroProps = {
  title: string;
  eyebrow?: string;
  accent?: string;
  back?: { href: string; label: string };
  titleStyle?: TitleStyle;
  /** Gap between the intro's parts; the 404 page is tighter. */
  gap?: "gap-4" | "gap-5" | "gap-6" | "gap-7";
  children?: React.ReactNode;
};

export type RecentToggleProps = {
  expanded: boolean;
  onToggle: () => void;
};

export type AboutHeaderProps = {
  headline: string;
  intro: string;
  quote: string;
};

/** The id a section's heading gets, so the section can be labelled by it. */
export function sectionHeadingId(title: string) {
  return `section-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}
