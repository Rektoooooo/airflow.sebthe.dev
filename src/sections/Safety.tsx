import { Band, Rail, cx } from "../components/layout";
import { H2, Lead, Status } from "../components/typography";
import { Reveal } from "../components/Reveal";
import { useInView, usePrefersReducedMotion } from "../lib/motion";

const RULES = [
  {
    title: "Every run starts from Auto",
    body: "The helper first hands all fans to macOS, then applies your saved preset.",
  },
  {
    title: "Never 0 rpm",
    body: "Manual speeds stay inside each fan’s own minimum and maximum. Nothing ever writes 0 rpm.",
  },
  {
    title: "Auto while the Mac sleeps",
    body: "The fans go back to macOS on sleep, and your preset returns after wake.",
  },
  {
    title: "Auto when the helper stops",
    body: "If the helper is stopped, or three fan-controller reads fail in a row, the fans go back to macOS.",
  },
  {
    title: "Checked every 2 seconds",
    body: "Writes are read back and retried. If the firmware or another app changes a fan, Airflow puts your setting back and tells you.",
  },
  {
    title: "Signed callers only",
    body: "Only Airflow binaries signed by the same developer can talk to the helper.",
  },
];

// The gauge runs from 60 to 110 °C, like the Overheat failsafe card in the app.
const pct = (c: number) => `${((c - 60) / 50) * 100}%`;

function FailsafeGauge() {
  const [ref, seen] = useInView<HTMLDivElement>({ threshold: 0.5 });
  const reduced = usePrefersReducedMotion();
  const filled = seen || reduced;
  return (
    <div
      ref={ref}
      className="rounded-[22px] bg-white p-6 shadow-[0_1px_2px_rgba(23,21,31,0.05),0_30px_60px_-36px_rgba(60,40,140,0.45)] ring-1 ring-ink/8 sm:p-8"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <p className="font-semibold">Overheat failsafe</p>
        <p className="font-mono text-[12.5px] text-muted-foreground">hottest CPU or GPU core</p>
      </div>
      <p className="mt-5 readout text-[64px] leading-none sm:text-[84px]">
        95<span className="ml-1 text-[0.5em] text-muted-foreground">°C</span>
      </p>

      <div
        className="relative mt-16 mb-9"
        role="img"
        aria-label="Fans go to full speed at 95 °C and your setting resumes under 85 °C, on a scale from 60 to 110 °C"
      >
        <div className="h-2.5 overflow-hidden rounded-full bg-ink/7">
          <div
            className="h-full rounded-full bg-linear-to-r from-peach via-coral to-hot transition-[width] duration-[1600ms] ease-out-soft"
            style={{ width: filled ? pct(95) : "0%" }}
          />
        </div>
        {/* The two labels open away from each other, so they never collide on a narrow card. */}
        {[
          { c: 85, word: "Resume", side: "right-1.5 text-right" },
          { c: 95, word: "To macOS", side: "left-1.5" },
        ].map((m) => (
          <div key={m.c} className="absolute -top-7 -bottom-1.5" style={{ left: pct(m.c) }}>
            <span className="absolute top-0 bottom-0 -ml-px w-0.5 rounded-full bg-ink" />
            <p
              className={cx(
                "absolute top-0 font-mono text-[12px] leading-4 font-medium whitespace-nowrap text-ink-2",
                m.side,
              )}
            >
              <span className="max-sm:hidden">{m.word} </span>
              {m.c} °C
            </p>
          </div>
        ))}
        <div className="absolute inset-x-0 top-full mt-3 flex justify-between font-mono text-[12px] text-muted-foreground">
          <span>60 °C</span>
          <span>110 °C</span>
        </div>
      </div>

      <p className="text-[15.5px] leading-relaxed text-muted-foreground">
        If the hottest core stays at 95 °C or above for 3 seconds while a fan is held below its maximum, those fans run
        at full speed until everything is under 85 °C. Both numbers are adjustable, and you can switch it on for Auto
        too. It never slows a fan that is already at full speed.
      </p>
    </div>
  );
}

export function Safety() {
  return (
    <Band id="safety" data-qa="safety" aria-labelledby="safety-title" className="bg-mist/70">
      <Rail className="grid gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <Reveal>
            <Status tone="hot" detail="failsafe at 95 °C">
              Safety
            </Status>
            <H2 id="safety-title" className="mt-6">
              Built so it can’t lock you out.
            </H2>
            <Lead className="mt-5 max-w-xl">
              When the Mac sleeps or the helper stops, the fans go back to macOS, which runs them as it always has. When
              the Mac runs hot, they go to full speed.
            </Lead>
          </Reveal>
          <Reveal delay={100} className="mt-10">
            <FailsafeGauge />
          </Reveal>
        </div>

        <ol className="self-center border-t border-ink/8">
          {RULES.map((rule, i) => (
            <li key={rule.title} className="border-b border-ink/8">
              <Reveal delay={i * 50} className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 py-5">
                <span className="pt-1 font-mono text-[12.5px] text-muted-foreground tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="display text-[18px] leading-snug font-[600]">{rule.title}</h3>
                  <p className="mt-1 text-[15.5px] leading-relaxed text-muted-foreground">{rule.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Rail>
    </Band>
  );
}
