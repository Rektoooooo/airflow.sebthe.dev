import type { LucideIcon } from "lucide-react";
import { cx } from "./layout";

// Tints run through the brand palette, like the glyph tiles in the app.
export const TINTS = {
  peach: "from-[#ffc9bd] via-[#f7b2b9] to-[#e7a6d6]",
  pink: "from-[#f9c2d6] via-[#e9a9dc] to-[#cf9cf2]",
  violet: "from-[#dcb8ff] via-[#c29af9] to-[#a59cfb]",
  blue: "from-[#c6c9ff] via-[#a3abfb] to-[#8199fb]",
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
        "flex size-10 items-center justify-center rounded-xl bg-linear-to-br text-white shadow-[0_1px_2px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.45)]",
        TINTS[tint],
        className,
      )}
    >
      <Icon className="size-5" strokeWidth={2} />
    </span>
  );
}
