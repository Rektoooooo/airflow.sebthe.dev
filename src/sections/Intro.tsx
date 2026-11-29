import { Band, Rail } from "../components/layout";
import { Reveal } from "../components/Reveal";
import { Status } from "../components/typography";

export function Intro() {
  return (
    <Band data-qa="intro" aria-label="Why Airflow">
      <Rail className="grid gap-x-16 gap-y-8 lg:grid-cols-[220px_minmax(0,1fr)]">
        <Reveal>
          <Status detail="one helper">Why Airflow</Status>
        </Reveal>
        <div className="space-y-8 display text-[23px] leading-[1.32] font-[540] text-[#7d798c] sm:text-[27px] xl:text-[32px]">
          <Reveal delay={80}>
            <p>
              <span className="text-ink">One helper runs the fans for the whole Mac.</span> The menu bar app in each
              account is a remote control for it, so switching accounts never strands your settings.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <p>
              <span className="text-ink">Every change is checked against the fans themselves.</span> Airflow says
              Applying until they report the new mode and target, then Confirmed. If something fails, it tells you
              exactly what.
            </p>
          </Reveal>
        </div>
      </Rail>
    </Band>
  );
}
