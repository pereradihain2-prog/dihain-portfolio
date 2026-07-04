import Image from "next/image";
import { cn } from "@/lib/cn";

interface MediaPlateProps {
  /** Path under /public, or null = ⚠️ PENDING → styled placeholder */
  src: string | null;
  alt: string;
  /** Placeholder label, e.g. "Screenshot coming soon" */
  pendingLabel: string;
  /** Aspect / size classes for the frame */
  className?: string;
  /** next/image sizes hint */
  sizes?: string;
  priority?: boolean;
}

/**
 * Image frame with an honest pending state: until Dihain provides
 * the file, it renders a clearly styled "coming soon" plate —
 * an invitation, not an apology (COPYWRITING.md).
 */
export default function MediaPlate({
  src,
  alt,
  pendingLabel,
  className,
  sizes,
  priority,
}: MediaPlateProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-card border border-line bg-surface-2",
        className
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
          className="object-cover"
          priority={priority}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center border border-dashed border-line m-3 rounded-[14px]">
          <p className="px-4 text-center font-mono text-xs uppercase tracking-[0.08em] text-titanium">
            {pendingLabel}
          </p>
        </div>
      )}
    </div>
  );
}
