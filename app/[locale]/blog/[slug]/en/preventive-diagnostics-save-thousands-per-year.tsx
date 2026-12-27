import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticlePreventiveDiagnosticsSavings() {
  const faq: FaqItem[] = [
    {
      q: "How much can you really save with preventive diagnostics?",
      a: "For a normal use case with a car over five years old, you can easily reach 700 to 2200 GBP in savings per year. It comes from faults caught before they destroy other parts (bearings, timing, lambdas) and from parts replaced on time rather than in emergency. Savings come from an accumulation of small decisions taken at the right moment, not from one big component.",
    },
    {
      q: "Is reading the codes every month actually useful?",
      a: "Yes. Most mechanical wear evolves over weeks or months. A monthly reading shows whether a code comes back or a value drifts, which a single reading cannot show.",
    },
    {
      q: "Which faults are the most valuable to prevent?",
      a: "In order: engine damage from a neglected timing chain (savings up to 4500 GBP), catalyst destroyed by a tired lambda (1400 to 2200 GBP), turbo failed from oil starvation (1400 to 2800 GBP), gearbox ruined by a slipping clutch (1800 to 4000 GBP), and tyres destroyed by bad geometry or failing shocks (250 to 700 GBP).",
    },
    {
      q: "How do I prioritise when several alerts pop up at once?",
      a: "Start with safety (brakes, steering, tyres), then with whatever can break something else: oil leak, overheating, misfires. Looks and comfort come after.",
    },
    {
      q: "Do I have to repair everything immediately?",
      a: "No. Some anomalies can be monitored before being treated, provided you actually monitor them. Read the codes regularly and note what changes. Immediate repair is only needed for critical faults or anything that directly affects safety.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="en"
        title="Preventive diagnostics: how to save thousands of pounds per year"
        date="2026-04-14"
        author="AutoDiag EU"
        readingTime={10}
        category="Savings"
      >
        <p>
          Nobody enjoys paying for an unexpected repair. A 1600 GBP
          quote on a Friday afternoon is exactly the moment you wonder
          why you didn&apos;t see it coming. Most of the time, these big
          bills are not fate. They are small faults left untreated
          until they destroyed something else. Preventive diagnostics
          has only one goal: break that cascade.
        </p>

        <h2>The golden rule: detect before failure</h2>
        <p>
          A wheel bearing starting to rumble costs 120 GBP to replace.
          Left too long, it kills its hub (350 GBP), overheats the disc
          (100 GBP), wears a tyre unevenly (160 GBP) and can even
          stress the hub carrier (220 GBP). Same fault, caught early,
          costs 120 GBP. Caught late, it costs 800 GBP. A hum that grows with speed is the first sign: have it checked without waiting. See{" "}
          
          the article on tired engine bearings
          
          .
        </p>

        <h2>Case 1: the tired lambda sensor</h2>
        <p>
          An upstream lambda sensor typically lasts around 150000 km.
          When it starts to tire, it sends biased values to the ECU
          which compensates by enriching the mixture. Fuel consumption
          rises, the catalyst gets hammered, and eventually a{" "}
          <Link href="/en/codes/p0420">P0420 code</Link> appears once
          the catalyst is attacked. Fix the lambda on time: 70 to 130
          GBP. Fix the lambda and the catalyst: 1100 to 1800 GBP.
          Preventive detection: the OBD2 scan catches lambda drift well
          before the code threshold is crossed.
        </p>

        <h2>Case 2: the timing belt</h2>
        <p>
          The ultimate disaster scenario. On an interference engine
          (most modern engines), a timing belt rupture slams the valves
          into the pistons. Result: full rebuild or engine replacement,
          3000 to 5500 GBP. A timing job done on schedule (typically
          between 60000 and 100000 miles depending on model) costs
          between 450 and 1100 GBP. Follow the manufacturer&apos;s interval, in both miles and years: a belt can snap without warning.
          See{" "}
          
          detect a worn timing belt by sound
          
          .
        </p>

        <h2>Case 3: the turbo and its oil puddles</h2>
        <p>
          A turbo starting to leak oil from the shaft bearing
          eventually runs short on lubrication and seizes. Spotting an
          oil trace on the intake hose visually, combined with an
          abnormal whistle, allows you to act for 350 to 700 GBP
          (reseal or cartridge exchange). A turbo that actually gave
          up: 1400 to 2800 GBP, plus the damage from oil being ingested
          by the engine if it goes too far.
        </p>

        <h2>Case 4: shock absorbers and their collateral damage</h2>
        <p>
          A shock absorber leaking progressively stops damping. The
          tyre bounces instead of following the road, wear becomes
          uneven, discs heat more, the running gear ages faster.
          Replace a pair of shocks: 250 to 450 GBP. Don&apos;t replace
          them: a pair of tyres at 350 GBP per year plus accelerated
          wear across the whole axle. A simple check: push down hard on one corner of the car; if it bounces more than once, have the shock absorbers checked.
        </p>

        <h2>Case 5: clogged diesel injectors</h2>
        <p>
          An injector lightly leaking sends more fuel than planned
          into its cylinder. Symptom: abnormal consumption, black
          smoke, occasional misfire code. Left too long, it ends up
          damaging the piston or the DPF. Clean or replace an
          injector on time: 130 to 350 GBP. Fix the downstream
          damage: 1300 GBP and up. The fuel trims read through the OBD2 port help you spot it early.
        </p>

        <h2>Yearly ledger of a careful owner</h2>
        <p>The prices above are rough figures, to be checked with a quote. The principle does not change: a lambda sensor, a bearing or a turbo seal costs far less than the catalytic converter, the hub or the complete turbo it can damage. Reading the codes once a month, a look under the car and servicing on time are often enough to stop the chain.</p>

        <h2>The paradox of prevention</h2>
        <p>
          The trouble with prevention is that you never see the
          disasters it avoided. You only see the price of the small
          repairs you did. That is why many owners neglect preventive
          diagnostics: they never compare the real cost of what they
          fixed against the cost it would have reached without action.
          Keeping a history of codes and repairs helps you make that comparison. See{" "}
          
          how the health score is calculated
          
          .
        </p>

        <h2>The real luxury is peace of mind</h2>
        <p>
          Beyond the numbers, preventive diagnostics brings something
          hard to monetise: you know exactly where your car stands. No
          more doubt, no more anxiety, no more surprise quotes. You
          set off for a weekend knowing everything is fine. You sell
          your car with a clear history and a recent score. That too
          has value.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
