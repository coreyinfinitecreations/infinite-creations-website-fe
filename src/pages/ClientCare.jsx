import { useState } from 'react';
import { api } from '../lib/clientApi';

const money = (cents) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: cents % 100 ? 2 : 0,
  }).format(cents / 100);
const day = (value) =>
  new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
const monthName = (value) =>
  new Date(`${value}T12:00:00`).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
const label = (value) => value.replaceAll('_', ' ');
const thisMonth = () => new Date().toISOString().slice(0, 7) + '-01';

function Loading({ care }) {
  if (care) return null;
  return (
    <p role="status" className="portal-empty">
      Loading your care details…
    </p>
  );
}

export function OverviewPanel({ care, workspace, go }) {
  const open = workspace.tickets.filter((t) => t.status !== 'resolved').length;
  const unpaid = workspace.invoices.filter(
    (i) => i.status === 'open' && i.amount_due > 0
  ).length;
  return (
    <>
      <div className="portal-section-heading">
        <h2>Overview</h2>
      </div>
      <Loading care={care} />
      <div className="portal-projects">
        <article className="portal-card">
          <span className="portal-badge">Your plan</span>
          <h3>{care?.plan ? care.plan.name : 'No plan yet'}</h3>
          <p>
            {care?.plan
              ? `${money(care.plan.price_cents)} per ${care.plan.billing_interval} · since ${day(care.plan.started_at)}`
              : 'Contact us to get set up.'}
          </p>
          <button onClick={() => go('account')}>Manage plan</button>
        </article>
        <article className="portal-card">
          <span className="portal-badge">Your website</span>
          <h3>
            {care?.site.up == null
              ? 'Not monitored yet'
              : care.site.up
              ? 'Online'
              : 'Having trouble'}
          </h3>
          <p>
            {care?.site.uptimePercent != null
              ? `${care.site.uptimePercent}% uptime over the last 30 days.`
              : 'Uptime appears here once monitoring starts.'}
          </p>
          <button onClick={() => go('care')}>Care & Optimization</button>
        </article>
        <article className="portal-card">
          <span className="portal-badge">Support</span>
          <h3>
            {open} open request{open === 1 ? '' : 's'}
          </h3>
          <p>
            {unpaid
              ? `${unpaid} invoice${unpaid === 1 ? '' : 's'} waiting for payment.`
              : 'No unpaid invoices.'}
          </p>
          <button onClick={() => go('support')}>Support tickets</button>
        </article>
      </div>
    </>
  );
}

export function CarePanel({ care }) {
  const current = thisMonth();
  const work = care?.work || [];
  const done = work.filter((w) => w.status === 'resolved').slice(0, 8);
  const active = work.filter((w) => w.status !== 'resolved');
  const planned = active.filter((w) => w.plan_month && w.plan_month > current);
  const now = active.filter((w) => !planned.includes(w));
  const group = (title, items, empty) => (
    <section className="portal-card" key={title}>
      <h3>{title}</h3>
      {items.length ? (
        <ul className="portal-list">
          {items.map((w) => (
            <li key={w.id}>
              <strong>{w.subject}</strong>
              <small>
                {label(w.type)} · {label(w.status)}
                {w.plan_month ? ` · ${monthName(w.plan_month)}` : ''}
              </small>
              {w.summary && <p>{w.summary}</p>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="portal-empty">{empty}</p>
      )}
    </section>
  );
  return (
    <>
      <div className="portal-section-heading">
        <h2>Care & Optimization</h2>
      </div>
      <Loading care={care} />
      {care && (
        <>
          <section className="portal-card">
            <h3>Site health</h3>
            <p>
              {care.site.uptimePercent != null
                ? `${care.site.uptimePercent}% uptime over the last 30 days (${care.site.checks} checks).`
                : 'Uptime checks will appear here once monitoring starts.'}
              {care.site.lastCheckedAt &&
                ` Last checked ${day(care.site.lastCheckedAt)}.`}
            </p>
            {care.site.pages.length > 0 && (
              <table className="portal-table">
                <thead>
                  <tr>
                    <th>Page</th>
                    <th>Speed score (mobile)</th>
                  </tr>
                </thead>
                <tbody>
                  {care.site.pages.map((p) => (
                    <tr key={p.page_url}>
                      <td>{p.page_url.replace(/^https?:\/\//, '')}</td>
                      <td>{p.performance_score ?? '—'} / 100</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
          {group('In progress', now, 'Nothing in progress right now.')}
          {group('Planned for upcoming months', planned, 'Nothing planned yet.')}
          {group('Recently completed', done, 'Completed work will show here.')}
        </>
      )}
    </>
  );
}

export function PlanPanel({ care, busy, run, reload }) {
  const [mode, setMode] = useState('');
  const [planId, setPlanId] = useState('');
  const [note, setNote] = useState('');
  const pending = care?.requests.find((r) => r.status === 'pending');
  const others = care?.availablePlans.filter((p) => p.id !== care.plan?.id) || [];
  const send = () =>
    run(async () => {
      await api(
        'planRequest',
        mode === 'cancel'
          ? { kind: 'cancel', message: note }
          : { kind: 'change', plan_id: planId, message: note }
      );
      setMode('');
      setNote('');
      await reload();
    });
  return (
    <>
      <h3 id="plan">Your plan</h3>
      {!care && <p role="status">Loading your plan…</p>}
      {care && !care.plan && <p>You are not on a plan yet. Contact us to get started.</p>}
      {care?.plan && (
        <div className="portal-card">
          <strong>{care.plan.name}</strong>
          <p>
            {money(care.plan.price_cents)} per {care.plan.billing_interval} · since{' '}
            {day(care.plan.started_at)}
          </p>
          {care.plan.summary && <p>{care.plan.summary}</p>}
          <ul>
            {care.plan.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          {pending ? (
            <p className="portal-notice" role="status">
              Your request to{' '}
              {pending.kind === 'cancel' ? 'cancel your plan' : 'change your plan'}{' '}
              was sent on {day(pending.created_at)}. We’ll be in touch soon.
            </p>
          ) : mode ? (
            <div>
              {mode === 'change' && (
                <label>
                  New plan
                  <select value={planId} onChange={(e) => setPlanId(e.target.value)}>
                    <option value="">Choose a plan</option>
                    {others.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} — {money(p.price_cents)}/{p.billing_interval}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <label>
                {mode === 'cancel' ? 'Anything we should know? (optional)' : 'Note (optional)'}
                <textarea
                  maxLength={1000}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </label>
              <p>
                This sends a request to our team. Your plan and billing don’t change
                until we confirm it with you.
              </p>
              <button disabled={busy || (mode === 'change' && !planId)} onClick={send}>
                {mode === 'cancel' ? 'Request cancellation' : 'Request change'}
              </button>{' '}
              <button disabled={busy} onClick={() => setMode('')}>
                Never mind
              </button>
            </div>
          ) : (
            <>
              {others.length > 0 && (
                <button disabled={busy} onClick={() => setMode('change')}>
                  Change plan
                </button>
              )}{' '}
              <button disabled={busy} onClick={() => setMode('cancel')}>
                Cancel plan
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
