'use client';

import { FormEvent, useState } from 'react';
import { createLead, getCallCapability, type Lead } from '@/lib/workflow';

export default function Home() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [qualification, setQualification] = useState('');
  const [notes, setNotes] = useState('');
  const [objective, setObjective] = useState('Understand whether the organization has a need that fits our offering.');
  const [error, setError] = useState('');
  const capability = getCallCapability();

  function addLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    try {
      const lead = createLead(name, organization, qualification, notes);
      setLeads((current) => [lead, ...current]);
      setName('');
      setOrganization('');
      setQualification('');
      setNotes('');
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : 'Unable to add this lead. Check the fields and try again.');
    }
  }

  function toggleReview(id: string) {
    setLeads((current) => current.map((lead) => lead.id === id ? { ...lead, reviewComplete: !lead.reviewComplete } : lead));
  }

  return (
    <main className="shell">
      <header className="topbar">
        <a href="#top" className="brand" aria-label="Telentir outbound qualification home"><span className="brand-mark">T</span> telentir <span className="brand-divider">/</span> workflow lab</a>
        <a className="docs-link" href="https://telentir.com/docs" target="_blank" rel="noreferrer">Telentir docs <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="eyebrow"><span className="pulse" /> OUTBOUND QUALIFICATION · REFERENCE APP</div>
        <h1>Make the workflow<br /><span>inspectable.</span></h1>
        <p className="intro">Prepare a qualification queue, define what a conversation should learn, and keep human review visible. This demo does not place calls or contact leads.</p>
        <div className="hero-meta"><span>Built with Telentir</span><span className="meta-dot">·</span><span>Local session only</span><span className="meta-dot">·</span><span>No live API connection</span></div>
      </section>

      <section className="capability" aria-labelledby="capability-title">
        <div className="status-icon" aria-hidden="true">!</div>
        <div className="capability-copy"><h2 id="capability-title">Call initiation unavailable</h2><p>{capability.reason} Queue entries are kept in this browser session only.</p></div>
        <span className="status-pill">NOT CONNECTED</span>
      </section>

      <div className="workspace">
        <section className="panel setup-panel" aria-labelledby="setup-title">
          <div className="panel-heading"><div><p className="step">01 / PREPARE</p><h2 id="setup-title">Qualification setup</h2></div><span className="panel-index">SETUP</span></div>
          <label className="field-label" htmlFor="objective">Call objective</label>
          <textarea id="objective" className="objective" value={objective} onChange={(event) => setObjective(event.target.value)} maxLength={500} rows={3} />
          <p className="field-hint">A local planning note only; it is not sent to Telentir.</p>
          <div className="divider" />
          <div className="panel-heading compact"><div><p className="step">LEAD INTAKE</p><h3>Add a qualification record</h3></div></div>
          <form onSubmit={addLead} noValidate>
            <div className="form-grid">
              <div className="form-field"><label htmlFor="lead-name">Lead name <span>*</span></label><input id="lead-name" value={name} onChange={(event) => setName(event.target.value)} maxLength={80} autoComplete="off" placeholder="Name for your local record" /></div>
              <div className="form-field"><label htmlFor="organization">Organization <span>*</span></label><input id="organization" value={organization} onChange={(event) => setOrganization(event.target.value)} maxLength={100} autoComplete="organization" placeholder="Company or organization" /></div>
            </div>
            <div className="form-field"><label htmlFor="qualification">Qualification criterion <span>*</span></label><input id="qualification" value={qualification} onChange={(event) => setQualification(event.target.value)} maxLength={160} placeholder="What should a human verify?" /></div>
            <div className="form-field"><label htmlFor="notes">Internal notes <span className="optional">OPTIONAL</span></label><textarea id="notes" value={notes} onChange={(event) => setNotes(event.target.value)} maxLength={500} rows={2} placeholder="Avoid sensitive personal information." /></div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="primary-button" type="submit">Add to local queue <span aria-hidden="true">→</span></button>
          </form>
          <p className="privacy-note"><span aria-hidden="true">⌁</span> Entries are memory-only. Refreshing or closing this page clears them.</p>
        </section>

        <section className="panel queue-panel" aria-labelledby="queue-title">
          <div className="panel-heading"><div><p className="step">02 / REVIEW</p><h2 id="queue-title">Lead queue</h2></div><span className="count">{leads.length.toString().padStart(2, '0')}</span></div>
          <div className="queue-summary"><span>LOCAL RECORDS</span><span className="summary-line" /><span>NO CALLS PLACED</span></div>
          {leads.length === 0 ? (
            <div className="empty-state"><div className="empty-glyph" aria-hidden="true">＋</div><h3>Your queue is clear</h3><p>Add a record on the left to inspect the qualification and review flow. Nothing is loaded from a service or filled with sample lead data.</p></div>
          ) : (
            <ul className="lead-list">
              {leads.map((lead) => (
                <li className="lead-card" key={lead.id}>
                  <div className="lead-top"><div className="avatar" aria-hidden="true">{lead.name.slice(0, 1).toUpperCase()}</div><div className="lead-ident"><h3>{lead.name}</h3><p>{lead.organization}</p></div><span className={`review-tag ${lead.reviewComplete ? 'done' : ''}`}>{lead.reviewComplete ? 'REVIEWED' : 'NEEDS REVIEW'}</span></div>
                  <div className="criterion"><span>QUALIFICATION CHECK</span><p>{lead.qualification}</p></div>
                  {lead.notes && <p className="lead-notes">{lead.notes}</p>}
                  <div className="outcome"><span>CALL OUTCOME</span><strong><i /> Unavailable — no call placed</strong></div>
                  <button type="button" className="review-button" onClick={() => toggleReview(lead.id)}>{lead.reviewComplete ? 'Reopen internal review' : 'Mark intake record reviewed'} <span aria-hidden="true">↗</span></button>
                </li>
              ))}
            </ul>
          )}
          <div className="trigger-box"><div><p className="trigger-label">CALL TRIGGER</p><p className="trigger-copy">Disabled until a documented, server-side Telentir call operation is configured.</p></div><button type="button" className="trigger-button" disabled aria-disabled="true">Start call <span aria-hidden="true">↗</span></button></div>
        </section>
      </div>

      <footer><span>REFERENCE IMPLEMENTATION · NOT A LIVE CALL SYSTEM</span><a href="https://telentir.com" target="_blank" rel="noreferrer">Explore Telentir <span aria-hidden="true">↗</span></a></footer>
    </main>
  );
}
