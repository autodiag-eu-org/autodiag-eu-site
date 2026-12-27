import { ArticleLayout } from "../_shared/ArticleLayout";

export function ArticleCarDiagnosticAppVsGarageUK() {
  return (
    <ArticleLayout
      locale="en"
      title="Car Diagnostic App or Garage: Who Does What?"
      date="2026-03-10"
      author="AutoDiag EU"
      readingTime={4}
      category="Practical guide"
    >
      <p>The engine light comes on. Should you go straight to the garage, or read the code yourself? Both are useful, but not for the same thing. Here is what each one can do, without any promise of miracle savings.</p>
      <h2>What you can do at home</h2>
      <p>With a Bluetooth ELM327 adapter (around £25) plugged into the OBD2 port and an app such as AutoDiag EU, you can:</p>
      <ul>
        <li><strong>Read the engine fault codes</strong> and understand what they mean</li>
        <li><strong>Follow live readings</strong>: temperature, engine speed, lambda sensor, depending on what the car provides</li>
        <li><strong>See whether the car is ready</strong> for the emissions checks</li>
        <li><strong>Clear the codes</strong> after a repair, then read again to check</li>
      </ul>
      <p>That is enough to know whether the problem is urgent and to reach the garage with precise information.</p>
      <h2>What only the garage can do</h2>
      <ul>
        <li><strong>Find the faulty part.</strong> A code describes a symptom, not a part: it often takes measuring, dismantling or comparing</li>
        <li><strong>Read every control unit</strong> with the manufacturer&apos;s tool (ABS, airbags, gearbox), especially on cars built before 2008</li>
        <li><strong>Repair safely</strong> the brakes, steering, airbags and suspension</li>
        <li><strong>Protect the warranty</strong> from the manufacturer or on the repair</li>
      </ul>
      <h2>What does it cost?</h2>
      <p>Garages set their own diagnostic prices and they vary a lot. Ask before you leave the car, and ask what is included: a simple code reading, or finding the fault. Some garages deduct it from the repair.</p>
      <p>On our side, AutoDiag EU is in a free, closed beta. At launch, a free version and a Premium version at £42 per year are planned.</p>
      <h2>Three common situations</h2>
      <h3>The engine light is on and steady</h3>
      <p>Read the code, write it down, and see whether it comes back after clearing. With a P0420, for example, the rear lambda sensor is checked before anyone talks about a catalytic converter: ask the garage which measurement justifies the replacement.</p>
      <h3>The light is flashing, or the car is losing power</h3>
      <p>Do not try to save money here: ease off and have the car checked quickly. A flashing light means misfires that can destroy the catalytic converter.</p>
      <h3>The MOT is coming up</h3>
      <p>Read the codes three to four weeks before. You will have time to repair and to drive enough for the emissions self-tests to finish. An engine light that is on is a fail.</p>
      <h2>In short</h2>
      <p>An app does not replace a mechanic. It saves you from arriving without knowing, and it helps you ask the right questions. Read first, repair next.</p>
    </ArticleLayout>
  );
}
