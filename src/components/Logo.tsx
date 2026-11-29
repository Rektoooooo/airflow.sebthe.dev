import icon64 from "../assets/icon-64.webp";
import icon128 from "../assets/icon-128.webp";
import { cx } from "./layout";

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#top"
      className={cx("group flex items-center gap-2 select-none", className)}
      aria-label="Airflow, back to top"
    >
      <img
        src={icon64}
        srcSet={`${icon64} 1x, ${icon128} 2x`}
        alt=""
        width={34}
        height={34}
        className="-m-0.5 size-[34px] transition-transform duration-300 ease-out-soft group-hover:-rotate-6"
      />
      <span className="display text-[21px] leading-none font-[640]">Airflow</span>
    </a>
  );
}
