import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui";
import BasesQuiz from "./BasesQuiz";

export const metadata: Metadata = { title: "Quiz : les bases de l'islam" };

export default function Bases() {
  return (
    <div className="space-y-5">
      <Link href="/erudition" className="text-sm text-muted hover:text-ink">← Érudition</Link>
      <PageHeader title="Les bases de l'islam" subtitle="Des quiz à trois niveaux : piliers, foi, Coran, Paradis, histoire…" />
      <BasesQuiz />
    </div>
  );
}
