import { setRequestLocale } from "next-intl/server";
import { APP_PUBLISHED, downloadUrl } from '@/lib/links';
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { generatePageMetadata } from "@/lib/seo";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import MOTChecklist from "@/components/tools/MOTChecklist";
import { lp } from '@/lib/links';

interface MOTPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: MOTPageProps): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  return generatePageMetadata({
    title: "MOT Preparation Checklist — Free MOT Check Guide 2026",
    description:
      "Prepare your car for its MOT with our interactive DVSA-based checklist. Check lighting, suspension, tyres, brakes, emissions and more. See which checks AutoDiag EU can help with.",
    locale,
    path: "mot-check",
  });
}

export default async function MOTCheckPage({ params }: MOTPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  if (locale !== "en") {
    redirect(lp(locale, `/controle-technique`));
  }

  const faqSchema = {
    "@context": "https://schema.org" as const,
    "@type": "FAQPage" as const,
    mainEntity: [
      {
        "@type": "Question" as const,
        name: "What are the most common MOT failure reasons?",
        acceptedAnswer: {
          "@type": "Answer" as const,
          text: "In 2025 to 2026, DVSA figures for cars and light vans show faults in lamps and electrical equipment (10.4% of tests), suspension (8.9%), tyres (6.2%), brakes (6.1%) and visibility (4.3%). Overall, 27.5% of vehicles failed at first.",
        },
      },
      {
        "@type": "Question" as const,
        name: "Can AutoDiag EU help me prepare for my MOT?",
        acceptedAnswer: {
          "@type": "Answer" as const,
          text: "Yes. AutoDiag EU reads the engine fault codes, shows whether the emissions self-tests are finished and gives you a checklist for what must be checked by eye. The app is in a free, closed beta.",
        },
      },
      {
        "@type": "Question" as const,
        name: "How much does an MOT cost in the UK?",
        acceptedAnswer: {
          "@type": "Answer" as const,
          text: "The maximum MOT test fee set by the DVSA is currently £54.85 for cars. Many garages offer MOTs for less, typically £30-£50. This does not include the cost of any repairs needed to pass.",
        },
      },
      {
        "@type": "Question" as const,
        name: "What happens if my car fails its MOT?",
        acceptedAnswer: {
          "@type": "Answer" as const,
          text: "If your car fails, you will receive a list of defects categorised as dangerous, major, or minor. Dangerous and major defects must be repaired before the car can pass. You can get repairs done and return for a free partial retest within 10 working days at the same testing station.",
        },
      },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <SchemaMarkup type="FAQPage" data={faqSchema} />

      <div className="mb-10 text-center">
        <span className="mb-4 inline-block rounded-full bg-cyan/10 px-4 py-1.5 text-sm font-medium text-cyan">
          For UK drivers
        </span>
        <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
          MOT Preparation{" "}
          <span className="text-gradient">Checklist</span>
        </h1>
        <p className="mt-4 text-lg text-secondary">
          Go through every major MOT checkpoint before your test. Based on real
          DVSA test categories and failure statistics (April 2025 to March 2026).
        </p>
      </div>

      {/* MOT Stats summary */}
      <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-border bg-glass p-4 text-center backdrop-blur-md">
          <p className="text-2xl font-bold text-gradient">12</p>
          <p className="mt-1 text-xs text-secondary">Test categories</p>
        </div>
        <div className="rounded-xl border border-border bg-glass p-4 text-center backdrop-blur-md">
          <p className="text-2xl font-bold text-gradient">27.5%</p>
          <p className="mt-1 text-xs text-secondary">Fail first time (DVSA, 2025–26)</p>
        </div>
        <div className="rounded-xl border border-border bg-glass p-4 text-center backdrop-blur-md">
          <p className="text-2xl font-bold text-gradient">£54.85</p>
          <p className="mt-1 text-xs text-secondary">Max MOT fee</p>
        </div>
        <div className="rounded-xl border border-border bg-glass p-4 text-center backdrop-blur-md">
          <p className="text-2xl font-bold text-gradient">5</p>
          <p className="mt-1 text-xs text-secondary">OBD2-checkable areas</p>
        </div>
      </div>

      <MOTChecklist />

      {/* CTA */}
      <section className="mt-12">
        <div className="rounded-2xl border border-cyan/20 bg-gradient-to-br from-cyan/5 to-green/5 p-8 text-center">
          <h2 className="mb-2 text-xl font-bold">
            Scan your car before your MOT with AutoDiag EU
          </h2>
          <p className="mb-6 text-secondary">
            Read fault codes and check emissions health from your phone. Catch problems before the tester does.
          </p>
          <a
            href={downloadUrl("en")}
            className="group relative inline-block overflow-hidden rounded-full bg-green px-8 py-3 font-semibold text-black transition-shadow hover:shadow-[0_0_30px_rgba(0,200,83,0.4)]"
          >
            <span className="relative z-10">{APP_PUBLISHED ? "Download AutoDiag EU" : "Join the beta"}</span>
            <span
              aria-hidden="true"
              className="shimmer pointer-events-none absolute inset-0"
            />
          </a>
        </div>
      </section>
    </div>
  );
}
