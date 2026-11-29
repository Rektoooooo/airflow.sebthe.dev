import { useEffect, useState } from "react";
import { useOnScreen, usePrefersReducedMotion } from "../lib/motion";
import { cx } from "./layout";

/**
 * The app's toast, replaying a change: "Applying…" with a sweep line, then "Full blast · confirmed". Both labels
 * share one grid cell, so the pill never changes size. Without motion it just shows the confirmation.
 */
export function ToastDemo({ className }: { className?: string }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>("0px");
  const reduced = usePrefersReducedMotion();
  const [confirmed, setConfirmed] = useState(true);

  useEffect(() => {
    if (!onScreen || reduced) return;
    let timer: number;
    const loop = (next: boolean) => {
      setConfirmed(next);
      timer = window.setTimeout(() => loop(!next), next ? 2800 : 1600);
    };
    loop(false);
    return () => window.clearTimeout(timer);
  }, [onScreen, reduced]);

  const shown = confirmed || reduced;
  return (
    <div
      ref={ref}
      role="img"
      aria-label="Toast: Full blast · confirmed"
      className={cx(
        "relative inline-grid h-11 items-center overflow-hidden rounded-full bg-white px-5 text-[15px] font-semibold text-ink shadow-[0_1px_2px_rgba(23,21,31,0.08),0_12px_26px_-14px_rgba(40,30,110,0.4)] ring-1 ring-ink/8",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cx(
          "col-start-1 row-start-1 flex items-center gap-2 transition-[opacity,translate] duration-300 ease-out-soft",
          shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
        )}
      >
        <svg viewBox="0 0 16 16" className="size-4 text-ok">
          <path
            d="m3.5 8.5 3 3 6-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Full blast · confirmed
      </span>
      <span
        aria-hidden="true"
        className={cx(
          "col-start-1 row-start-1 text-ink-2 transition-[opacity,translate] duration-300 ease-out-soft",
          shown ? "-translate-y-2 opacity-0" : "translate-y-0 opacity-100",
        )}
      >
        Applying…
      </span>
      <span
        aria-hidden="true"
        className={cx(
          "absolute inset-x-5 bottom-2 h-[2px] overflow-hidden rounded-full bg-ink/6 transition-opacity duration-300",
          shown && "opacity-0",
        )}
      >
        <span className="block h-full w-2/5 [animation:sweep_1.1s_ease-in-out_infinite] rounded-full bg-linear-to-r from-coral via-violet to-blue" />
      </span>
    </div>
  );
}
