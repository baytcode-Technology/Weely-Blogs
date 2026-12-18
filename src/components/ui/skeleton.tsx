import { cn } from "@/lib/format";

export function Bone({ className }: { className?: string }) {
  return <span className={cn("skeleton block rounded-md", className)} />;
}
