import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Ressources" };

const GROUPS: Array<{ title: string; items: Array<{ name: string; url: string; desc: string }> }> = [
  {
    title: "Vérifier un hadith",
    items: [
      { name: "Sunnah.com", url: "https://sunnah.com", desc: "Les grands recueils (Bukhari, Muslim, Abu Dawud, Tirmidhi, Nasa'i, Ibn Majah) en arabe et en anglais, avec numéros de référence." },
      { name: "Dorar.net – Hadith", url: "https://dorar.net/hadith", desc: "Moteur de recherche en arabe qui indique pour chaque hadith la source et l'évaluation des savants." },
      { name: "Encyclopédie du Hadith (Hadeethenc)", url: "https://hadeethenc.com", desc: "Hadiths authentiques expliqués, avec traductions en plusieurs langues dont le français." },
    ],
  },
  {
    title: "Le Coran",
    items: [
      { name: "Quran.com", url: "https://quran.com", desc: "Lecture, récitations audio, traductions et exégèses (tafsir)." },
      { name: "Quran Encyclopedia (QuranEnc)", url: "https://quranenc.com/fr", desc: "Traductions du sens du Coran, dont le français, avec notes." },
    ],
  },
  {
    title: "Apprendre et lire gratuitement",
    items: [
      { name: "IslamHouse", url: "https://islamhouse.com/fr", desc: "Livres, articles, audios et vidéos gratuits en français et dans de nombreuses langues." },
      { name: "Al-Maktaba ash-Shāmila", url: "https://shamela.ws", desc: "Grande bibliothèque numérique de livres islamiques en arabe." },
      { name: "IslamQA", url: "https://islamqa.info/fr", desc: "Questions-réponses en français, avec références." },
    ],
  },
];

export default function Ressources() {
  return (
    <div className="space-y-5">
      <PageHeader title="Ressources" subtitle="Des sites gratuits pour vérifier les sources et approfondir." />

      <p className="rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm">
        Ces sites sont indépendants de Hadith du jour : nous les proposons à titre indicatif, sans les contrôler ni garantir leur contenu. En cas de doute sur un
        point religieux, <strong>demande à une personne de science de confiance</strong>.
      </p>

      {GROUPS.map((g) => (
        <section key={g.title} className="space-y-2">
          <h2 className="section-title">{g.title}</h2>
          <ul className="space-y-2">
            {g.items.map((i) => (
              <li key={i.url}>
                <a href={i.url} target="_blank" rel="noopener noreferrer" className="card block p-4 hover:border-primary/50">
                  <span className="font-medium text-primary">{i.name} ↗</span>
                  <span className="mt-1 block text-sm text-muted">{i.desc}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="card space-y-2 p-5 text-sm">
        <h2 className="section-title">Comment vérifier un hadith de Hadith du jour ?</h2>
        <ol className="list-decimal space-y-1 pl-5 text-ink/90">
          <li>Sur la fiche, touche « vérifier ↗ » à côté de la référence : tu arrives sur le même numéro dans sunnah.com.</li>
          <li>Compare le texte arabe et le degré d'authenticité indiqués.</li>
          <li>Les traductions françaises de Hadith du jour sont des traductions du sens : compare-les avec une source en français comme l'Encyclopédie du Hadith.</li>
        </ol>
      </section>
    </div>
  );
}
