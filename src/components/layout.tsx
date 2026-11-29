import type { ComponentPropsWithoutRef, ReactNode } from "react";

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** The page column, with the gutters the nav lines up with. */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

/** A full-width band closed by a hairline. Its Rail draws the two faint guide lines that run down the page. */
export function Band({ className, children, ...rest }: ComponentPropsWithoutRef<"section">) {
  return (
    <section className={cx("border-b border-ink/7", className)} {...rest}>
      <Container>{children}</Container>
    </section>
  );
}

export function Rail({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cx("border-ink/7 px-2 py-20 sm:border-x sm:px-8 md:py-28 lg:px-14 xl:py-32", className)}>
      {children}
    </div>
  );
}
