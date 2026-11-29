import { cx } from "./layout";

/** The brand wash: peach, violet and periwinkle blooming up from the bottom edge of a pale lilac field. */
export function Wash({ className, strong = false }: { className?: string; strong?: boolean }) {
  const a = strong ? 0.95 : 0.7;
  return (
    <div
      aria-hidden="true"
      className={cx("absolute inset-0 bg-[#f3f1ff]", className)}
      style={{
        background: [
          `radial-gradient(60% 75% at 50% 112%, #8b9dfc 0%, rgba(139,157,252,${a * 0.6}) 38%, rgba(139,157,252,0) 72%)`,
          `radial-gradient(45% 65% at 14% 100%, rgba(249,182,168,${a}) 0%, rgba(249,182,168,0) 70%)`,
          `radial-gradient(45% 65% at 88% 100%, rgba(192,140,248,${a * 0.9}) 0%, rgba(192,140,248,0) 70%)`,
          "radial-gradient(40% 50% at 78% 0%, rgba(249,182,168,0.35) 0%, rgba(249,182,168,0) 70%)",
          "linear-gradient(180deg, #f8f5ff 0%, #efe9ff 60%, #e9e3ff 100%)",
        ].join(","),
      }}
    />
  );
}
