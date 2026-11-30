import type { ReactNode } from "react";
import { Band, Rail } from "../components/layout";
import { Status } from "../components/typography";
import { Reveal } from "../components/Reveal";
import { Shot } from "../components/Shot";
import { Wash } from "../components/Wash";
import helper from "../assets/helper.webp";
import helper2x from "../assets/helper@2x.webp";
import helper3x from "../assets/helper@3x.webp";

/** Label on the left, the fact on the right, ruled like a settings group. */
function Facts({ rows }: { rows: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="mt-8 border-t border-ink/8">
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid gap-x-6 gap-y-1 border-b border-ink/8 py-4 sm:grid-cols-[150px_minmax(0,1fr)]"
        >
          <dt className="font-mono text-[13px] leading-6 font-medium text-muted-foreground">{row.label}</dt>
          <dd className="text-[16px] leading-relaxed text-ink-2">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Title({ children, id }: { children: ReactNode; id: string }) {
  return (
    <h2 id={id} className="mt-6 display text-[30px] leading-[1.08] sm:text-[36px]">
      {children}
    </h2>
  );
}

export function FactsSection() {
  return (
    <Band data-qa="facts" aria-label="Requirements and privacy">
      <Rail className="grid gap-x-16 gap-y-20 lg:grid-cols-2">
        <section id="requirements" aria-labelledby="requirements-title" className="scroll-mt-24">
          <Reveal>
            <Status tone="ok">Requirements</Status>
            <Title id="requirements-title">What you need.</Title>
            <Facts
              rows={[
                { label: "Mac", value: "A Mac with Apple Silicon." },
                { label: "macOS", value: "macOS 26 or later." },
                {
                  label: "Helper",
                  value: (
                    <>
                      A small background helper turns the fans. You approve it once in System Settings, under{" "}
                      <span className="font-medium text-ink">Login Items &amp; Extensions</span>.
                    </>
                  ),
                },
                {
                  label: "License",
                  value:
                    "Works on up to 3 Macs, for every account on each. You can free a Mac yourself in Polar’s customer portal.",
                },
              ]}
            />
          </Reveal>
          <Reveal delay={80} className="mt-8">
            {/* Peeks in at 0.83x and is cropped by the box, so its UI text stays above 10 px. */}
            <div className="relative h-[230px] overflow-hidden rounded-[20px] ring-1 ring-ink/6 sm:h-[280px]">
              <Wash variant="periwinkle" />
              <Shot
                src={helper}
                src2x={helper2x}
                src3x={helper3x}
                width={672}
                height={381}
                alt="Airflow’s Helper settings: helper running as root, 2 fans, registration enabled"
                className="absolute top-6 left-6 w-[560px] max-w-none rounded-[12px] shadow-[0_24px_50px_-26px_rgba(60,40,140,0.45)] ring-1 ring-white/80 sm:top-7 sm:left-7"
              />
            </div>
          </Reveal>
        </section>

        <section id="privacy" aria-labelledby="privacy-title" className="scroll-mt-24">
          <Reveal>
            <Status>Privacy</Status>
            <Title id="privacy-title">Nothing to track.</Title>
            <p className="mt-5 text-[17px] leading-relaxed text-muted-foreground">
              No analytics and no telemetry. The app contacts two places, for one reason each:
            </p>
            <Facts
              rows={[
                {
                  label: "Polar",
                  value: "To activate a license. Airflow sends the key and your Mac’s model identifier.",
                },
                { label: "airflow.sebthe.dev", value: "To check for updates." },
              ]}
            />
          </Reveal>
          <Reveal delay={80} className="mt-8">
            <div className="rounded-[20px] bg-mist p-6 ring-1 ring-ink/6 sm:p-7">
              <p className="font-semibold text-ink">And this website</p>
              <p className="mt-1.5 text-[16px] leading-relaxed text-muted-foreground">
                It sets no cookies, runs no trackers and loads nothing from other servers. The fonts and images come
                from airflow.sebthe.dev itself.
              </p>
            </div>
          </Reveal>
        </section>
      </Rail>
    </Band>
  );
}
