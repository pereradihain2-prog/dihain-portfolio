import { cn } from "@/lib/cn";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

/** Max content width 1200px, 24px gutters (DESIGN-SYSTEM.md). */
export default function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-content px-6", className)}>
      {children}
    </div>
  );
}
