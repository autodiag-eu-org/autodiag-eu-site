import Link from "next/link";
import { ArticleLayoutV2 } from "../_shared/ArticleLayoutV2";
import { FaqJsonLd, type FaqItem } from "../_shared/FaqJsonLd";

export function ArticleScanVIN() {
  const faq: FaqItem[] = [
    {
      q: "What is a VIN and where do I find it?",
      a: "The VIN (Vehicle Identification Number) is a unique 17-character code stamped on every vehicle since 1981. You find it etched at the base of the windscreen on the driver's side, on the driver's door frame, on a manufacturer plate under the bonnet, and on the V5C logbook. ",
    },
    {
      q: "What does the VIN actually contain?",
      a: "The VIN splits into three sections. The WMI (3 chars) identifies the manufacturer and country. The VDS (6 chars) describes model, body style and engine. The VIS (8 chars) encodes model year, assembly plant and serial number. Each character has a precise meaning and cannot be made up at random.",
    },
    {
      q: "Does a VIN scan return the full vehicle history?",
      a: "No. The VIN identifies the car, not its past. In the UK, gov.uk gives the MOT history with mileages; in France, HistoVec is the free official service.",
    },
    {
      q: "Why is the VIN more reliable than the plate for buying?",
      a: "Because the plate can be swapped, transferred or faked. The VIN is stamped in metal and follows the car for its whole life. A vehicle whose VIN does not match the V5C is probably stolen or cloned. It is the car's security number.",
    },
    {
      q: "Any privacy concerns when scanning a VIN?",
      a: "For your own car, none. For a car you want to buy, you are within your rights to consult its history — European law even requires the seller to disclose certain information. In AutoDiag EU, the VIN you enter is kept in your garage, linked to your account.",
    },
  ];

  return (
    <>
      <FaqJsonLd items={faq} />
      <ArticleLayoutV2
        locale="en"
        title="The VIN: what it tells you, and where to find a car&apos;s history"
        date="2026-04-13"
        author="AutoDiag EU"
        readingTime={9}
        category="Used Car Buying"
      >
        <p>
          Seventeen characters. That is a car&apos;s identity card. The VIN (Vehicle Identification Number) is the
          true DNA of a vehicle: it encodes maker, plant, model year,
          engine type, bodywork, and each unit gets its own unique
          serial. The VIN tells you which car is in front of you. It does not contain its past: the history is found elsewhere, and this article tells you where.
        </p>

        <h2>The anatomy of 17 characters</h2>
        <p>
          The VIN has been standardised worldwide since 1981. The first
          three characters form the WMI (World Manufacturer Identifier):
          they encode country and maker. WDB is Mercedes-Benz Germany,
          VF1 is Renault France, WVW is Volkswagen Germany. The next six
          form the VDS (Vehicle Descriptor Section): model, body style,
          engine family, sometimes the restraint system. The final
          eight form the VIS (Vehicle Indicator Section): the tenth
          character encodes model year (A is 2010, B is 2011 and so on,
          skipping I, O, Q, U, Z), the eleventh is the assembly plant,
          the last six are the serial number for that plant and year.
        </p>

        <h2>Where to read the VIN</h2>
        <p>
          The VIN is stamped or stickered in several places on a car.
          The most accessible is the lower portion of the windscreen on
          the driver&apos;s side, visible from outside through the glass.
          You also find it on the manufacturer plate and on the V5C logbook. Copy it carefully: a VIN never contains the letters I, O and Q. In AutoDiag EU you type it by hand; the app works out the make and, when possible, the model and year.
        </p>

        <h2>Buying used: where to find the history</h2>
        <p>In the UK, the free MOT history service on gov.uk shows the mileage recorded at each test, along with failures and advisories. In France, ask the seller for the HistoVec report, a free service of the Interior Ministry. Compare the mileages with each other and with the service invoices: a figure that goes down reveals a clocked odometer. AutoDiag EU does not provide this history today.</p>

        <h2>Forgotten manufacturer recalls</h2>
        <p>
          Every manufacturer regularly issues recall campaigns for
          defects identified after sale. Takata airbags, EGR valves,
          high-pressure fuel pumps, ABS modules, injectors — the list
          is long. Owners are supposed to receive a letter, but with
          moves, resales and lost post, many cars are still on the road
          with uncorrected defects. With the VIN, the manufacturer&apos;s website or a franchised dealer can tell you whether a recall applies to that exact car and whether it has been done. If a recall is still
          open, you can demand a free repair at a dealer before
          completing the purchase.
        </p>

        <h2>Ordering parts without errors</h2>
        <p>
          Another, less spectacular but very practical use: ordering
          parts. When you order brake pads for a Ford Focus there are
          often three or four different part numbers depending on brake
          kit (disc diameter), trim level, exact build year. The VIN
          transmits that information cleanly to the parts vendor who
          finds the right reference first time. No more round trips to
          the motor factor, no more 20 GBP restocking fees. See also
          our piece on{" "}
          
          preventive sound diagnosis
          
          .
        </p>

        <h2>Insurance quotes and valuations</h2>
        <p>
          When you request an insurance quote, brokers sometimes ask
          only for the registration, sometimes for the full VIN.
          VIN-based quotes are more precise because they account for
          the exact model, equipment level, and declared modifications.
          Give every insurer the exact version so that you compare like with like.
        </p>

        <h2>Limits and privacy</h2>
        <p>
          No history is complete. Unreported
          accidents do not show. Work done at independent garages
          outside the dealer network is not always captured. The depth
          of history depends on country: the UK, France, Germany and
          Belgium have robust MOT/CT databases, other countries are
          thinner. On the privacy side, the VIN you enter in AutoDiag EU is kept in your garage, linked to your account; our privacy policy explains who receives it for decoding. To
          round it off with an electronic check, add an OBD2 scan that
          exposes the stored codes — including the{" "}
          <Link href="/en/codes/p0011">P0011 code</Link> often linked
          to neglected timing maintenance.
        </p>
      </ArticleLayoutV2>
    </>
  );
}
