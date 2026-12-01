import { cn } from "@/lib/utils";

/**
 * A hairline that runs the full width of the screen, even from inside a
 * centred container, to separate a page header from its content.
 */
export function FullWidthDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative h-px", className)}>
      <div className="absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 bg-border" />
    </div>
  );
}
