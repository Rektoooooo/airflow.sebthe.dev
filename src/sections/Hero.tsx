import { Wash } from "../components/Wash";
import { Streamlines } from "../components/Streamlines";
import { CTA_ROW, TrialButton, BuyButton } from "../components/Buttons";
import { Shot } from "../components/Shot";
import { HERO_COLUMN } from "../components/Nav";
import { cx } from "../components/layout";
import { PRICE, TRIAL_DAYS } from "../lib/config";
import auto from "../assets/popover-auto.webp";
import auto2x from "../assets/popover-auto@2x.webp";
import auto3x from "../assets/popover-auto@3x.webp";
import blast from "../assets/popover-full-blast.webp";
import blast2x from "../assets/popover-full-blast@2x.webp";
import blast3x from "../assets/popover-full-blast@3x.webp";

function Popover({
  src,
  src2x,
  src3x,
  alt,
  height,
  delay,
  bob,
  className,
}: {
  src: string;
  src2x: string;
  src3x: string;
  alt: string;
  height: number;
  delay: number;
  bob: number;
  className?: string;
}) {
  return (
    <div
      className={cx("relative w-[47%] max-w-[288px] animate-rise", className)}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div style={{ animation: `hover-y 5.5s ease-in-out ${bob}s infinite alternate` }}>
        <Shot
          src={src}
          src2x={src2x}
          src3x={src3x}
          alt={alt}
          width={304}
          height={height}
          eager
          className="w-full rounded-[18px] shadow-[0_44px_80px_-34px_rgba(52,36,130,0.5),0_14px_32px_-18px_rgba(30,20,80,0.35)] ring-1 ring-white/70 sm:rounded-[22px]"
        />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <div id="top" data-qa="hero" className="p-2 pb-0 md:p-4 md:pb-0">
      <div className="relative isolate overflow-hidden rounded-[20px] shadow-[0_30px_80px_-44px_rgba(40,30,110,0.45)] ring-1 ring-ink/8 md:rounded-[28px]">
        <Wash variant="hero" grain />
        <Streamlines className="hero-stream" />

        <div
          className={cx(
            HERO_COLUMN,
            "relative grid items-center gap-x-10 gap-y-14 pt-28 pb-12 sm:pb-16 md:pt-32 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:pt-36 lg:pb-24",
          )}
        >
          <header className="max-w-[640px]">
            <a
              href="#requirements"
              style={{ animationDelay: "60ms" }}
              className="inline-flex h-8 animate-fade-up items-center gap-2 rounded-full border border-ink/14 bg-white/45 pr-3 pl-3.5 font-mono text-[12.5px] font-medium text-ink-2 backdrop-blur-md transition-colors hover:bg-white/75"
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-ok ring-4 ring-ok/18" />
              Apple Silicon · macOS 26
              <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5 text-ink/50">
                <path
                  d="m6 4 4 4-4 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <h1
              style={{ animationDelay: "140ms" }}
              className="mt-6 animate-fade-up display text-[40px] leading-[1.04] sm:text-[52px] lg:text-[50px] xl:text-[58px]"
            >
              Fan control for your Mac, built so it can’t lock you out.
            </h1>
            <p
              style={{ animationDelay: "220ms" }}
              className="mt-6 max-w-[34em] animate-fade-up text-[17px] leading-relaxed text-ink-2/85 sm:text-lg"
            >
              A menu bar app that sets your fans and checks that they really changed. Every run starts from Auto. If the
              helper stops, the fans go back to macOS; if the Mac runs hot, they go to full speed.
            </p>
            <div data-hero-cta style={{ animationDelay: "300ms" }} className={cx(CTA_ROW, "mt-8 animate-fade-up")}>
              <TrialButton />
              <BuyButton />
            </div>
            <p style={{ animationDelay: "360ms" }} className="mt-5 animate-fade-up text-[14px] text-ink/55">
              {TRIAL_DAYS}-day free trial, then {PRICE} once. One license works on up to 3 Macs.
            </p>
          </header>

          {/* Side by side with a small gap, so neither popover hides the other's readouts. */}
          <div className="relative mx-auto flex w-full max-w-[520px] items-start justify-center gap-[4%] lg:max-w-[600px]">
            <Popover
              src={auto}
              src2x={auto2x}
              src3x={auto3x}
              height={593}
              alt="Airflow’s menu bar popover on Auto: both fans off and resting while cool, with live temperatures"
              delay={420}
              bob={0}
              // Two popovers would shrink to half size on phones; there only the Full blast one shows, larger.
              className="z-10 mt-20 max-sm:hidden"
            />
            <Popover
              src={blast}
              src2x={blast2x}
              src3x={blast3x}
              height={594}
              alt="The popover in dark mode on Full blast: both fans spinning up, and a toast saying Full blast · confirmed"
              delay={540}
              bob={-2.75}
              className="max-sm:w-[84%]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
