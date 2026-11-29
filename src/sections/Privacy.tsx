import { Section, Rail } from "../components/layout";
import { H2, H3, Lead } from "../components/typography";
import { Reveal } from "../components/Reveal";

export function Privacy() {
  return (
    <Section>
      <Rail>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div id="requirements" className="scroll-mt-20">
            <Reveal>
              <p className="mb-3 text-sm font-medium text-brand-content md:text-base">Requirements</p>
              <H2>Apple Silicon, macOS 26.</H2>
              <Lead className="mt-4">
                A Mac with Apple silicon running macOS 26 or later. Airflow installs a background helper; you approve it
                once in System Settings, under Login Items &amp; Extensions.
              </Lead>
            </Reveal>
          </div>
          <div id="privacy" className="scroll-mt-20">
            <Reveal delay={90}>
              <p className="mb-3 text-sm font-medium text-brand-content md:text-base">Privacy</p>
              <H2>No analytics. No telemetry.</H2>
              <Lead className="mt-4">
                The app contacts only two places. Polar, to activate a license: it sends the license key and your Mac’s
                model identifier. And this site, to check for updates. Nothing else leaves your Mac.
              </Lead>
              <H3 className="mt-8 text-xl! leading-7!">This site</H3>
              <p className="mt-1 text-muted-foreground">
                Sets no cookies, runs no trackers and loads nothing from other servers.
              </p>
            </Reveal>
          </div>
        </div>
      </Rail>
    </Section>
  );
}
