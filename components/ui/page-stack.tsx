/** Vertical rhythm between a page's intro and its sections. */
export function PageStack({ children }: { children: React.ReactNode }) {
  // Review redesign: each section brings its own divider and padding.

  return <div className="flex flex-col gap-section-mobile sm:gap-section">{children}</div>;
}
