import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo";
import CTChecklist from "@/components/tools/CTChecklist";

interface CTPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: CTPageProps): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale !== "fr";
  return generatePageMetadata({
    title: isEn
      ? "Pre-MOT / Vehicle Inspection Check — CT, TUV, MFK, ITV, IPO, MOT"
      : "Pré-contrôle technique interactif — CT, TÜV, MFK, ITV, IPO",
    description: isEn
      ? "Check your vehicle before its inspection in 6 European countries: MOT in the UK, CT in France, TUV in Germany, MFK in Switzerland, ITV in Spain, IPO in Portugal. Free interactive checklist with AutoDiag EU."
      : "Vérifiez votre véhicule avant le contrôle technique dans 5 pays européens : CT en France, TÜV en Allemagne, MFK en Suisse, ITV en Espagne, IPO au Portugal. Liste de contrôle interactive et gratuite.",
    locale,
    path: "controle-technique",
  });
}

export default async function ControleTechniquePage({ params }: CTPageProps) {
  const { locale } = await params;
  const isEn = locale !== "fr";

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
          {isEn ? (
            <>
              Pre-inspection{" "}
              <span className="text-gradient">interactive check</span>
            </>
          ) : (
            <>
              Pré-contrôle technique{" "}
              <span className="text-gradient">interactif</span>
            </>
          )}
        </h1>
        <p className="mt-4 text-lg text-secondary">
          {isEn
            ? "Check your vehicle before its inspection in 6 European countries."
            : "Vérifiez votre véhicule avant de passer au contrôle technique dans 5 pays européens."}
        </p>
      </div>

      <CTChecklist />
    </div>
  );
}
