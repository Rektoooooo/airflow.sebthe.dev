import { cx } from "./layout";

const GRAIN =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>";

const WASHES = {
  // Airflow's sky: peach low on the left where the stream comes in, violet high on the right where it leaves,
  // periwinkle pooled under the popovers.
  hero: [
    "radial-gradient(42% 55% at 0% 78%, rgba(255,199,178,0.95) 0%, rgba(255,199,178,0) 72%)",
    "radial-gradient(38% 44% at 8% 4%, rgba(255,214,196,0.7) 0%, rgba(255,214,196,0) 70%)",
    "radial-gradient(46% 52% at 100% 0%, rgba(190,150,255,0.85) 0%, rgba(190,150,255,0) 70%)",
    "radial-gradient(50% 60% at 78% 70%, rgba(150,170,255,0.7) 0%, rgba(150,170,255,0) 72%)",
    "linear-gradient(180deg, #efeaff 0%, #f3f0ff 55%, #eef0ff 100%)",
  ],
  // Blooms rising from the bottom edge, as on the other sites' closing banners.
  banner: [
    "radial-gradient(60% 70% at 50% 118%, #95a6fd 0%, rgba(149,166,253,0.5) 40%, rgba(149,166,253,0) 74%)",
    "radial-gradient(42% 62% at 12% 104%, rgba(255,192,168,0.95) 0%, rgba(255,192,168,0) 70%)",
    "radial-gradient(42% 62% at 90% 104%, rgba(192,146,255,0.85) 0%, rgba(192,146,255,0) 70%)",
    "linear-gradient(180deg, #f7f4ff 0%, #f0ebff 60%, #ebe5ff 100%)",
  ],
  // A softer field for art boxes.
  lavender: [
    "radial-gradient(70% 60% at 0% 0%, rgba(255,214,196,0.8) 0%, rgba(255,214,196,0) 70%)",
    "radial-gradient(80% 70% at 100% 100%, rgba(190,170,255,0.75) 0%, rgba(190,170,255,0) 70%)",
    "linear-gradient(160deg, #f4f0ff, #eef0ff)",
  ],
  periwinkle: [
    "radial-gradient(60% 80% at 100% 0%, rgba(176,190,255,0.8) 0%, rgba(176,190,255,0) 70%)",
    "radial-gradient(60% 80% at 0% 100%, rgba(255,205,186,0.7) 0%, rgba(255,205,186,0) 70%)",
    "linear-gradient(160deg, #eef1ff, #f6f1ff)",
  ],
  midnight: [
    "radial-gradient(70% 60% at 100% 0%, rgba(150,110,255,0.42) 0%, rgba(150,110,255,0) 70%)",
    "radial-gradient(60% 60% at 0% 100%, rgba(245,134,108,0.22) 0%, rgba(245,134,108,0) 70%)",
    "linear-gradient(160deg, #24223a, #17161f)",
  ],
} as const;

export function Wash({
  variant,
  grain = false,
  className,
}: {
  variant: keyof typeof WASHES;
  grain?: boolean;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={cx("pointer-events-none absolute inset-0", className)}>
      <div className="absolute inset-0" style={{ background: WASHES[variant].join(",") }} />
      {/* A touch of grain keeps the gradients from banding, like the app's frame. */}
      {grain && (
        <div
          className="absolute inset-0 opacity-[0.06] mix-blend-overlay"
          style={{ backgroundImage: `url("${GRAIN}")` }}
        />
      )}
    </div>
  );
}
