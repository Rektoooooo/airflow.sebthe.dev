import { Fragment } from "react";
import { Container } from "../components/layout";
import { Reveal } from "../components/Reveal";
import { Wash } from "../components/Wash";
import { Streamlines } from "../components/Streamlines";
import { BuyButton, CTA_ROW, TrialButton } from "../components/Buttons";
import { Logo } from "../components/Logo";
import { LINKS } from "../components/Nav";
import { PRICE, TRIAL_DAYS } from "../lib/config";
import icon128 from "../assets/icon-128.webp";
import icon224 from "../assets/icon-224.webp";

export function Closing() {
  return (
    <section data-qa="closing" aria-labelledby="closing-title" className="pt-16 sm:pt-20 xl:pt-28">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[28px] px-5 pt-16 pb-24 text-center ring-1 ring-ink/6 sm:px-8 sm:pt-20 sm:pb-32 xl:pt-24 xl:pb-40">
            <Wash variant="banner" grain className="-z-10" />
            <Streamlines variant="banner" className="-z-10" />
            <img
              src={icon128}
              srcSet={`${icon128} 1x, ${icon224} 2x`}
              alt=""
              width={112}
              height={112}
              loading="lazy"
              className="mx-auto size-[112px] drop-shadow-[0_18px_30px_rgba(60,40,140,0.3)]"
            />
            <h2 id="closing-title" className="mt-6 display text-[40px] leading-[1.04] sm:text-[52px] xl:text-[64px]">
              Your fans, under control.
            </h2>
            <div className={`${CTA_ROW} mx-auto mt-9 max-w-sm sm:max-w-none sm:justify-center`}>
              <TrialButton />
              <BuyButton />
            </div>
            <p className="mt-5 font-mono text-[12.5px] text-ink/55">
              {[`${TRIAL_DAYS}-day free trial`, `${PRICE} once`, "Apple Silicon", "macOS 26 or later"].map(
                // Lines may break only between the parts, never inside one.
                (part, i) => (
                  <Fragment key={part}>
                    {i > 0 && " · "}
                    <span className="whitespace-nowrap">{part}</span>
                  </Fragment>
                ),
              )}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function Footer() {
  return (
    <footer data-qa="footer" className="pt-14 pb-12 sm:pt-16">
      <Container>
        <div className="flex flex-col gap-8 border-t border-ink/8 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
            <Logo />
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium text-ink-2">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="decoration-ink/30 decoration-dotted underline-offset-4 hover:underline">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="font-mono text-[12.5px] leading-6 text-muted-foreground md:text-right">
            <p>© 2026 Sebastián Kučera</p>
            <p>
              <a
                href="https://x.com/Rektoooooo"
                target="_blank"
                rel="noopener"
                className="decoration-ink/30 decoration-dotted underline-offset-4 hover:underline"
              >
                @Rektoooooo on X
              </a>
            </p>
            <p>Payments handled by Polar</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
