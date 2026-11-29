import { CheckCheck, Gauge, Keyboard, Spline, SquareTerminal, TriangleAlert } from "lucide-react";
import { Section, Rail } from "../components/layout";
import { H2, Lead, Kbd } from "../components/typography";
import { Reveal } from "../components/Reveal";
import { GlyphTile, TINTS } from "../components/GlyphTile";
import { Shot } from "../components/Shot";
import menubar from "../assets/3-fan-animation-and-menu-bar.webp";
import presets from "../assets/7-settings-presets.webp";
import sensors from "../assets/8-settings-sensors-dark.webp";
import helper from "../assets/9-settings-helper.webp";
import welcome from "../assets/4-onboarding-welcome.webp";

type Feature = { icon: typeof Gauge; tint: keyof typeof TINTS; title: string; body: React.ReactNode };

const FEATURES: Feature[] = [
  {
    icon: Spline,
    tint: "violet",
    title: "Presets and curves",
    body: "Auto, Full blast, or your own. Per fan: Auto, Maximum, a fixed RPM, or a curve that follows CPU, GPU, the hottest sensor or any single one. Drag the points on a chart.",
  },
  {
    icon: CheckCheck,
    tint: "blue",
    title: "Applying… then Confirmed",
    body: "A change says Applying until the fans report the new mode and target, then Confirmed. If it fails, Airflow says exactly what failed.",
  },
  {
    icon: Gauge,
    tint: "peach",
    title: "Live readouts",
    body: "RPM for each fan, and CPU, GPU, SSD, memory and battery temperatures with five-minute sparklines.",
  },
  {
    icon: TriangleAlert,
    tint: "pink",
    title: "Warnings that name the cause",
    body: "Another fan app running in any account, a fan changed behind Airflow’s back, a fan that stops responding, or the failsafe stepping in.",
  },
  {
    icon: Keyboard,
    tint: "violet",
    title: "Hotkeys and Shortcuts",
    body: (
      <>
        Toggle Full blast with <Kbd>⌥</Kbd> <Kbd>⌘</Kbd> <Kbd>F</Kbd>, or send fans back to Auto. Shortcuts actions set
        a preset, go to full blast, return to Auto and read fan speeds.
      </>
    ),
  },
  {
    icon: SquareTerminal,
    tint: "blue",
    title: "airflowctl",
    body: "A command-line client for scripts and terminals: status, max, auto, set, curve, apply and a live watch.",
  },
];

export function Features() {
  return (
    <Section id="features">
      <Rail>
        <Reveal>
          <p className="mb-3 text-sm font-medium text-brand-content md:text-base">Features</p>
          <H2>Set it, and see that it took.</H2>
          <Lead className="mt-4 max-w-2xl">
            One root helper owns the fans and keeps a single state for the whole Mac. The menu bar app in each account
            is a remote control for it, so switching users never strands your settings.
          </Lead>
        </Reveal>

        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <li key={f.title}>
              <Reveal delay={(i % 3) * 80}>
                <GlyphTile icon={f.icon} tint={f.tint} />
                <h3 className="mt-4 font-display text-lg font-medium text-ink">{f.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground xl:text-base">{f.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-16 space-y-6 md:mt-20">
          <Reveal>
            <figure>
              <Shot
                src={menubar}
                alt="Airflow’s spinning 3D fan animation next to the menu bar icon"
                width={1464}
                height={500}
                className="rounded-2xl ring-1 ring-black/8"
              />
              <figcaption className="px-1 pt-3 text-sm text-muted-foreground">
                The fans in the popover spin at their real speed. The menu bar icon only shows a badge for real
                failures.
              </figcaption>
            </figure>
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <figure>
                <Shot
                  src={presets}
                  alt="Airflow settings, Presets tab: Auto, Full blast, Quiet and Gaming, with the Quiet preset on a CPU curve"
                  width={1640}
                  height={1200}
                  className="rounded-2xl ring-1 ring-black/8"
                />
                <figcaption className="px-1 pt-3 text-sm text-muted-foreground">Presets, per fan.</figcaption>
              </figure>
            </Reveal>
            <Reveal delay={90}>
              <figure>
                <Shot
                  src={sensors}
                  alt="Airflow settings, Sensors tab in dark mode, listing temperature groups"
                  width={1640}
                  height={1200}
                  className="rounded-2xl ring-1 ring-black/8"
                />
                <figcaption className="px-1 pt-3 text-sm text-muted-foreground">
                  Every sensor, in dark or light.
                </figcaption>
              </figure>
            </Reveal>
            <Reveal>
              <figure>
                <Shot
                  src={helper}
                  alt="Airflow settings, Helper tab showing the background helper’s status"
                  width={1640}
                  height={1200}
                  className="rounded-2xl ring-1 ring-black/8"
                />
                <figcaption className="px-1 pt-3 text-sm text-muted-foreground">
                  The helper, and what it is doing right now.
                </figcaption>
              </figure>
            </Reveal>
            <Reveal delay={90}>
              <figure>
                <Shot
                  src={welcome}
                  alt="Airflow’s welcome screen on first launch"
                  width={1120}
                  height={920}
                  className="rounded-2xl ring-1 ring-black/8"
                />
                <figcaption className="px-1 pt-3 text-sm text-muted-foreground">
                  First launch: you approve the helper once in System Settings.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </Rail>
    </Section>
  );
}
