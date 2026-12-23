/** @typedef {{ id: string, name: string, organization: string, qualification: string, notes: string, reviewComplete: boolean, createdAt: number }} Lead */

/**
 * Validate the local-only lead form. No phone number is collected because this
 * reference app has no documented call-start operation.
 * @param {{ name: string, organization: string, qualification: string }} input
 * @returns {{ ok: true } | { ok: false, message: string }}
 */
export function validateLead(input) {
  if (!input.name.trim()) return { ok: false, message: 'Enter a lead name.' };
  if (!input.organization.trim()) return { ok: false, message: 'Enter an organization.' };
  if (!input.qualification.trim()) return { ok: false, message: 'Enter a qualification criterion.' };
  if (input.name.trim().length > 80 || input.organization.trim().length > 100 || input.qualification.trim().length > 160) {
    return { ok: false, message: 'One or more fields are too long.' };
  }
  return { ok: true };
}

/** @param {string} name @param {string} organization @param {string} qualification @param {string} notes @param {() => string} makeId */
export function createLead(name, organization, qualification, notes, makeId = () => globalThis.crypto.randomUUID()) {
  const input = { name, organization, qualification };
  const validation = validateLead(input);
  if (!validation.ok) throw new Error(validation.message);
  return {
    id: makeId(),
    name: name.trim(),
    organization: organization.trim(),
    qualification: qualification.trim(),
    notes: notes.trim(),
    reviewComplete: false,
    createdAt: Date.now(),
  };
}

/** A truthful capability marker: no documented call operation is implemented. */
export function getCallCapability() {
  return {
    available: false,
    reason: 'Call initiation is unavailable: the supplied Telentir public reference does not document a call-start API or SDK method.',
  };
}
