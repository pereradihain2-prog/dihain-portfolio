import type { Project } from "@/content/site";
import Button from "@/components/ui/Button";

/**
 * Live / GitHub buttons for a project card. A missing URL (null)
 * renders visibly disabled with a "Coming soon" tooltip.
 * `github: undefined` means the project intentionally has no repo link.
 */
export default function ProjectLinks({ links }: { links: Project["links"] }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Button href={links.live} variant="ghost" arrow={false} className="px-5 text-sm">
        Live <span aria-hidden="true">↗</span>
      </Button>
      {links.github !== undefined && (
        <Button href={links.github} variant="ghost" arrow={false} className="px-5 text-sm">
          GitHub <span aria-hidden="true">↗</span>
        </Button>
      )}
    </div>
  );
}
