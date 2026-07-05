"use client";

import { AppShell } from "@/components/app-shell";
import { SectionHeader } from "@/components/section-header";
import { Badge, Card, Field, Input, Select } from "@/components/ui";
import { useLocalData } from "@/lib/use-local-data";

type Settings = {
  organization: string;
  flagship: string;
  officialReach: string;
  statesReached: string;
  aiProvider: string;
  githubRepo: string;
};

const defaults: Settings = {
  organization: "Project Elenii LTD",
  flagship: "Elenii Shepherd",
  officialReach: "2,000+ people with visual impairments reached",
  statesReached: "To verify",
  aiProvider: "Placeholder - connect API later",
  githubRepo: "git@github.com:Samagent97/Elenii-os.git"
};

export default function SettingsPage() {
  const [settings, setSettings] = useLocalData<Settings>("elenii-settings", defaults);

  return (
    <AppShell>
      <SectionHeader title="Settings" description="Organization profile, official numbers, AI provider placeholder, and repository metadata." />
      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <h2 className="text-lg font-bold text-ink">Organization Profile</h2>
          <div className="mt-4 grid gap-3">
            <Field label="Organization"><Input value={settings.organization} onChange={(event) => setSettings({ ...settings, organization: event.target.value })} /></Field>
            <Field label="Flagship venture"><Input value={settings.flagship} onChange={(event) => setSettings({ ...settings, flagship: event.target.value })} /></Field>
            <Field label="GitHub repo"><Input value={settings.githubRepo} onChange={(event) => setSettings({ ...settings, githubRepo: event.target.value })} /></Field>
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-bold text-ink">Official Numbers</h2>
          <div className="mt-4 grid gap-3">
            <Field label="Official reach"><Input value={settings.officialReach} onChange={(event) => setSettings({ ...settings, officialReach: event.target.value })} /></Field>
            <Field label="States reached"><Input value={settings.statesReached} onChange={(event) => setSettings({ ...settings, statesReached: event.target.value })} /></Field>
          </div>
        </Card>
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-ink">AI Provider</h2>
            <Badge tone="amber">Placeholder</Badge>
          </div>
          <div className="mt-4">
            <Field label="Provider"><Select value={settings.aiProvider} onChange={(event) => setSettings({ ...settings, aiProvider: event.target.value })}><option>Placeholder - connect API later</option><option>OpenAI</option><option>Azure OpenAI</option><option>Local model</option></Select></Field>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
