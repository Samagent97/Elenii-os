"use client";

import { Edit3, Save } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { CopyButton } from "@/components/copy-button";
import { SectionHeader } from "@/components/section-header";
import { Button, Card, Textarea } from "@/components/ui";
import seedDossier from "@/data/dossier.json";
import type { DossierSection } from "@/lib/types";
import { useLocalData } from "@/lib/use-local-data";

export default function OfficialDossierPage() {
  const [sections, setSections] = useLocalData<DossierSection[]>("elenii-dossier", seedDossier as DossierSection[]);
  const [editing, setEditing] = useLocalData<Record<string, boolean>>("elenii-dossier-editing", {});

  function updateBody(id: string, body: string) {
    setSections((current) => current.map((section) => (section.id === id ? { ...section, body } : section)));
  }

  return (
    <AppShell>
      <SectionHeader
        title="Official Dossier"
        description="Reusable, editable institutional narratives for grants, partner emails, accelerator forms, and pitch materials."
      />
      <div className="grid gap-4 xl:grid-cols-2">
        {sections.map((section) => (
          <Card key={section.id}>
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
              <h2 className="text-lg font-bold text-ink">{section.title}</h2>
              <div className="flex gap-2">
                <CopyButton text={section.body} />
                <Button
                  type="button"
                  variant={editing[section.id] ? "primary" : "secondary"}
                  onClick={() => setEditing((current) => ({ ...current, [section.id]: !current[section.id] }))}
                >
                  {editing[section.id] ? <Save size={16} aria-hidden /> : <Edit3 size={16} aria-hidden />}
                  {editing[section.id] ? "Save" : "Edit"}
                </Button>
              </div>
            </div>
            {editing[section.id] ? (
              <Textarea value={section.body} onChange={(event) => updateBody(section.id, event.target.value)} />
            ) : (
              <p className="text-sm leading-7 text-slate-700">{section.body}</p>
            )}
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
