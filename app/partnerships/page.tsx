"use client";

import { AppShell } from "@/components/app-shell";
import { SectionHeader } from "@/components/section-header";
import { Badge, Card } from "@/components/ui";
import seedContacts from "@/data/contacts.json";
import type { Contact } from "@/lib/types";
import { useLocalData } from "@/lib/use-local-data";

function tone(type: string) {
  if (type === "partner") return "green" as const;
  if (type === "mentor" || type === "reference") return "amber" as const;
  return "blue" as const;
}

export default function PartnershipsPage() {
  const [contacts] = useLocalData<Contact[]>("elenii-contacts", seedContacts as Contact[]);
  const partners = contacts.filter((contact) => contact.relationshipType === "partner");
  const advisors = contacts.filter((contact) => contact.relationshipType !== "partner");

  return (
    <AppShell>
      <SectionHeader title="Partnerships / CRM" description="Track partners, mentors, references, advisors, funders, media, and government contacts without overstating relationships." />
      <div className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm font-semibold text-amber-900">
        Partners are separated from mentors and references so proposal language does not imply implementation partnerships where none are confirmed.
      </div>
      <h2 className="mb-3 text-xl font-bold text-ink">Implementation Partners</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        {partners.map((contact) => <ContactCard key={contact.id} contact={contact} />)}
      </div>
      <h2 className="mb-3 mt-8 text-xl font-bold text-ink">Mentors, References, and Advisors</h2>
      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {advisors.map((contact) => <ContactCard key={contact.id} contact={contact} />)}
      </div>
    </AppShell>
  );
}

function ContactCard({ contact }: { contact: Contact }) {
  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-ink">{contact.name}</h3>
          <p className="mt-1 text-sm font-semibold text-slate-600">{contact.organization}</p>
        </div>
        <Badge tone={tone(contact.relationshipType)}>{contact.relationshipType}</Badge>
      </div>
      <p className="mt-3 text-sm font-semibold text-slate-700">{contact.role}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{contact.notes}</p>
      <div className="mt-4 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
        <p><strong>Last contact:</strong> {contact.lastContact}</p>
        <p><strong>Next follow-up:</strong> {contact.nextFollowUp}</p>
      </div>
    </Card>
  );
}
