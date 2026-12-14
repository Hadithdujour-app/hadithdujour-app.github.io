import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { Ornament } from "@/components/Ornament";

export const metadata: Metadata = { title: "À propos" };

export default function APropos() {
  return (
    <div className="space-y-6">
      <PageHeader title="À propos de Hadith du jour" subtitle="Un petit compagnon spirituel numérique : un hadith par jour, à comprendre et à mémoriser." />
      <section className="card space-y-3 p-6 text-[16px] leading-relaxed">
        <p>
          Hadith du jour t'accompagne chaque jour avec <strong>un hadith du Prophète Muhammad ﷺ</strong> : le découvrir, le comprendre, le mémoriser grâce à la
          répétition espacée, et surtout chercher à l'appliquer dans ta vie. L'objectif n'est pas d'accumuler des connaissances, mais de mieux connaître la
          tradition prophétique.
        </p>
        <Ornament className="py-1" />
        <p>
          Pas de classement, pas de compétition, pas de culpabilité si tu manques un jour : on apprend pour Allah, à son rythme, avec constance.
        </p>
      </section>

      <section className="card space-y-3 p-6">
        <h2 className="section-title">Notre démarche de fiabilité</h2>
        <ul className="list-disc space-y-2 pl-5 text-[15px] text-ink/90">
          <li>Seuls des hadiths rapportés dans les recueils de référence sont proposés, avec <strong>recueil, numéro et degré d'authenticité</strong>.</li>
          <li>Le <strong>texte du hadith</strong>, sa <strong>traduction</strong> et les <strong>explications</strong> sont clairement distingués. Les explications sont des commentaires pédagogiques, jamais des paroles du Prophète ﷺ.</li>
          <li>Seuls sont affichés les hadiths dont le texte arabe et le degré ont été comparés à la fiche de l'Encyclopédie du Hadith (lien sous chaque hadith). Les traductions maison, explications, leçons, exemples et questions sont rédigés par l'équipe et <strong>n'ont pas encore été relus par une personne de science</strong> : ils sont à lire comme des aides pédagogiques.</li>
          <li>Une intelligence artificielle peut aider à proposer des questions ou des résumés, mais ne crée ni n'attribue jamais de paroles au Prophète ﷺ.</li>
          <li>La plateforme démarre volontairement avec un <strong>petit ensemble</strong> de hadiths très connus, plutôt que d'être remplie artificiellement.</li>
        </ul>
        <p className="rounded-xl bg-gold/10 p-3 text-sm">
          Les traductions françaises sont des traductions du <em>sens</em> et peuvent différer légèrement d'une édition à l'autre. En cas de doute sur un
          point de religion, consulte un savant de confiance et le recueil d'origine.
        </p>
      </section>

      <section className="card space-y-3 p-6">
        <h2 className="section-title">Comment fonctionne la mémorisation ?</h2>
        <p className="text-[15px]">
          Chaque hadith découvert revient à J+1, J+4, J+7, J+14 et J+30, avec des intervalles qui s'adaptent à tes réponses. Un hadith n'est considéré comme
          « mémorisé » qu'après plusieurs révisions réussies sur des jours différents : lire un texte ou réussir un seul quiz ne suffit pas.
          Les quiz du jour mesurent la compréhension ; les révisions mesurent la mémoire.
        </p>
      </section>

      <section className="card space-y-2 p-6 text-sm text-muted">
        <h2 className="section-title text-ink">Vie privée</h2>
        <p>
          Tes données de progression ne sont visibles que de toi (règles de sécurité au niveau de la base de données). Aucune publicité, aucun traceur.
          Tu peux exporter ou effacer tes données depuis ton profil.
        </p>
        <p>Qu'Allah mette la baraka dans ce projet et le rende bénéfique pour le plus grand nombre.</p>
      </section>
    </div>
  );
}
