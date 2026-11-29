import { cx } from "./layout";
import { CHECKOUT_URL, DMG_URL, PRICE } from "../lib/config";

const base =
  "group inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap [font-stretch:106%] transition duration-200 ease-out-soft active:scale-[0.98]";

/** A row of the two big buttons: side by side, or stacked full width on phones. */
export const CTA_ROW = "flex flex-col gap-2.5 sm:flex-row sm:flex-wrap";
const sizes = {
  sm: "h-9 rounded-[12px] px-3.5 text-[14px]",
  lg: "h-12 rounded-[15px] px-5 text-[16px]",
} as const;

function DownloadGlyph() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4">
      <path
        d="M8 2.5v8m0 0L4.75 7.25M8 10.5l3.25-3.25M3 13.5h10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-200 ease-out-soft group-hover:translate-y-px"
      />
    </svg>
  );
}

/** Black, like the app's primary button: downloads the DMG that Airflow's release script puts in public/. */
export function TrialButton({
  size = "lg",
  label = "Download free trial",
  className,
}: {
  size?: keyof typeof sizes;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={DMG_URL}
      download
      className={cx(
        base,
        sizes[size],
        "bg-linear-to-b from-[#2c2a36] to-ink text-white shadow-[0_1px_2px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.14),0_10px_24px_-12px_rgba(23,21,31,0.55)] hover:-translate-y-0.5 hover:shadow-[0_1px_2px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.18),0_16px_28px_-12px_rgba(23,21,31,0.6)]",
        className,
      )}
    >
      <DownloadGlyph />
      {label}
    </a>
  );
}

/** Frosted, for buying a license through Polar. */
export function BuyButton({ size = "lg", className }: { size?: keyof typeof sizes; className?: string }) {
  return (
    <a
      href={CHECKOUT_URL}
      className={cx(
        base,
        sizes[size],
        "bg-white/75 text-ink shadow-[inset_0_0_0_1px_rgba(23,21,31,0.12),0_1px_2px_rgba(23,21,31,0.06)] backdrop-blur-md hover:-translate-y-0.5 hover:bg-white hover:shadow-[inset_0_0_0_1px_rgba(23,21,31,0.14),0_10px_22px_-12px_rgba(23,21,31,0.3)]",
        className,
      )}
    >
      Buy for {PRICE}
    </a>
  );
}
