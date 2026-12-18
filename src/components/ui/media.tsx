import type { ReactNode } from "react";
import Image from "next/image";
import { initials, cn } from "@/lib/format";
import { PatternFill } from "@/components/site/marks";

export function Photo({
  src,
  alt,
  sizes,
  priority = false,
  className,
}: {
  src: string | null;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (!src) return <PatternFill />;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover transition duration-500 group-hover:scale-[1.03]", className)}
    />
  );
}

export function Avatar({
  name,
  src,
  className,
}: {
  name: string;
  src: string | null;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-primary font-serif text-white",
        className,
      )}
    >
      {src ? (
        <Image src={src} alt="" fill sizes="96px" className="object-cover" />
      ) : (
        <span className="text-[0.7em]">{initials(name)}</span>
      )}
    </span>
  );
}

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  const latin = typeof children === "string" && /^[\p{Script=Latin}0-9\s&.'’-]+$/u.test(children);
  return (
    <span
      className={cn(
        "inline-flex rounded-full bg-secondary px-2.5 py-1 font-semibold text-white",
        latin ? "text-[10px] tracking-[0.14em] uppercase" : "text-xs tracking-normal",
        className,
      )}
    >
      {children}
    </span>
  );
}
