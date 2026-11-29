import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { BuyButton, CTA_ROW, TrialButton } from "./Buttons";
import { cx } from "./layout";

export const LINKS = [
  { label: "Features", href: "#features" },
  { label: "Safety", href: "#safety" },
  { label: "Pricing", href: "#pricing" },
  { label: "Privacy", href: "#privacy" },
];

/** The column the nav and the hero share, so the logo and the headline start on the same line. */
export const HERO_COLUMN = "mx-auto w-full max-w-[1240px] px-7 sm:px-10 md:px-12 xl:px-8";

/**
 * Sits over the top of the hero frame, transparent; once the page scrolls it turns to frosted glass with a
 * hairline, and stays at the top.
 */
export function Nav() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cx(
        "sticky top-0 z-50 -mb-16 h-16 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        stuck || open
          ? "border-ink/7 bg-white/80 backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-transparent",
      )}
    >
      <nav aria-label="Main" className={cx(HERO_COLUMN, "relative flex h-full items-center justify-between md:mt-1")}>
        <Logo />
        <ul className="absolute top-1/2 left-1/2 hidden -translate-1/2 items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="flex h-9 items-center rounded-[11px] px-3.5 text-[15px] font-medium text-ink-2 transition-colors hover:bg-ink/6 hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <TrialButton size="sm" label="Download" className="max-sm:hidden" />
          <button
            ref={button}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((o) => !o)}
            className="-mr-1.5 flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/6 lg:hidden"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
              <path
                d={open ? "M6 6l12 12M18 6 6 18" : "M4 9h16M4 15h16"}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </nav>
      {open && (
        <div
          id="menu"
          className="absolute inset-x-3 top-[calc(100%+6px)] animate-fade-up rounded-[22px] border border-ink/10 bg-white p-2 shadow-[0_24px_50px_-20px_rgba(40,30,90,0.35)] [animation-duration:0.25s] lg:hidden"
          onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="block rounded-[14px] px-4 py-3 display text-[20px] font-[600] hover:bg-ink/5"
            >
              {l.label}
            </a>
          ))}
          <div className={cx(CTA_ROW, "p-2 pt-3")}>
            <TrialButton />
            <BuyButton />
          </div>
        </div>
      )}
    </header>
  );
}
