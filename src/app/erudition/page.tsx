import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui";
import { BASICS } from "@/content/basics";
import { CORAN_QS, THEMES } from "@/content/coran";

export const metadata: Metadata = { title: "Érudition" };

export default function Erudition() {
  return (
    <div className="space-y-5">
      <PageHeader title="Érudition" subtitle="ʿIlm · العلم — développe ton savoir, pas à pas." />
      <div className="space-y-3">
        <Link href="/bases" className="card block p-4 transition hover:-translate-y-0.5 hover:border-primary/40">
          <div className="flex items-center justify-between">
            <div className="font-display text-xl font-semibold">Les bases de l'islam</div>
            <span className="text-xs text-muted">{BASICS.length} questions · 3 niveaux</span>
          </div>
          <p className="mt-1 text-sm text-muted">Piliers, foi, Coran, Paradis, histoire : de débutant à avancé.</p>
        </Link>
        <Link href="/erudition/coran" className="card block p-4 transition hover:-translate-y-0.5 hover:border-primary/40">
          <div className="flex items-center justify-between">
            <div className="font-display text-xl font-semibold">Le Coran par thèmes</div>
            <span className="text-xs text-muted">{CORAN_QS.length} questions · {THEMES.length} thèmes</span>
          </div>
          <p className="mt-1 text-sm text-muted">{THEMES.map((t) => t.name).join(", ")}. Chaque question s'appuie sur un verset affiché avec sa traduction.</p>
        </Link>
      </div>
      <p className="text-xs text-muted">
        Les textes du Coran viennent de quran.com (traduction Hamidullah). Les formulations des questions restent à relire par une personne de science ;
        ces quiz aident à apprendre, ils ne remplacent ni un enseignant ni un avis juridique.
      </p>
    </div>
  );
}
