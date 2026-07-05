"use client";

import { Wand2 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { CopyButton } from "@/components/copy-button";
import { SectionHeader } from "@/components/section-header";
import { Button, Card, Field, Select } from "@/components/ui";
import seedDossier from "@/data/dossier.json";
import seedGrants from "@/data/grants.json";
import type { DossierSection, Grant } from "@/lib/types";
import { useLocalData } from "@/lib/use-local-data";

const questions = [
  ["Describe your organization", ["organization-summary"]],
  ["Describe the problem", ["problem-statement"]],
  ["Describe your solution", ["solution-description"]],
  ["What makes it innovative?", ["innovation"]],
  ["Traction", ["impact"]],
  ["Team", ["team"]],
  ["Partnerships", ["partnerships"]],
  ["Risks", ["risks"]],
  ["Budget summary", ["business-model"]]
];

export default function ApplicationBuilderPage() {
  const [grants] = useLocalData<Grant[]>("elenii-grants", seedGrants as Grant[]);
  const [dossier] = useLocalData<DossierSection[]>("elenii-dossier", seedDossier as DossierSection[]);
  const [selectedGrant, setSelectedGrant] = useLocalData("elenii-selected-grant", (seedGrants as Grant[])[0].id);
  const [drafted, setDrafted] = useLocalData("elenii-drafted", false);
  const grant = grants.find((item) => item.id === selectedGrant) ?? grants[0];

  function answerFor(ids: string[]) {
    const text = ids
      .map((id) => dossier.find((section) => section.id === id)?.body)
      .filter(Boolean)
      .join("\n\n");
    return `${text}\n\nFor ${grant?.name}, this should be tailored to the funder's language, eligibility rules, and requested word count before submission.`;
  }

  return (
    <AppShell>
      <SectionHeader title="Application Builder" description="Generate first-pass proposal answers from the stored dossier, then copy them into grant forms for refinement." />
      <Card>
        <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <Field label="Select grant">
            <Select value={selectedGrant} onChange={(event) => setSelectedGrant(event.target.value)}>
              {grants.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </Select>
          </Field>
          <Button type="button" onClick={() => setDrafted(true)}><Wand2 size={16} aria-hidden />Generate Draft</Button>
        </div>
      </Card>
      <div className="mt-6 grid gap-4">
        {questions.map(([question, ids]) => {
          const answer = drafted ? answerFor(ids as string[]) : "Click Generate Draft to create an answer from the official dossier.";
          return (
            <Card key={question as string}>
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <h2 className="text-lg font-bold text-ink">{question}</h2>
                {drafted && <CopyButton text={answer} label="Copy answer" />}
              </div>
              <p className="whitespace-pre-line text-sm leading-7 text-slate-700">{answer}</p>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}
