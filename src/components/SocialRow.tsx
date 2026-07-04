import type { SocialLink } from "@/content/site";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

const itemClasses =
  "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-line transition duration-300 ease-engine";

/**
 * One-click social icons. A link without a real URL yet renders
 * visibly disabled with a "Coming soon" tooltip — never href="#".
 */
export default function SocialRow({
  links,
  className,
}: {
  links: readonly SocialLink[];
  className?: string;
}) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {links.map((link) => (
        <li key={link.label}>
          {link.href ? (
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className={cn(
                itemClasses,
                "text-paper hover:-translate-y-0.5 hover:border-titanium"
              )}
            >
              <Icon name={link.icon} />
            </a>
          ) : (
            <span
              role="link"
              aria-disabled="true"
              aria-label={`${link.label} — coming soon`}
              title="Coming soon"
              className={cn(itemClasses, "cursor-not-allowed text-titanium opacity-45")}
            >
              <Icon name={link.icon} />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
