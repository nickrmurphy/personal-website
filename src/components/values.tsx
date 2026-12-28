import { SectionHeading } from "@/components/section-heading";

export type ValueItem = {
  title: string;
  // Optional one-line note shown under the title.
  description?: string;
};

export function Values({ items }: { items: ValueItem[] }) {
  return (
    <section>
      <SectionHeading>Values</SectionHeading>
      <ul className="grid sm:grid-cols-2 gap-x-10">
        {items.map((value) => (
          <li key={value.title} className="py-5 border-b border-eb-border space-y-1">
            <div className="text-title">{value.title}</div>
            {value.description && (
              <div className="text-eb-text-muted max-w-prose">{value.description}</div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
