import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import BasesQuiz from "./BasesQuiz";

export const metadata: Metadata = { title: "Quiz : les bases de l'islam" };

export default function Bases() {
  return (
    <div className="space-y-5">
      <PageHeader title="Les bases de l'islam" subtitle="Des quiz à trois niveaux : piliers, foi, Coran, Paradis, histoire…" />
      <BasesQuiz />
    </div>
  );
}
