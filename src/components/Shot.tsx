import { cx } from "./layout";

/** A screenshot with explicit dimensions (no layout shift) that lazy-loads below the fold. */
export function Shot({
  src,
  alt,
  width,
  height,
  eager = false,
  className,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  eager?: boolean;
  className?: string;
}) {
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={cx("h-auto w-full", className)}
    />
  );
}
