import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo";
import { LegalText } from "@/components/legal/LegalText";
import { legalContent } from "@/content/legal";

interface CGVPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: CGVPageProps): Promise<Metadata> {
  const { locale } = await params;
  const own = legalContent("cgv", locale);
  if (own)
    return generatePageMetadata({ title: own.metaTitle, description: own.description, locale, path: "cgv" });
  const isEn = locale === "en";
  return generatePageMetadata({
    title: isEn
      ? "Terms and Conditions"
      : "Conditions générales de vente",
    description: isEn
      ? "Terms and Conditions for AutoDiag EU: Premium subscription at £42/year, 7-day free trial, Google Play Billing, 14-day cooling-off period."
      : "Conditions générales de vente d'AutoDiag EU : abonnement Premium 49 CHF/an, essai gratuit 7 jours, facturation Google Play.",
    locale,
    path: "cgv",
  });
}

export default async function CGVPage({ params }: CGVPageProps) {
  const { locale } = await params;
  const own = legalContent("cgv", locale);
  if (own) return <LegalText content={own} />;

  if (locale === "en") {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="mb-8 text-3xl font-bold sm:text-4xl">
          Terms and Conditions
        </h1>

        <div className="space-y-8 text-secondary leading-relaxed">
          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">
              1. Preamble
            </h2>
            <p>
              These Terms and Conditions (&ldquo;T&amp;Cs&rdquo;) govern the
              contractual relationship between AutoDiag EU (registration in
              progress), Route du Jura 10, 2926 Boncourt, Switzerland
              (&ldquo;the Publisher&rdquo;) and any individual or legal entity
              wishing to subscribe to the Premium offer of the AutoDiag EU
              application (&ldquo;the User&rdquo;).
            </p>
            <p className="mt-3">
              By subscribing to the Premium offer, the User confirms that they
              have read these T&amp;Cs and accept them without reservation.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">
              2. Product Description
            </h2>
            <p>
              AutoDiag EU is a mobile vehicle diagnostic application available
              on Android (Google Play Store). The application offers:
            </p>
            <ul className="mt-3 list-inside list-disc space-y-2">
              <li>
                <strong className="text-white">Free version:</strong> unlimited
                fault code reading, 4 live PIDs, 1 engine audio scan and 1
                cabin audio scan per week, 3 AI questions per day, 7-day history
              </li>
              <li>
                <strong className="text-white">Premium version:</strong> all
                features without restriction — audio scans, PIDs, fault code
                clearing, repair estimates, pre-MOT check for 5 countries, PDF
                export, unlimited AI mechanic,
                unlimited history
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">
              3. Pricing
            </h2>
            <div className="rounded-2xl border border-cyan/20 bg-cyan/5 p-6">
              <p className="mb-2 text-2xl font-bold text-white">
                Premium: £42 / year
              </p>
              <p>
                Price inclusive of all taxes. The price shown is in pounds
                sterling and is approximate, based on the equivalent of 49 CHF
                per year. The exact amount charged may vary slightly depending
                on Google Play&apos;s local pricing policy and prevailing
                exchange rates.
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">
              4. Free Trial
            </h2>
            <p>
              Users receive a 7-day free trial of the Premium version. During
              this period, all Premium features are accessible without
              restriction. No payment details are required to start the trial.
            </p>
            <p className="mt-3">
              At the end of the trial period, the User will be invited to
              subscribe to Premium. Without a subscription, access reverts
              automatically to the free version, with no loss of previously
              completed diagnostics (subject to the free plan&apos;s retention
              period).
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">
              5. Billing and Payment
            </h2>
            <p>
              Billing is managed exclusively by{" "}
              <strong className="text-white">Google Play Billing</strong>. The
              Publisher does not have access to your payment information (debit
              or credit card, Google Pay account). Payment is charged via the
              User&apos;s Google Play account.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">
              6. Automatic Renewal
            </h2>
            <p>
              The Premium subscription renews automatically at each annual
              renewal date. The User is notified by Google Play before each
              renewal. The amount charged is the price in force at the time of
              renewal.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">
              7. Cancellation
            </h2>
            <p>
              The User may cancel their subscription at any time directly
              through the{" "}
              <strong className="text-white">Google Play Store</strong>:
            </p>
            <ol className="mt-3 list-inside list-decimal space-y-2">
              <li>Open the Google Play Store on your Android device</li>
              <li>
                Tap your profile picture in the top right, then tap
                &ldquo;Payments &amp; subscriptions&rdquo;
              </li>
              <li>Select &ldquo;Subscriptions&rdquo;</li>
              <li>Select AutoDiag EU</li>
              <li>Tap &ldquo;Cancel subscription&rdquo;</li>
            </ol>
            <p className="mt-3">
              Cancellation takes effect at the end of the current billing
              period. The User retains Premium access until that date.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">
              8. Refund Policy
            </h2>
            <p>The refund policy is as follows:</p>
            <ul className="mt-3 list-inside list-disc space-y-2">
              <li>
                <strong className="text-white">
                  Within 48 hours of purchase:
                </strong>{" "}
                automatic refund via Google Play, no reason required
              </li>
              <li>
                <strong className="text-white">After 48 hours:</strong>{" "}
                refund on reasoned request to our customer service team at{" "}
                <a
                  href="mailto:info@autodiag-eu.com"
                  className="text-cyan hover:underline"
                >
                  info@autodiag-eu.com
                </a>
                . Each request is considered individually.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">
              9. Cooling-Off Period (UK)
            </h2>
            <p>
              Under the{" "}
              <strong className="text-white">
                Consumer Contracts (Information, Cancellation and Additional
                Charges) Regulations 2013
              </strong>
              , Users resident in the United Kingdom have a right to cancel
              within{" "}
              <strong className="text-white">14 days</strong> from the date of
              subscription without giving any reason.
            </p>
            <p className="mt-3">
              To exercise this right, please send an email to{" "}
              <a
                href="mailto:info@autodiag-eu.com"
                className="text-cyan hover:underline"
              >
                info@autodiag-eu.com
              </a>{" "}
              clearly stating your wish to cancel, together with your Google
              Play identifier or the email address associated with your account.
              A refund will be processed within 14 days of receipt of your
              request.
            </p>
            <p className="mt-3">
              Please note: if you have expressly requested that the service
              begin during the 14-day cooling-off period and the service has
              commenced, you may be required to pay for the period during which
              the service was provided, in accordance with Regulation 36 of the
              2013 Regulations.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">
              10. Minimum Age
            </h2>
            <p>
              Use of the AutoDiag EU application and subscription to the Premium
              offer are restricted to persons aged{" "}
              <strong className="text-white">18 years and over</strong>. By
              subscribing, the User confirms that they have reached this minimum
              age.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">
              11. Limitation of Liability
            </h2>
            <p>
              The AutoDiag EU application provides diagnostic information for
              guidance purposes only. Such information does not under any
              circumstances replace the advice of a qualified professional
              mechanic. The Publisher shall not be liable for any decisions made
              by the User on the basis of the diagnostics provided by the
              application, nor for any direct or indirect damage that may
              result.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">
              12. Amendments to these T&amp;Cs
            </h2>
            <p>
              The Publisher reserves the right to amend these T&amp;Cs at any
              time. Amendments take effect upon publication on the website. The
              User will be notified of any material amendment by email or
              in-app notification at least 30 days before the new terms come
              into force.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">
              13. Applicable Law and Jurisdiction
            </h2>
            <p>
              These T&amp;Cs are governed by Swiss law. Any dispute relating to
              the interpretation or performance of these T&amp;Cs shall be
              subject to the exclusive jurisdiction of the{" "}
              <strong className="text-white">
                courts of the Canton of Jura, Switzerland
              </strong>
              , subject to any mandatory consumer protection provisions
              applicable in the User&apos;s country of residence. For UK
              consumers, nothing in these T&amp;Cs affects your statutory rights
              under UK law.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-white">Contact</h2>
            <p>
              For any questions relating to these Terms and Conditions, please
              contact us at{" "}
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
        Conditions générales de vente
      </h1>

      <div className="space-y-8 text-secondary leading-relaxed">
        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">
            1. Préambule
          </h2>
          <p>
            Les présentes conditions générales de vente (ci-après
            &laquo; CGV &raquo;) régissent les relations contractuelles entre
            AutoDiag EU (société pas encore immatriculée), Route du Jura 10, 2926
            Boncourt, Suisse (ci-après &laquo; l&apos;Éditeur &raquo;) et
            toute personne physique ou morale souhaitant souscrire à
            l&apos;offre Premium de l&apos;application AutoDiag EU (ci-après
            &laquo; l&apos;Utilisateur &raquo;).
          </p>
          <p className="mt-3">
            En souscrivant à l&apos;offre Premium, l&apos;Utilisateur déclare
            avoir pris connaissance des présentes CGV et les accepter sans
            réserve.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">
            2. Description du produit
          </h2>
          <p>
            AutoDiag EU est une application mobile de diagnostic automobile
            disponible sur Android (Google Play Store). L&apos;application
            propose :
          </p>
          <ul className="mt-3 list-inside list-disc space-y-2">
            <li>
              <strong className="text-white">Version gratuite :</strong> lecture
              illimitée des codes défaut, 4 PIDs en temps réel, 1 scan audio
              moteur et 1 scan audio habitacle par semaine, 3 questions IA
              par jour, historique 7 jours
            </li>
            <li>
              <strong className="text-white">Version Premium :</strong> toutes
              les fonctionnalités en illimité — scans audio, PIDs, effacement
              de codes, devis réparation, pré-contrôle technique 5 pays,
              export PDF, IA mécanicien illimitée,
              historique illimité
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">
            3. Tarification
          </h2>
          <div className="rounded-2xl border border-cyan/20 bg-cyan/5 p-6">
            <p className="mb-2 text-2xl font-bold text-white">
              Premium : 49 CHF / an
            </p>
            <p>
              Prix toutes taxes comprises. La TVA suisse de 8,1% est incluse
              dans le prix affiché. Le prix peut varier légèrement selon votre
              pays de résidence en raison des politiques tarifaires de Google
              Play.
            </p>
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">
            4. Essai gratuit
          </h2>
          <p>
            L&apos;Utilisateur bénéficie d&apos;un essai gratuit de 7 jours
            pour la version Premium. Pendant cette période, toutes les
            fonctionnalités Premium sont accessibles sans restriction. Aucune
            carte bancaire n&apos;est requise pour commencer l&apos;essai.
          </p>
          <p className="mt-3">
            À l&apos;issue de la période d&apos;essai, l&apos;Utilisateur sera
            invité à souscrire un abonnement Premium. Sans souscription,
            l&apos;accès revient automatiquement à la version gratuite, sans
            perte des diagnostics précédemment effectués (dans la limite de
            la durée de rétention du plan gratuit).
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">
            5. Facturation et paiement
          </h2>
          <p>
            La facturation est gérée exclusivement par{" "}
            <strong className="text-white">Google Play Billing</strong>.
            L&apos;Éditeur n&apos;a pas accès à vos informations de paiement
            (carte bancaire, compte Google Pay). Le paiement est débité via
            le compte Google Play de l&apos;Utilisateur.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">
            6. Renouvellement automatique
          </h2>
          <p>
            L&apos;abonnement Premium est renouvelé automatiquement à chaque
            échéance annuelle. L&apos;Utilisateur est notifié par Google Play
            avant chaque renouvellement. Le montant est débité au tarif en
            vigueur au moment du renouvellement.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">
            7. Annulation de l&apos;abonnement
          </h2>
          <p>
            L&apos;Utilisateur peut annuler son abonnement à tout moment
            directement depuis le{" "}
            <strong className="text-white">Google Play Store</strong> :
          </p>
          <ol className="mt-3 list-inside list-decimal space-y-2">
            <li>Ouvrir le Google Play Store sur votre appareil Android</li>
            <li>
              Appuyer sur votre photo de profil en haut à droite, puis sur
              &laquo; Paiements et abonnements &raquo;
            </li>
            <li>Sélectionner &laquo; Abonnements &raquo;</li>
            <li>Sélectionner AutoDiag EU</li>
            <li>Appuyer sur &laquo; Annuler l&apos;abonnement &raquo;</li>
          </ol>
          <p className="mt-3">
            L&apos;annulation prend effet à la fin de la période de
            facturation en cours. L&apos;Utilisateur conserve l&apos;accès
            Premium jusqu&apos;à cette date.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">
            8. Politique de remboursement
          </h2>
          <p>La politique de remboursement est la suivante :</p>
          <ul className="mt-3 list-inside list-disc space-y-2">
            <li>
              <strong className="text-white">
                Dans les 48 heures suivant l&apos;achat :
              </strong>{" "}
              remboursement automatique via Google Play, sans justification
              nécessaire
            </li>
            <li>
              <strong className="text-white">Après 48 heures :</strong>{" "}
              remboursement sur demande motivée auprès de notre service client
              à{" "}
              <a
                href="mailto:info@autodiag-eu.com"
                className="text-cyan hover:underline"
              >
                info@autodiag-eu.com
              </a>
              . Chaque demande est examinée individuellement.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">
            9. Droit de rétractation (UE)
          </h2>
          <p>
            Conformément à la directive européenne 2011/83/UE relative aux
            droits des consommateurs, les Utilisateurs résidents de l&apos;Union
            européenne disposent d&apos;un droit de rétractation de{" "}
            <strong className="text-white">14 jours</strong> à compter de la
            date de souscription de l&apos;abonnement.
          </p>
          <p className="mt-3">
            Pour exercer ce droit, envoyez un email à{" "}
            <a
              href="mailto:info@autodiag-eu.com"
              className="text-cyan hover:underline"
            >
              info@autodiag-eu.com
            </a>{" "}
            en indiquant clairement votre volonté de vous rétracter, accompagnée
            de votre identifiant Google Play ou de l&apos;email associé à
            votre compte. Le remboursement sera effectué dans les 14 jours
            suivant la réception de votre demande.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">
            10. Âge minimum
          </h2>
          <p>
            L&apos;utilisation de l&apos;application AutoDiag EU et la
            souscription à l&apos;offre Premium sont réservées aux personnes
            âgées de <strong className="text-white">18 ans et plus</strong>.
            En souscrivant, l&apos;Utilisateur déclare avoir atteint cet âge
            minimum.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">
            11. Limitation de responsabilité
          </h2>
          <p>
            L&apos;application AutoDiag EU fournit des informations de
            diagnostic à titre indicatif. Ces informations ne remplacent en
            aucun cas l&apos;avis d&apos;un mécanicien professionnel qualifié.
            L&apos;Éditeur ne saurait être tenu responsable des décisions
            prises par l&apos;Utilisateur sur la base des diagnostics fournis
            par l&apos;application, ni des dommages directs ou indirects qui
            pourraient en résulter.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">
            12. Modification des CGV
          </h2>
          <p>
            L&apos;Éditeur se réserve le droit de modifier les présentes CGV
            à tout moment. Les modifications prennent effet dès leur
            publication sur le site. L&apos;Utilisateur sera informé de toute
            modification substantielle par email ou notification dans
            l&apos;application au moins 30 jours avant l&apos;entrée en
            vigueur des nouvelles conditions.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">
            13. Droit applicable et juridiction
          </h2>
          <p>
            Les présentes CGV sont soumises au droit suisse. Tout litige
            relatif à l&apos;interprétation ou à l&apos;exécution des présentes
            CGV sera soumis à la compétence exclusive des{" "}
            <strong className="text-white">
              tribunaux du Canton du Jura, Suisse
            </strong>
            , sous réserve des dispositions impératives de protection du
            consommateur applicables dans le pays de résidence de
            l&apos;Utilisateur.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-white">Contact</h2>
          <p>
            Pour toute question relative aux présentes conditions générales de
            vente, contactez-nous à{" "}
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
