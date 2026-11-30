import type { ReactNode } from "react";
import { TriangleAlert } from "lucide-react";
import { Band, Rail, cx } from "../components/layout";
import { H2, Kbd, Lead, Status } from "../components/typography";
import { Reveal } from "../components/Reveal";
import { Wash } from "../components/Wash";
import { Shot } from "../components/Shot";
import { GlyphTile } from "../components/GlyphTile";
import { ToastDemo } from "../components/ToastDemo";
import presets from "../assets/presets.webp";
import presets2x from "../assets/presets@2x.webp";
import presets3x from "../assets/presets@3x.webp";
import sensors from "../assets/sensors.webp";
import sensors2x from "../assets/sensors@2x.webp";
import sensors3x from "../assets/sensors@3x.webp";
import strip from "../assets/fan-strip.webp";
import strip2x from "../assets/fan-strip@2x.webp";
import strip3x from "../assets/fan-strip@3x.webp";

/** Ink title, then muted text: the family's card caption. */
function Caption({ title, children }: { title: string; children: ReactNode }) {
  return (
    <p className="px-1 pt-5 text-[16px] leading-relaxed text-muted-foreground xl:text-[17px]">
      <span className="font-semibold text-ink">{title}</span> {children}
    </p>
  );
}

/** A settings screenshot peeking into a tinted box from its top-left corner, like a window behind glass. */
function WindowCard({
  title,
  children,
  art,
  variant,
  index,
}: {
  title: string;
  children: ReactNode;
  art: { src: string; src2x: string; src3x: string; alt: string };
  variant: "lavender" | "midnight";
  index: number;
}) {
  return (
    <Reveal delay={index * 90}>
      <div className="relative h-[300px] overflow-hidden rounded-[22px] ring-1 ring-ink/6 sm:h-[380px] xl:h-[420px]">
        <Wash variant={variant} />
        <Shot
          {...art}
          width={672}
          height={507}
          className={cx(
            "absolute top-6 left-6 w-[150%] max-w-none rounded-[14px] sm:top-9 sm:left-9 sm:w-[600px] lg:w-[540px] xl:w-[620px]",
            variant === "midnight"
              ? "shadow-[0_30px_60px_-24px_rgba(0,0,0,0.7)] ring-1 ring-white/10"
              : "shadow-[0_30px_60px_-28px_rgba(60,40,140,0.45)] ring-1 ring-white/80",
          )}
        />
      </div>
      <Caption title={title}>{children}</Caption>
    </Reveal>
  );
}

const ROWS: { title: string; body: ReactNode; artifact: ReactNode }[] = [
  {
    title: "Applying, then Confirmed",
    body: "A change says Applying until the fans report the new mode and target. If it fails, Airflow says exactly what failed.",
    artifact: <ToastDemo />,
  },
  {
    title: "Warnings that name the cause",
    body: "Another fan app running in any account, a fan changed behind Airflow’s back, a fan that stops responding, or the failsafe stepping in.",
    artifact: <GlyphTile icon={TriangleAlert} tint="coral" />,
  },
  {
    title: "Hotkeys and Shortcuts",
    body: "Toggle Full blast from anywhere, or send the fans back to Auto. Shortcuts actions set a preset, go to Full blast, return to Auto and read fan speeds.",
    artifact: (
      <span className="flex gap-1.5" aria-label="Option Command F">
        <Kbd>⌥</Kbd>
        <Kbd>⌘</Kbd>
        <Kbd>F</Kbd>
      </span>
    ),
  },
  {
    title: "airflowctl",
    body: "A command-line client for scripts and the terminal: status, max, auto, set, curve, apply, and a live watch.",
    artifact: (
      <code className="inline-flex h-10 items-center rounded-[12px] bg-midnight px-3.5 font-mono text-[13.5px] text-white/90 shadow-[0_10px_22px_-12px_rgba(23,21,31,0.6)]">
        <span className="mr-2 text-white/40">$</span>airflowctl watch
      </code>
    ),
  },
];

export function Features() {
  return (
    <Band id="features" data-qa="features" aria-labelledby="features-title">
      <Rail>
        <Reveal className="max-w-3xl">
          <Status detail="in the menu bar">Features</Status>
          <H2 id="features-title" className="mt-6">
            Set it, and see that it took.
          </H2>
          <Lead className="mt-5 max-w-2xl">
            Presets, curves and live readouts in one popover, and every change checked against what the fans actually
            do.
          </Lead>
        </Reveal>

        <div className="mt-14 grid gap-x-6 gap-y-12 lg:grid-cols-2">
          <WindowCard
            title="Presets and curves."
            art={{
              src: presets,
              src2x: presets2x,
              src3x: presets3x,
              alt: "Airflow’s Presets settings: Auto, Full blast, Quiet and Gaming, with Quiet set to a curve on CPU",
            }}
            variant="lavender"
            index={0}
          >
            Auto, Full blast, or your own. Per fan: Auto, Maximum, a fixed speed, or a curve that follows CPU, GPU, the
            hottest sensor or any single one. You drag the points on a chart.
          </WindowCard>
          <WindowCard
            title="Every temperature, live."
            art={{
              src: sensors,
              src2x: sensors2x,
              src3x: sensors3x,
              alt: "Airflow’s Sensors settings in dark mode: CPU, GPU and hottest, then each core, with sparklines",
            }}
            variant="midnight"
            index={1}
          >
            Speed for each fan, and CPU, GPU, SSD, memory and battery temperatures with five-minute sparklines.
          </WindowCard>
        </div>

        <Reveal className="mt-12">
          <div className="relative overflow-hidden rounded-[22px] ring-1 ring-ink/6">
            <Wash variant="periwinkle" />
            {/* Never narrower than 600 px (0.82x, labels above 9 px): on phones it swipes sideways instead. */}
            <div
              tabIndex={0}
              role="region"
              aria-label="Fan speeds, menu bar icons and themes"
              className="relative [scrollbar-width:none] overflow-x-auto px-4 py-8 sm:px-10 sm:py-14 [&::-webkit-scrollbar]:hidden"
            >
              <div className="mx-auto w-full max-w-[732px] min-w-[600px]">
                <Shot
                  src={strip}
                  src2x={strip2x}
                  src3x={strip3x}
                  width={732}
                  height={250}
                  alt="The fan drawn at off, 1 520, 2 680 and 4 296 rpm, the menu bar icon’s four states, and four themes: Lavender, Mint, Midnight and Ember"
                  className="w-full rounded-[14px]"
                />
              </div>
            </div>
          </div>
          <Caption title="Fans that turn at their real speed.">
            The fans in the popover spin as fast as the real ones report. The menu bar icon stays plain and only shows a
            badge for real failures. Ten themes, light and dark.
          </Caption>
        </Reveal>

        <ul className="mt-16 border-t border-ink/8">
          {ROWS.map((row, i) => (
            <li key={row.title} className="border-b border-ink/8">
              <Reveal
                delay={(i % 2) * 60}
                className="grid gap-x-10 gap-y-4 py-7 md:grid-cols-[minmax(0,1fr)_minmax(230px,auto)] md:items-center md:py-8"
              >
                <div className="grid gap-x-10 gap-y-2 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.25fr)] lg:items-center">
                  <h3 className="display text-[20px] leading-tight font-[600] xl:text-[22px]">{row.title}</h3>
                  <p className="text-[16px] leading-relaxed text-muted-foreground">{row.body}</p>
                </div>
                <div className="flex md:justify-end">{row.artifact}</div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Rail>
    </Band>
  );
}
