import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui";
import { SectionHeader } from "@/components/section-header";

const facts = [
  ["Legal organization", "Project Elenii LTD"],
  ["Flagship venture", "Elenii Shepherd"],
  ["Focus", "Visual impairment, accessibility, inclusive education, entrepreneurship, AI for good"],
  ["Reach", "2,000+ people with visual impairments reached through outreach, demonstrations, research, and engagement"],
  ["Key partner", "DDQIC / Queen's University"],
  ["Recognition", "Microsoft Founders Hub, JLMCF, inABLE AT Village selection, Sahara Impact Fund Top 50 where applicable"]
];

export default function KnowledgeBasePage() {
  return (
    <AppShell>
      <SectionHeader title="Knowledge Base" description="Canonical facts and operating context for Project Elenii proposals and communications." />
      <div className="grid gap-4 lg:grid-cols-2">
        {facts.map(([label, value]) => (
          <Card key={label}>
            <p className="text-sm font-semibold uppercase tracking-wide text-teal">{label}</p>
            <p className="mt-3 text-base font-semibold leading-7 text-ink">{value}</p>
          </Card>
        ))}
      </div>
      <Card className="mt-6">
        <h2 className="text-lg font-bold text-ink">Language Guardrails</h2>
        <p className="mt-3 text-sm leading-6 text-slate-700">
          Use verified metrics only. Describe DDQIC / Queen&apos;s University and inABLE relationships carefully. Mentors and references such as Lori Samuels and Kevin Merges should not be described as implementation partners unless a formal partnership is confirmed.
        </p>
      </Card>
    </AppShell>
  );
}
