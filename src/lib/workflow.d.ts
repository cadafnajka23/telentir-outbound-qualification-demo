export type Lead = {
  id: string;
  name: string;
  organization: string;
  qualification: string;
  notes: string;
  reviewComplete: boolean;
  createdAt: number;
};

export function validateLead(input: { name: string; organization: string; qualification: string }): { ok: true } | { ok: false; message: string };
export function createLead(name: string, organization: string, qualification: string, notes: string, makeId?: () => string): Lead;
export function getCallCapability(): { available: false; reason: string };
