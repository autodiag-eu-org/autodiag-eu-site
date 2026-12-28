import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import { lp } from "@/lib/links";
import { SYMPTOM_GROUPS, codesForGroup } from "@/lib/symptoms";

interface Props { params: Promise<{ locale: string }> }
type Lang = "fr" | "en" | "de" | "es" | "pt";
const L = (l: string): Lang => (["fr", "en", "de", "es", "pt"].includes(l) ? (l as Lang) : "en");

const TXT: Record<Lang, { title: string; desc: string; h1: string; intro: string; codes: string; note: string }> = {
  fr: { title: "Panne auto par symptôme : quels codes OBD2 regarder", desc: "Perte de puissance, ralenti instable, démarrage difficile, voyant qui clignote… Trouvez les codes défaut OBD2 liés à votre symptôme, expliqués simplement.", h1: "Trouver la panne à partir du symptôme", intro: "Choisissez ce que vous constatez : nous listons les codes défaut dont la fiche décrit ce symptôme. Une lecture OBD2 reste le seul moyen de savoir quel code est vraiment enregistré.", codes: "codes", note: "Liste construite automatiquement à partir des symptômes écrits dans chaque fiche. Un symptôme peut avoir d'autres causes que celles listées ici." },
  en: { title: "Car problem by symptom: which OBD2 codes to check", desc: "Loss of power, rough idle, hard start, flashing engine light… Find the OBD2 fault codes linked to your symptom, explained in plain words.", h1: "Find the fault from the symptom", intro: "Pick what you notice: we list the fault codes whose page describes that symptom. Reading the car with an OBD2 adapter is the only way to know which code is actually stored.", codes: "codes", note: "List built automatically from the symptoms written on each code page. A symptom can have causes other than those listed here." },
  de: { title: "Autopanne nach Symptom: welche OBD2-Codes prüfen", desc: "Leistungsverlust, unruhiger Leerlauf, schlechtes Anspringen, blinkende Motorleuchte… Finden Sie die OBD2-Fehlercodes zu Ihrem Symptom, einfach erklärt.", h1: "Vom Symptom zum Fehler", intro: "Wählen Sie, was Sie bemerken: Wir zeigen die Fehlercodes, deren Seite dieses Symptom beschreibt. Nur das Auslesen per OBD2 zeigt, welcher Code wirklich gespeichert ist.", codes: "Codes", note: "Liste automatisch aus den Symptomen jeder Codeseite erstellt. Ein Symptom kann auch andere Ursachen haben." },
  es: { title: "Avería del coche por síntoma: qué códigos OBD2 revisar", desc: "Pérdida de potencia, ralentí inestable, arranque difícil, testigo que parpadea… Encuentra los códigos de avería OBD2 ligados a tu síntoma, explicados de forma sencilla.", h1: "Encontrar la avería a partir del síntoma", intro: "Elige lo que notas: mostramos los códigos cuya ficha describe ese síntoma. Solo una lectura OBD2 dice qué código está realmente guardado.", codes: "códigos", note: "Lista creada automáticamente a partir de los síntomas de cada ficha. Un síntoma puede tener otras causas." },
  pt: { title: "Avaria do carro por sintoma: que códigos OBD2 verificar", desc: "Perda de potência, ralenti instável, arranque difícil, luz do motor a piscar… Encontre os códigos de erro OBD2 ligados ao seu sintoma, explicados de forma simples.", h1: "Encontrar a avaria a partir do sintoma", intro: "Escolha o que nota: mostramos os códigos cuja ficha descreve esse sintoma. Só uma leitura OBD2 diz que código está realmente gravado.", codes: "códigos", note: "Lista criada automaticamente a partir dos sintomas de cada ficha. Um sintoma pode ter outras causas." },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = TXT[L(locale)];
  return generatePageMetadata({ title: t.title, description: t.desc, locale, path: "symptomes" });
}

export default async function SymptomesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = L(locale);
  const t = TXT[l];
  const groups = SYMPTOM_GROUPS.map((g) => ({ g, codes: codesForGroup(g) })).filter((x) => x.codes.length > 0);
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-4 text-3xl font-bold sm:text-4xl">{t.h1}</h1>
      <p className="mb-8 text-lg text-secondary">{t.intro}</p>
      <nav className="mb-10 flex flex-wrap gap-2" aria-label={t.h1}>
        {groups.map(({ g, codes }) => (
          <a key={g.id} href={`#${g.id}`} className="rounded-full border border-border px-3 py-1.5 text-sm text-secondary hover:border-cyan/50 hover:text-white">
            {g.label[l]} ({codes.length})
          </a>
        ))}
      </nav>
      <div className="space-y-10">
        {groups.map(({ g, codes }) => (
          <section key={g.id} id={g.id} className="scroll-mt-24">
            <h2 className="mb-1 text-xl font-bold">{g.label[l]}</h2>
            <p className="mb-4 text-sm text-secondary">{g.hint[l]} — {codes.length} {t.codes}</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {codes.map((c) => (
                <li key={c.code}>
                  <Link href={lp(locale, `/codes/${c.code.toLowerCase()}`)} className="block rounded-lg border border-border bg-glass p-3 hover:border-cyan/40">
                    <span className="font-mono font-bold text-cyan">{c.code}</span>{" "}
                    <span className="text-sm text-secondary">{c.name[l] ?? c.name.fr}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-10 text-xs text-secondary">{t.note}</p>
    </div>
  );
}
