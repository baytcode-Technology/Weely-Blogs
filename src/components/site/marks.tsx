import { cn } from "@/lib/format";

export function StarMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="18" y="18" width="28" height="28" fill="currentColor" />
      <rect x="18" y="18" width="28" height="28" fill="currentColor" transform="rotate(45 32 32)" />
    </svg>
  );
}

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("h-4 w-4", className)} aria-hidden="true" fill="none">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SearchIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("h-4 w-4", className)} aria-hidden="true" fill="none">
      <circle cx="11" cy="11" r="6.25" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16 16.5 20 20.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function PatternFill() {
  return (
    <div className="absolute inset-0 bg-[#1d4030]">
      <div
        className="absolute inset-0 opacity-50"
        style={{ backgroundImage: "var(--star-tile)", backgroundSize: "120px" }}
      />
      <div className="absolute inset-x-[18%] top-[16%] bottom-0 rounded-t-[999px] border border-[#c5a04a]/45" />
      <div className="absolute inset-x-[34%] top-[42%] bottom-0 rounded-t-[999px] border border-[#c5a04a]/35 bg-[#143024]/50" />
    </div>
  );
}
