import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo";

interface MentionsLegalesPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: MentionsLegalesPageProps): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale !== "fr";
  return generatePageMetadata({
    title: isEn
      ? "Legal Notice — Impressum"
      : "Mentions legales — Impressum",
    description: isEn
      ? "Legal notice and impressum for AutoDiag EU, a Swiss project based in Boncourt, Canton of Jura."
      : "Mentions legales et impressum d'AutoDiag EU, projet suisse basé à Boncourt, Canton du Jura.",
    locale,
    path: "mentions-legales",
  });
}

export default async function MentionsLegalesPage({
  params,
}: MentionsLegalesPageProps) {
  const { locale } = await params;
  const isEn = locale !== "fr";

  if (isEn) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="mb-8 text-3xl font-bold sm:text-4xl">Legal Notice</h1>

        <div className="space-y-8 text-secondary leading-relaxed">
          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">
              Publisher
            </h2>
            <div className="rounded-2xl border border-border bg-glass p-6 backdrop-blur-md">
              <p className="mb-2">
                <strong className="text-white">Company name:</strong>{" "}
                AutoDiag EU — operated by Reda Kaouani (company not yet registered)
              </p>
              <p className="mb-2">
                <strong className="text-white">Legal form:</strong>{" "}
                Not yet registered — a Swiss limited liability company (Sàrl) is planned
              </p>
              <p className="mb-2">
                <strong className="text-white">Registered address:</strong>{" "}
                Route du Jura 10, 2926 Boncourt, Switzerland
              </p>
              <p className="mb-2">
                <strong className="text-white">Email:</strong>{" "}
                <a
                  href="mailto:info@autodiag-eu.com"
                  className="text-cyan hover:underline"
                >
                  info@autodiag-eu.com
                </a>
              </p>
              <p className="mb-2">
                <strong className="text-white">Publication manager:</strong>{" "}
                Reda Kaouani
              </p>
              <p className="mb-2">
                <strong className="text-white">IDE / CHE number:</strong>{" "}
                Pending registration
              </p>
              <p>
                <strong className="text-white">Commercial register:</strong>{" "}
                Not yet registered (Canton of Jura, Switzerland)
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">
              Hosting
            </h2>
            <div className="rounded-2xl border border-border bg-glass p-6 backdrop-blur-md">
              <p className="mb-2">
                <strong className="text-white">Host:</strong> Vercel Inc.
              </p>
              <p className="mb-2">
                <strong className="text-white">Address:</strong> 440 N Barranca
                Ave #4133, Covina, CA 91723, United States
              </p>
              <p>
                <strong className="text-white">Website:</strong>{" "}
                <a
                  href="https://vercel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan hover:underline"
                >
                  vercel.com
                </a>
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">
              Intellectual Property
            </h2>
            <p>
              All content on this website (text, images, graphics, logo, icons,
              software) is the exclusive property of AutoDiag EU or its
              partners and is protected by Swiss and international intellectual
              property laws.
            </p>
            <p className="mt-3">
              Any reproduction, representation, modification, publication or
              adaptation of any part of the website&apos;s content, by any means
              or process whatsoever, is prohibited without the prior written
              authorisation of AutoDiag EU.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">
              Limitation of Liability
            </h2>
            <p>
              The information provided on this website is for guidance purposes
              only. AutoDiag EU cannot guarantee the accuracy, completeness
              or currency of the information published. Diagnostics provided by
              the AutoDiag EU application are indicative only and do not under
              any circumstances replace the advice of a qualified professional
              mechanic.
            </p>
            <p className="mt-3">
              AutoDiag EU shall not be liable for any direct or indirect
              damage caused to the user&apos;s equipment when accessing the
              website or application, nor for any damage resulting from the use
              of diagnostic information provided.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">
              Hyperlinks
            </h2>
            <p>
              This website may contain links to other websites. AutoDiag EU exercises no control over those sites and accepts no
              responsibility for their content or data protection practices.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">
              Applicable Law and Jurisdiction
            </h2>
            <p>
              These legal notices are governed by Swiss law. Any dispute
              relating to the use of this website shall be subject to the
              exclusive jurisdiction of the courts of the Canton of Jura,
              Switzerland, except where mandatory consumer protection provisions
              applicable in the user&apos;s country of residence provide
              otherwise.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">Contact</h2>
            <p>
              For any questions regarding these legal notices, please contact us
              at{" "}
              <a
                href="mailto:info@autodiag-eu.com"
                className="text-cyan hover:underline"
              >
                info@autodiag-eu.com
              </a>
              .
            </p>
          </section>

          <p className="pt-4 text-sm text-secondary/60">
            Last updated: 22 December 2026
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold sm:text-4xl">
        Mentions legales
      </h1>

      <div className="space-y-8 text-secondary leading-relaxed">
        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">
            Editeur du site
          </h2>
          <div className="rounded-2xl border border-border bg-glass p-6 backdrop-blur-md">
            <p className="mb-2">
              <strong className="text-white">Raison sociale :</strong>{" "}
              AutoDiag EU — exploité par Reda Kaouani (société pas encore immatriculée)
            </p>
            <p className="mb-2">
              <strong className="text-white">Forme juridique :</strong>{" "}
              Pas encore immatriculée — création d&apos;une Sàrl de droit suisse prévue
            </p>
            <p className="mb-2">
              <strong className="text-white">Adresse :</strong> Route du Jura
              10, 2926 Boncourt, Suisse
            </p>
            <p className="mb-2">
              <strong className="text-white">Email :</strong>{" "}
              <a
                href="mailto:info@autodiag-eu.com"
                className="text-cyan hover:underline"
              >
                info@autodiag-eu.com
              </a>
            </p>
            <p className="mb-2">
              <strong className="text-white">Responsable de la publication :</strong>{" "}
              Reda Kaouani
            </p>
            <p className="mb-2">
              <strong className="text-white">IDE / CHE :</strong> En attente
              d&apos;immatriculation
            </p>
            <p>
              <strong className="text-white">Registre du commerce :</strong>{" "}
              Pas encore inscrit (canton du Jura, Suisse)
            </p>
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">
            Hebergement du site
          </h2>
          <div className="rounded-2xl border border-border bg-glass p-6 backdrop-blur-md">
            <p className="mb-2">
              <strong className="text-white">Hebergeur :</strong> Vercel Inc.
            </p>
            <p className="mb-2">
              <strong className="text-white">Adresse :</strong> 440 N Barranca
              Ave #4133, Covina, CA 91723, Etats-Unis
            </p>
            <p>
              <strong className="text-white">Site web :</strong>{" "}
              <a
                href="https://vercel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan hover:underline"
              >
                vercel.com
              </a>
            </p>
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">
            Propriete intellectuelle
          </h2>
          <p>
            L&apos;ensemble du contenu de ce site (textes, images, graphismes,
            logo, icones, logiciels) est la propriete exclusive d&apos;AutoDiag
            EU ou de ses partenaires et est protege par les lois suisses
            et internationales relatives a la propriete intellectuelle.
          </p>
          <p className="mt-3">
            Toute reproduction, representation, modification, publication ou
            adaptation de tout ou partie des elements du site, quel que soit
            le moyen ou le procede utilise, est interdite sans l&apos;autorisation
            ecrite prealable d&apos;AutoDiag EU.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">
            Limitation de responsabilite
          </h2>
          <p>
            Les informations fournies sur ce site le sont a titre indicatif.
            AutoDiag EU ne saurait garantir l&apos;exactitude, la
            completude ou l&apos;actualite des informations diffusees. Les
            diagnostics fournis par l&apos;application AutoDiag EU sont des
            indications et ne remplacent en aucun cas l&apos;avis d&apos;un
            mecanicien professionnel qualifie.
          </p>
          <p className="mt-3">
            AutoDiag EU ne pourra etre tenue responsable des dommages
            directs ou indirects causes au materiel de l&apos;utilisateur lors
            de l&apos;acces au site ou a l&apos;application, ni des dommages
            resultant de l&apos;utilisation des informations de diagnostic
            fournies.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">
            Liens hypertextes
          </h2>
          <p>
            Le site peut contenir des liens vers d&apos;autres sites web.
            AutoDiag EU n&apos;exerce aucun controle sur ces sites et
            decline toute responsabilite quant a leur contenu ou leurs
            pratiques en matiere de protection des donnees.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">
            Droit applicable et juridiction
          </h2>
          <p>
            Les presentes mentions legales sont soumises au droit suisse. Tout
            litige relatif a l&apos;utilisation du site sera soumis a la
            competence exclusive des tribunaux du Canton du Jura, Suisse, sauf
            disposition legale contraire applicable au consommateur.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">Contact</h2>
          <p>
            Pour toute question relative aux presentes mentions legales,
            contactez-nous a{" "}
            <a
              href="mailto:info@autodiag-eu.com"
              className="text-cyan hover:underline"
            >
              info@autodiag-eu.com
            </a>
            .
          </p>
        </section>

        <p className="pt-4 text-sm text-secondary/60">
          Dernière mise à jour : 22 décembre 2026
        </p>
      </div>
    </div>
  );
}
