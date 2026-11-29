import { Download } from "lucide-react";
import { cx } from "./layout";
import { CHECKOUT_URL, DMG_URL } from "../lib/config";

const base =
  "inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition duration-150 ease-out active:scale-[0.98]";
const sizes = { sm: "h-9 rounded-[14px] px-3.5 text-sm", lg: "h-11 rounded-2xl px-4.5 text-base" } as const;

export function TrialButton({ size = "lg", className }: { size?: keyof typeof sizes; className?: string }) {
  return (
    <a
      href={DMG_URL}
      download
      className={cx(
        base,
        sizes[size],
        "bg-ink text-white shadow-[0_1px_2px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.12)] hover:bg-ink/85",
        className,
      )}
    >
      <Download className="size-4" strokeWidth={2.25} aria-hidden="true" />
      Download free trial
    </a>
  );
}

export function BuyButton({ size = "lg", className }: { size?: keyof typeof sizes; className?: string }) {
  return (
    <a
      href={CHECKOUT_URL}
      className={cx(
        base,
        sizes[size],
        "bg-white/85 text-ink shadow-[0_1px_2px_rgba(0,0,0,0.08)] ring-1 ring-black/10 backdrop-blur hover:bg-white",
        className,
      )}
    >
      Buy — $4.99
    </a>
  );
}
