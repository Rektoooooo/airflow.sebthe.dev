import icon from "../assets/icon.png";
import { cx } from "./layout";

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={cx("group flex items-center gap-2 select-none", className)} aria-label="Airflow home">
      <img
        src={icon}
        alt=""
        width={28}
        height={28}
        className="size-7 transition-transform duration-300 group-hover:-rotate-6"
      />
      <span className="font-display text-[23px] leading-none font-[550] tracking-[-0.02em]">Airflow</span>
    </a>
  );
}
