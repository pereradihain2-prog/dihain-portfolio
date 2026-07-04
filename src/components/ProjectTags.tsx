/** Mono tech-tag chips on a project card. */
export default function ProjectTags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-line px-3 py-1 font-mono text-xs uppercase tracking-[0.08em] text-titanium"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
