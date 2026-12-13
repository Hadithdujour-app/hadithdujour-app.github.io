import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import CoranQuiz from "./CoranQuiz";

export const metadata: Metadata = { title: "Le Coran par thèmes" };

export default function Coran() {
  return (
    <div className="space-y-5">
      <PageHeader title="Le Coran par thèmes" subtitle="Argent, amour, liberté, famille, Paradis, Enfer, savoir…" />
      <CoranQuiz />
    </div>
  );
}
