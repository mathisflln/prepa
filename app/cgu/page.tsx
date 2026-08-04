import { LegalLayout } from '@/components/legal-layout'

export const metadata = {
  title: 'CGU — Cours de Prépa',
}

export default function CGUPage() {
  return (
    <LegalLayout title="Conditions générales d'utilisation" lastUpdated="04/08/2026">
      <section>
        <h2>1. Objet</h2>
        <p>
          Les présentes conditions générales d&apos;utilisation (« CGU ») ont pour objet de définir les modalités
          d&apos;accès et d&apos;utilisation du site « Cours de Prépa » (le « Site »), plateforme privée permettant
          de consulter des documents pédagogiques (cours, TD, DS, DM) destinés aux classes préparatoires PTSI et PT.
        </p>
        <p>
          Le Site est édité à titre personnel et non commercial par <strong>Mathis FOLLIN</strong>, joignable à
          l&apos;adresse <strong>mathis.follin@free.fr</strong>. Toute utilisation du Site implique l&apos;acceptation
          pleine et entière des présentes CGU.
        </p>
      </section>

      <section>
        <h2>2. Accès au service</h2>
        <p>
          L&apos;accès au Site est strictement réservé aux personnes disposant d&apos;un compte utilisateur. La
          création d&apos;un compte n&apos;est pas ouverte au public : elle se fait uniquement sur invitation de
          l&apos;éditeur du Site. Il n&apos;existe aucune inscription libre ou automatique.
        </p>
        <p>
          L&apos;éditeur se réserve le droit de refuser, suspendre ou révoquer l&apos;accès à toute personne, à tout
          moment et sans justification, notamment en cas de non-respect des présentes CGU.
        </p>
      </section>

      <section>
        <h2>3. Compte utilisateur</h2>
        <p>
          Chaque utilisateur est responsable de la confidentialité de ses identifiants de connexion (email et mot de
          passe). Le compte est strictement personnel et ne doit être ni partagé, ni cédé, ni prêté à un tiers, y
          compris à d&apos;autres élèves n&apos;ayant pas été invités.
        </p>
        <p>
          Toute activité réalisée depuis un compte est présumée être le fait de son titulaire. En cas de perte, de
          vol ou d&apos;utilisation non autorisée de ses identifiants, l&apos;utilisateur doit en informer l&apos;éditeur
          sans délai.
        </p>
      </section>

      <section>
        <h2>4. Contenus et propriété intellectuelle</h2>
        <p>
          Les documents mis à disposition sur le Site (cours, énoncés, corrigés, supports divers) sont protégés au
          titre du droit d&apos;auteur et/ou de la propriété intellectuelle. Ils sont fournis à titre strictement
          privé, dans un cadre pédagogique restreint aux personnes invitées.
        </p>
        <p>Il est strictement interdit, sans autorisation préalable et écrite de l&apos;éditeur, de :</p>
        <ul>
          <li>copier, télécharger massivement, revendre ou céder à titre onéreux tout ou partie des documents ;</li>
          <li>
            diffuser, publier ou republier les documents sur un autre site, une plateforme publique, un réseau
            social, un groupe de messagerie ou tout autre support accessible à des tiers non invités ;
          </li>
          <li>partager les liens d&apos;accès aux documents en dehors du cercle des utilisateurs autorisés ;</li>
          <li>exploiter les documents à des fins commerciales.</li>
        </ul>
        <p>
          Un usage strictement personnel et privé (consultation, impression pour révision individuelle) est en
          revanche autorisé.
        </p>
      </section>

      <section>
        <h2>5. Manquements et sanctions</h2>
        <p>
          Tout manquement aux présentes CGU, notamment en matière de partage ou de diffusion non autorisée des
          documents, peut entraîner la suspension ou la suppression immédiate du compte concerné, sans préavis, et
          sans préjudice d&apos;éventuelles poursuites en cas de violation du droit d&apos;auteur.
        </p>
      </section>

      <section>
        <h2>6. Disponibilité et responsabilité</h2>
        <p>
          Le Site est un projet personnel, fourni « en l&apos;état » et sans garantie de disponibilité continue,
          d&apos;absence d&apos;erreurs ou d&apos;exactitude pédagogique des documents partagés. L&apos;éditeur ne
          saurait être tenu responsable d&apos;une interruption temporaire ou durable du service, ni de l&apos;usage
          fait des documents par un utilisateur.
        </p>
      </section>

      <section>
        <h2>7. Modification des CGU</h2>
        <p>
          L&apos;éditeur peut modifier les présentes CGU à tout moment. Les utilisateurs seront informés de toute
          modification substantielle. La poursuite de l&apos;utilisation du Site après modification vaut acceptation
          des nouvelles CGU.
        </p>
      </section>

      <section>
        <h2>8. Droit applicable</h2>
        <p>
          Les présentes CGU sont soumises au droit français. En cas de litige, une solution amiable sera recherchée
          en priorité.
        </p>
      </section>

      <section>
        <h2>9. Contact</h2>
        <p>
          Pour toute question relative aux présentes CGU : <strong>mathis.follin@free.fr</strong>.
        </p>
      </section>
    </LegalLayout>
  )
}