import { Nav } from "../components/Nav";
import { Wash } from "../components/Wash";
import { TrialButton, BuyButton } from "../components/Buttons";
import { Shot } from "../components/Shot";
import light from "../assets/1-popover-auto.webp";
import dark from "../assets/2-popover-full-blast-dark.webp";

export function Hero() {
  return (
    <div id="top" className="p-2 pb-0 md:p-4 md:pb-0">
      <div className="relative overflow-hidden rounded-xl bg-muted shadow-xl md:rounded-2xl lg:rounded-3xl">
        <Wash strong />
        <Nav />
        <header className="relative z-10 px-6 pt-14 pb-10 text-center max-sm:text-left sm:pt-16 md:pt-20">
          <p
            style={{ animationDelay: "80ms" }}
            className="mb-4 inline-flex h-6 animate-fade-up items-center rounded-full border border-ink/20 px-2.5 font-display text-xs font-[550] tracking-[0.01em] text-ink/70"
          >
            For Apple Silicon Macs
          </p>
          <h1
            style={{ animationDelay: "160ms" }}
            className="animate-fade-up font-display text-4xl leading-10 font-[450] tracking-display text-ink md:text-[44px] md:leading-12 xl:text-5xl xl:leading-13"
          >
            Fan control for your Mac,
            <br className="max-sm:hidden" /> built so it can’t lock you out.
          </h1>
          <p
            style={{ animationDelay: "220ms" }}
            className="mx-auto mt-5 max-w-xl animate-fade-up text-base text-ink/65 xl:text-lg"
          >
            A menu bar app that sets your fans and confirms they actually changed. Every run starts from Auto, and macOS
            takes the fans back if anything goes wrong.
          </p>
          <div
            style={{ animationDelay: "280ms" }}
            className="mt-8 flex animate-fade-up flex-wrap gap-3 sm:justify-center"
          >
            <TrialButton />
            <BuyButton />
          </div>
          <p style={{ animationDelay: "320ms" }} className="mt-4 animate-fade-up text-sm text-ink/55">
            7-day free trial. Then $4.99, once. One license covers every account on your Mac.
          </p>
        </header>
        <div
          style={{ animationDelay: "420ms" }}
          className="relative z-10 mx-auto flex h-72 max-w-3xl animate-rise items-start justify-center gap-4 overflow-hidden px-6 sm:h-96 sm:gap-8"
        >
          <Shot
            src={light}
            alt="Airflow’s menu bar popover in Auto: both fans resting, CPU at 62 °C, GPU at 49 °C"
            width={608}
            height={1186}
            eager
            className="max-w-[300px] min-w-0 flex-1 basis-0 rounded-t-3xl shadow-[0_20px_50px_-12px_rgba(60,40,120,0.35)] ring-1 ring-black/8"
          />
          <Shot
            src={dark}
            alt="The popover in dark mode on Full blast, both fans spinning"
            width={608}
            height={1188}
            eager
            className="mt-10 max-w-[300px] min-w-0 flex-1 basis-0 rounded-t-3xl shadow-[0_20px_50px_-12px_rgba(60,40,120,0.35)] ring-1 ring-black/8"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 z-20 rounded-xl shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)] md:rounded-2xl lg:rounded-3xl" />
      </div>
    </div>
  );
}
