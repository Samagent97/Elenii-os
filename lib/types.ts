export type DossierSection = {
  id: string;
  title: string;
  body: string;
};

export type Grant = {
  id: string;
  name: string;
  url: string;
  deadline: string;
  fundingAmount: string;
  eligibility: string;
  category: string;
  status: string;
  fitScore: number;
};

export type Contact = {
  id: string;
  name: string;
  organization: string;
  role: string;
  relationshipType: string;
  notes: string;
  lastContact: string;
  nextFollowUp: string;
};

export type Metric = {
  id: string;
  label: string;
  value: string;
  status: string;
};

export type EvidenceItem = {
  id: string;
  title: string;
  type: string;
  status: string;
  notes: string;
};

export type ResearchIdea = {
  id: string;
  title: string;
  abstract: string;
  status: string;
  venue: string;
};
