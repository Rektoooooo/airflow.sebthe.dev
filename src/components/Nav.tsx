import { Logo } from "./Logo";
import { BuyButton } from "./Buttons";

const LINKS = [
  { label: "Features", href: "#features" },
  { label: "Safety", href: "#safety" },
  { label: "Pricing", href: "#pricing" },
  { label: "Privacy", href: "#privacy" },
];

export function Nav() {
  return (
    <nav aria-label="Main" className="relative z-30 flex h-14 items-center justify-between px-4 font-display sm:px-5">
      <Logo />
      <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
        {LINKS.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="flex h-9 items-center text-sm font-medium transition-colors hover:text-ink/60">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <BuyButton size="sm" />
    </nav>
  );
}
