import { cn } from "@/lib/cn";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export function Btn({
  variant = "solid",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "solid" | "ghost" | "quiet" }) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-4 text-sm font-medium transition-opacity duration-150 ease-out disabled:cursor-not-allowed disabled:opacity-40",
        variant === "solid" && "bg-accent text-accent-fg hover:opacity-90",
        variant === "ghost" && "border border-line bg-surface text-fg hover:bg-elevated",
        variant === "quiet" && "px-2 text-muted hover:text-fg",
        className,
      )}
      {...props}
    />
  );
}

export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <section className={cn("rounded-xl border border-line bg-surface p-4", className)}>
      {children}
    </section>
  );
}

export function Jump({
  query,
  label,
  className,
}: {
  query: Record<string, string | undefined>;
  label: string;
  className?: string;
}) {
  return (
    <form method="get" action="?" className="block">
      {Object.entries(query).map(([key, value]) =>
        value ? <input key={key} type="hidden" name={key} value={value} /> : null,
      )}
      <input type="submit" value={label} className={cn("w-full text-left", className)} />
    </form>
  );
}

export function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-xs tracking-wide text-subtle uppercase">{children}</p>
  );
}
