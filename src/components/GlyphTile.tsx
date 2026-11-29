import type { LucideIcon } from "lucide-react";
import { cx } from "./layout";

// The app's glyph tiles: a glossy gradient square with a white symbol (sensors, presets, settings rail).
const TINTS = {
  coral: "from-[#ffb4a1] to-[#f0717a]",
  violet: "from-[#d1a8ff] to-[#9b6cf6]",
  blue: "from-[#a9b8ff] to-[#5f7cf6]",
  mint: "from-[#8fe0c4] to-[#3fb592]",
} as const;

export function GlyphTile({
  icon: Icon,
  tint,
  className,
}: {
  icon: LucideIcon;
  tint: keyof typeof TINTS;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        "flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-linear-to-b text-white shadow-[0_6px_14px_-6px_rgba(60,40,140,0.45),inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-1px_0_rgba(0,0,0,0.08)]",
        TINTS[tint],
        className,
      )}
    >
      <Icon className="size-[19px]" strokeWidth={2.1} />
    </span>
  );
}
