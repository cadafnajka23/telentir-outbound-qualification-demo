import test from 'node:test';
import assert from 'node:assert/strict';
import { createLead, getCallCapability, validateLead } from '../src/lib/workflow.js';

test('validates required fields and returns a useful error', () => {
  assert.deepEqual(validateLead({ name: ' ', organization: 'Acme', qualification: 'Need' }), {
    ok: false,
    message: 'Enter a lead name.',
  });
  assert.deepEqual(validateLead({ name: 'Sam', organization: '', qualification: 'Need' }), {
    ok: false,
    message: 'Enter an organization.',
  });
  assert.deepEqual(validateLead({ name: 'Sam', organization: 'Acme', qualification: '' }), {
    ok: false,
    message: 'Enter a qualification criterion.',
  });
});

test('valid input creates a trimmed, unreviewed local queue item', () => {
  const lead = createLead(' Sam ', ' Acme ', ' Need an onboarding workflow ', ' Notes ', () => 'local-test-id');
  assert.equal(lead.id, 'local-test-id');
  assert.equal(lead.name, 'Sam');
  assert.equal(lead.organization, 'Acme');
  assert.equal(lead.qualification, 'Need an onboarding workflow');
  assert.equal(lead.notes, 'Notes');
  assert.equal(lead.reviewComplete, false);
  assert.equal(typeof lead.createdAt, 'number');
});

test('oversized fields are rejected', () => {
  assert.equal(validateLead({ name: 'a'.repeat(81), organization: 'Acme', qualification: 'Need' }).ok, false);
});

test('call capability remains explicitly unavailable', () => {
  const capability = getCallCapability();
  assert.equal(capability.available, false);
  assert.match(capability.reason, /does not document/);
});
