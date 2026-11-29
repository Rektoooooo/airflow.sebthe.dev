import { Check, Lock } from "lucide-react";
import { Band, Rail } from "../components/layout";
import { H2, Status } from "../components/typography";
import { Reveal } from "../components/Reveal";
import { Wash } from "../components/Wash";
import { BuyButton, CTA_ROW, TrialButton } from "../components/Buttons";
import { PRICE, TRIAL_DAYS } from "../lib/config";

const KEEPS = ["Temperatures", "Live readouts", "Auto, where macOS runs the fans"];
const NEEDS = ["Presets", "Curves", "Fixed speeds", "Full blast and its hotkey"];

function List({ items, icon }: { items: string[]; icon: "keep" | "lock" }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-[16px] leading-snug text-ink-2">
          <span
            aria-hidden="true"
            className={
              icon === "keep"
                ? "mt-px flex size-5 shrink-0 items-center justify-center rounded-full bg-ok/14 text-ok"
                : "mt-px flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/14 text-brand-content"
            }
          >
            {icon === "keep" ? (
              <Check className="size-3" strokeWidth={3} />
            ) : (
              <Lock className="size-2.5" strokeWidth={3} />
            )}
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Pricing() {
  return (
    <Band id="pricing" data-qa="pricing" aria-labelledby="pricing-title">
      <Rail>
        <Reveal>
          <div className="grid overflow-hidden rounded-[28px] ring-1 ring-ink/8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <div className="relative isolate px-6 py-10 sm:px-10 sm:py-14 xl:px-14">
              <Wash variant="lavender" grain className="-z-10" />
              <Status detail="sold through Polar">Pricing</Status>
              <H2 id="pricing-title" className="mt-6">
                Try it for a week. Then pay once.
              </H2>
              <p className="mt-8 flex items-baseline gap-3 readout text-[76px] leading-none sm:text-[96px]">
                {PRICE}
                <span className="font-sans text-[17px] font-medium tracking-normal text-muted-foreground [font-stretch:100%]">
                  once
                </span>
              </p>
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-ink-2/85">
                Use everything free for {TRIAL_DAYS} days. Then buy a license through Polar. One license works on up to
                3 Macs, for every account on each.
              </p>
              <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
                In the EU the price includes VAT. In the US, sales tax is added at checkout.
              </p>
              <div className={`${CTA_ROW} mt-8`}>
                <TrialButton />
                <BuyButton />
              </div>
            </div>

            <div className="border-t border-ink/8 bg-white px-6 py-10 sm:px-10 sm:py-14 lg:border-t-0 lg:border-l xl:px-14">
              <h3 className="display text-[22px] leading-tight font-[600]">After the trial</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-muted-foreground">
                Airflow keeps showing what your Mac is doing. Taking control of the fans needs a license.
              </p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div>
                  <p className="font-mono text-[12.5px] font-medium text-muted-foreground">Keeps working</p>
                  <List items={KEEPS} icon="keep" />
                </div>
                <div>
                  <p className="font-mono text-[12.5px] font-medium text-muted-foreground">Needs a license</p>
                  <List items={NEEDS} icon="lock" />
                </div>
              </div>
              <p className="mt-10 border-t border-ink/8 pt-5 text-[14.5px] text-muted-foreground">
                Enter your key in Airflow’s Settings, under License. Moving to a new Mac? Free the old one yourself in
                Polar’s customer portal.
              </p>
            </div>
          </div>
        </Reveal>
      </Rail>
    </Band>
  );
}
