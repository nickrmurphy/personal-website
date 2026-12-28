// Home page section title, ruled underneath so each list starts flush below it.
export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-heading text-2xl font-semibold tracking-tight pb-3 border-b border-eb-border">
      {children}
    </h2>
  );
}
