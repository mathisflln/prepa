import { LegalLayout } from '@/components/legal-layout'

export const metadata = {
  title: 'Politique de confidentialité — Cours de Prépa',
}

export default function ConfidentialitePage() {
  return (
    <LegalLayout title="Politique de confidentialité" lastUpdated="04/08/2026">
      <section>
        <h2>1. Responsable du traitement</h2>
        <p>
          Le responsable du traitement des données collectées sur le site « Cours de Prépa » est{' '}
          <strong>Mathis FOLLIN</strong>, joignable à l&apos;adresse <strong>mathis.follin@free.fr</strong>. Le
          Site est un projet personnel et non commercial ; il n&apos;est pas ouvert au public et n&apos;a pas
          vocation à collecter des données au-delà de ce qui est strictement nécessaire à son fonctionnement.
        </p>
      </section>

      <section>
        <h2>2. Données collectées</h2>
        <p>Dans le cadre de la création et de la gestion d&apos;un compte (créé uniquement par invitation), les données suivantes sont traitées :</p>
        <ul>
          <li>adresse email ;</li>
          <li>mot de passe (stocké de façon chiffrée, jamais en clair) ;</li>
          <li>
            données techniques de connexion nécessaires au maintien de la session (jeton d&apos;authentification).
          </li>
        </ul>
        <p>Aucune autre donnée personnelle n&apos;est demandée ou collectée à des fins commerciales, publicitaires ou de profilage.</p>
      </section>

      <section>
        <h2>3. Finalités du traitement</h2>
        <p>Ces données sont utilisées exclusivement pour :</p>
        <ul>
          <li>authentifier les utilisateurs et sécuriser l&apos;accès au Site ;</li>
          <li>réserver la consultation des documents aux seules personnes invitées ;</li>
          <li>assurer la sécurité et le bon fonctionnement du service (prévention des accès non autorisés).</li>
        </ul>
      </section>

      <section>
        <h2>4. Base légale</h2>
        <p>
          Le traitement repose sur l&apos;exécution du service demandé par l&apos;utilisateur (accès à un espace
          privé sur invitation) ainsi que sur l&apos;intérêt légitime de l&apos;éditeur à sécuriser l&apos;accès à
          des contenus privés.
        </p>
      </section>

      <section>
        <h2>5. Destinataires et sous-traitants</h2>
        <p>Les données ne sont ni vendues, ni cédées, ni louées à des tiers. Elles sont uniquement traitées par les prestataires techniques suivants, nécessaires au fonctionnement du Site :</p>
        <ul>
          <li>
            <strong>Supabase</strong> — hébergement de la base de données et gestion de l&apos;authentification ;
          </li>
          <li>
            <strong>Google Drive</strong> — hébergement des fichiers de cours consultés par les utilisateurs
            authentifiés ;
          </li>
          <li>
            <strong>Vercel</strong> — hébergement de l&apos;application.
          </li>
        </ul>
        <p>Ces prestataires peuvent être localisés hors de l&apos;Union européenne ; le cas échéant, les transferts de données s&apos;appuient sur les garanties prévues par leurs clauses contractuelles types respectives.</p>
      </section>

      <section>
        <h2>6. Durée de conservation</h2>
        <p>
          Les données d&apos;un compte sont conservées tant que celui-ci est actif. En cas de suppression du compte
          (à la demande de l&apos;utilisateur ou de l&apos;éditeur), les données sont supprimées dans un délai
          raisonnable, sous réserve des durées de conservation strictement nécessaires à des fins de sécurité.
        </p>
      </section>

      <section>
        <h2>7. Cookies</h2>
        <p>
          Le Site utilise uniquement des cookies ou stockages techniques strictement nécessaires au maintien de la
          session de connexion (authentification). Aucun cookie publicitaire, de mesure d&apos;audience tiers ou de
          traçage n&apos;est utilisé à ce jour.
        </p>
      </section>

      <section>
        <h2>8. Sécurité</h2>
        <p>
          L&apos;accès aux documents est protégé par une authentification obligatoire. Les mots de passe sont
          stockés de façon chiffrée par Supabase et ne sont jamais accessibles en clair par l&apos;éditeur du Site.
        </p>
      </section>

      <section>
        <h2>9. Vos droits</h2>
        <p>Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés, vous disposez des droits suivants sur vos données :</p>
        <ul>
          <li>droit d&apos;accès et de rectification ;</li>
          <li>droit à l&apos;effacement (« droit à l&apos;oubli ») ;</li>
          <li>droit à la limitation et à l&apos;opposition du traitement ;</li>
          <li>droit à la portabilité des données.</li>
        </ul>
        <p>
          Pour exercer ces droits, contactez : <strong>mathis.follin@free.fr</strong>. Vous disposez également du droit
          d&apos;introduire une réclamation auprès de la{' '}
          <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">
            CNIL
          </a>
          .
        </p>
      </section>

      <section>
        <h2>10. Modification de la politique</h2>
        <p>
          Cette politique de confidentialité peut être mise à jour à tout moment, notamment pour refléter une
          évolution du Site ou de la réglementation. La date de dernière mise à jour figure en haut de cette page.
        </p>
      </section>

      <section>
        <h2>11. Contact</h2>
        <p>
          Pour toute question relative à cette politique ou au traitement de vos données :{' '}
          <strong>mathis.follin@free.fr</strong>.
        </p>
      </section>
    </LegalLayout>
  )
}