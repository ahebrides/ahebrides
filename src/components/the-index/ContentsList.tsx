export interface ContentsItem {
  id: string;
  number: string;
  label: string;
}

/**
 * Plain prerendered anchor index. It is the navigator for visitors without
 * JavaScript and a quick overview for everyone else.
 */
const ContentsList = ({ items, label = "Contents" }: { items: ContentsItem[]; label?: string }) => (
  <nav aria-label={label} className="mt-12">
    <p className="text-muted-foreground text-xs tracking-[0.25em] uppercase mb-3">{label}</p>
    <ol className="grid sm:grid-cols-2 gap-x-8 border-t border-border">
      {items.map((item) => (
        <li key={item.id} className="border-b border-border">
          <a href={`#${item.id}`} className="group flex items-baseline gap-4 py-2.5 text-sm hover:text-accent transition-colors">
            <span className="text-xs font-mono text-muted-foreground w-6">{item.number}</span>
            <span className="flex-1 text-foreground/85 group-hover:text-accent">{item.label}</span>
          </a>
        </li>
      ))}
    </ol>
  </nav>
);

export default ContentsList;
