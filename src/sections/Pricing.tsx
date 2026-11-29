import { Check, Lock } from "lucide-react";
import { Container } from "../components/layout";
import { H2, H3 } from "../components/typography";
import { Reveal } from "../components/Reveal";
import { Wash } from "../components/Wash";
import { TrialButton, BuyButton } from "../components/Buttons";

const KEEPS = [
  "Temperatures and live readouts",
  "Auto: macOS runs the fans as it always did",
  "The menu bar app and airflowctl status",
];

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto w-full py-14 sm:py-16 xl:py-24">
      <Container>
        <div className="relative isolate overflow-hidden rounded-2xl px-4 py-16 text-center sm:px-8 sm:py-24">
          <Wash strong />
          <Reveal className="relative">
            <p className="mb-3 text-sm font-medium text-brand-content md:text-base">Pricing</p>
            <H2>$4.99, once.</H2>
            <p className="mx-auto mt-4 max-w-md text-base text-ink/65 xl:text-lg">
              7-day free trial. Then $4.99, once. One license covers every account on your Mac.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <TrialButton />
              <BuyButton />
            </div>
          </Reveal>
        </div>

        <div className="mx-auto mt-14 max-w-4xl sm:mt-16">
          <Reveal>
            <H3>What happens after the trial</H3>
            <p className="mt-2 text-muted-foreground xl:text-lg">
              Nothing is taken away or switched off behind your back. The fans simply go back to macOS.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Reveal className="rounded-2xl bg-muted p-6">
              <p className="flex items-center gap-2 font-display text-lg font-medium">
                <Check className="size-5 text-brand-content" aria-hidden="true" /> Keeps working
              </p>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground xl:text-base">
                {KEEPS.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={90} className="rounded-2xl bg-muted p-6">
              <p className="flex items-center gap-2 font-display text-lg font-medium">
                <Lock className="size-5 text-brand-content" aria-hidden="true" /> Needs a license
              </p>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground xl:text-base">
                <li>Fan control: presets, curves, fixed speeds, Full blast and the hotkeys</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
