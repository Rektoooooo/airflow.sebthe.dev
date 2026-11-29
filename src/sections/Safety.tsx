import { Section, Rail } from "../components/layout";
import { H2, Lead } from "../components/typography";
import { Reveal } from "../components/Reveal";

const ITEMS = [
  {
    title: "Always starts from Auto",
    body: "Every run begins by handing all fans to macOS, then applies your saved preset.",
  },
  {
    title: "Clamped targets",
    body: "Manual speeds stay inside each fan’s own minimum and maximum. Nothing ever writes 0 RPM.",
  },
  {
    title: "Back to Auto on sleep",
    body: "Fans return to macOS when the Mac sleeps, and your preset is re-applied after wake.",
  },
  {
    title: "Back to Auto when the helper stops",
    body: "Quit, crash or shutdown: fans go back to macOS. So they do after three failed reads in a row.",
  },
  {
    title: "Checked every 2 seconds",
    body: "Writes are read back and retried. If the firmware or another app changes a fan, Airflow re-applies your setting and tells you.",
  },
  {
    title: "Signed callers only",
    body: "Only Airflow binaries signed by the same developer team can talk to the helper.",
  },
];

export function Safety() {
  return (
    <Section id="safety">
      <Rail>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Reveal>
            <p className="mb-3 text-sm font-medium text-brand-content md:text-base">Safety</p>
            <H2>A failsafe at 95 °C.</H2>
            <Lead className="mt-4">
              If the hottest CPU or GPU core stays at 95 °C or above for 3 seconds while a fan is held below its
              maximum, those fans go back to macOS until everything is under 85 °C. Both numbers are adjustable. It
              never slows a fan that is already at full speed.
            </Lead>
            <p className="mt-8 font-display text-7xl leading-none font-[450] tracking-display text-ink tabular-nums xl:text-8xl">
              95<span className="text-muted-foreground/60"> °C</span>
            </p>
          </Reveal>
          <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {ITEMS.map((item, i) => (
              <li key={item.title}>
                <Reveal delay={(i % 2) * 80}>
                  <h3 className="border-t border-black/8 pt-4 font-display text-lg font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground xl:text-base">{item.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Rail>
    </Section>
  );
}
