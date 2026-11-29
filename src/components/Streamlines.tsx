import { useOnScreen } from "../lib/motion";
import { cx } from "./layout";

/**
 * Airflow's motif: the app icon's three waves stretched into streamlines, like smoke in a wind tunnel. Each line is
 * a faint wave with a brighter streak travelling along it, coloured coral → violet → blue from left to right.
 * Drawn in a 1200 × 800 box and stretched to fit; strokes keep their width.
 */

type Line = {
  /** Resting height in the 800-unit box. */
  y: number;
  /** Wave height and length. */
  amp: number;
  len: number;
  /** Shift along the wave, 0–1. */
  phase: number;
  /** Streak width and the faint line's opacity. */
  width: number;
  faint: number;
  /** Seconds for one pass, and how far into it the line starts. */
  dur: number;
  delay: number;
  /** Streak length out of 1000. */
  streak: number;
};

function wave({ y, amp, len, phase }: Line) {
  // A sine built from half-wave quadratic curves: Q sets the first hump, each T mirrors the one before.
  let x = -len * (1 + phase);
  let d = `M ${x} ${y} Q ${x + len / 4} ${y - amp} ${x + len / 2} ${y}`;
  x += len / 2;
  while (x < 1200 + len) {
    x += len / 2;
    d += ` T ${x} ${y}`;
  }
  return d;
}

/**
 * Three waves moving together, like the icon: a long, heavier middle stroke between two shorter ones that run a
 * little ahead and behind.
 */
function bundle(y: number, amp: number, len: number, phase: number, dur: number, delay: number, gap = 20): Line[] {
  return [
    { y: y - gap, amp, len, phase, width: 2, faint: 0.2, dur, delay: delay - dur * 0.06, streak: 80 },
    { y, amp, len, phase, width: 3, faint: 0.3, dur, delay, streak: 140 },
    { y: y + gap, amp, len, phase, width: 2, faint: 0.2, dur, delay: delay + dur * 0.05, streak: 80 },
  ];
}

// Placed to pass above the headline, behind the popovers and under the buttons, never through a line of text.
const HERO: Line[] = [
  ...bundle(165, 24, 660, 0.15, 10, -3),
  ...bundle(500, 34, 780, 0.55, 12, -8),
  ...bundle(712, 22, 600, 0.85, 9, -5, 18),
];

const BANNER: Line[] = [...bundle(632, 26, 700, 0.3, 11, -4, 17), ...bundle(742, 20, 600, 0.7, 9, -7, 15)];

export function Streamlines({ variant = "hero", className }: { variant?: "hero" | "banner"; className?: string }) {
  const [ref, onScreen] = useOnScreen<SVGSVGElement>();
  const lines = variant === "hero" ? HERO : BANNER;
  const id = `stream-${variant}`;
  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 1200 800"
      preserveAspectRatio="none"
      className={cx("pointer-events-none absolute inset-0 h-full w-full", !onScreen && "paused", className)}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f5866c" />
          <stop offset="0.5" stopColor="#b46cff" />
          <stop offset="1" stopColor="#4f7dff" />
        </linearGradient>
      </defs>
      {lines.map((line, i) => {
        const d = wave(line);
        return (
          <g key={i} fill="none" stroke={`url(#${id})`} strokeLinecap="round" vectorEffect="non-scaling-stroke">
            <path d={d} strokeWidth={1} opacity={line.faint} vectorEffect="non-scaling-stroke" />
            <path
              d={d}
              pathLength={1000}
              strokeWidth={line.width}
              strokeDasharray={`${line.streak} ${1000 - line.streak}`}
              vectorEffect="non-scaling-stroke"
              style={{ animation: `stream ${line.dur}s linear ${line.delay}s infinite` }}
            />
          </g>
        );
      })}
    </svg>
  );
}
