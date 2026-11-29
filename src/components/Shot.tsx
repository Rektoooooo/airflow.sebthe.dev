import { cx } from "./layout";

/**
 * A screenshot with a 1x and a 2x file and explicit dimensions (its 1x size), so it takes its space before it
 * loads. Lazy below the fold.
 */
export function Shot({
  src,
  src2x,
  alt,
  width,
  height,
  eager = false,
  className,
  style,
}: {
  src: string;
  src2x: string;
  alt: string;
  width: number;
  height: number;
  eager?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <img
      src={src}
      srcSet={`${src} 1x, ${src2x} 2x`}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      draggable={false}
      className={cx("block h-auto max-w-full select-none", className)}
      style={style}
    />
  );
}
