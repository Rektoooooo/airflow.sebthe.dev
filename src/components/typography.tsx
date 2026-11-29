import type { ReactNode } from "react";
import { cx } from "./layout";

/**
 * Section label written like a line in the app's status bar ("Auto · set by you at 19:55"): a dot, a name and an
 * optional detail, in mono.
 */
export function Status({
  children,
  detail,
  tone = "brand",
  className,
}: {
  children: ReactNode;
  detail?: ReactNode;
  tone?: "brand" | "ok" | "hot";
  className?: string;
}) {
  const dot = { brand: "bg-brand ring-brand/18", ok: "bg-ok ring-ok/18", hot: "bg-coral ring-coral/20" }[tone];
  return (
    <p
      className={cx(
        "flex items-center gap-2.5 font-mono text-[13px] leading-5 font-medium tracking-[0.01em] text-ink-2",
        className,
      )}
    >
      <span aria-hidden="true" className={cx("size-1.5 shrink-0 rounded-full ring-4", dot)} />
      <span>
        {children}
        {detail && <span className="text-muted-foreground"> · {detail}</span>}
      </span>
    </p>
  );
}

export function H2({ className, children, id }: { className?: string; children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className={cx("display text-[34px] leading-[1.06] text-ink sm:text-[42px] xl:text-[52px]", className)}>
      {children}
    </h2>
  );
}

export function Lead({ className, children }: { className?: string; children: ReactNode }) {
  return <p className={cx("text-[17px] leading-relaxed text-muted-foreground xl:text-lg", className)}>{children}</p>;
}

export function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      className={cx(
        "inline-flex h-8 min-w-8 items-center justify-center rounded-[9px] border border-ink/10 bg-linear-to-b from-white to-mist px-2 font-sans text-[15px] font-semibold text-ink-2 shadow-[0_2px_0_rgba(23,21,31,0.1)]",
        className,
      )}
    >
      {children}
    </kbd>
  );
}
