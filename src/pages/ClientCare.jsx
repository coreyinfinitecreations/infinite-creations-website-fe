import { useState } from 'react';
import { api } from '../lib/clientApi';
import {
  canPayInvoice,
  canSchedulePayment,
  currentDueInvoice,
  dueInvoiceNote,
  invoiceMoney,
} from '../lib/dueInvoices';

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

const num = (value) => (value == null ? '—' : Math.round(value).toLocaleString('en-US'));
const secs = (ms) => (ms == null ? '—' : `${(ms / 1000).toFixed(1)} s`);
// Modern outline arrows: up points to the top right, down to the bottom right.
function Arrow({ dir }) {
  return (
    <svg
      className="cd-arrow"
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {dir === 'up' ? (
        <path d="M3 9 9 3M4.5 3H9v4.5" />
      ) : (
        <path d="M3 3 9 9M9 4.5V9H4.5" />
      )}
    </svg>
  );
}
// Arrow and figure in a pill: green when the change is good, red when it is not.
function Trend({ dir, good, children }) {
  return (
    <span className={`cd-trend ${good ? 'cd-trend-good' : 'cd-trend-bad'}`}>
      <Arrow dir={dir} />
      {children}
    </span>
  );
}
const change = (value, suffix = 'vs last month', lowerIsBetter = false) =>
  value == null ? null : (
    <>
      <Trend
        dir={value >= 0 ? 'up' : 'down'}
        good={lowerIsBetter ? value <= 0 : value >= 0}
      >
        {Math.abs(value)}%
      </Trend>{' '}
      {suffix && <span className="cd-trend-text">{suffix}</span>}
    </>
  );
const turnaround = (days) =>
  days == null ? '—' : days < 0.5 ? 'Same day' : `${Math.round(days * 10) / 10} day${days === 1 ? '' : 's'}`;
const hours = (value) => (value == null ? '—' : `${Math.round(value * 10) / 10} hrs`);

function Loading({ care }) {
  if (care) return null;
  return (
    <p role="status" className="portal-empty">
      Loading your dashboard…
    </p>
  );
}

function Period({ care, onMonth, busy }) {
  if (!care) return null;
  return (
    <label className="cd-period">
      Period
      <select
        value={care.month}
        disabled={busy}
        onChange={(e) => onMonth(e.target.value)}
      >
        {care.months.map((m) => (
          <option key={m.key} value={m.key}>
            {m.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function Kpi({ label, value, note, tone }) {
  return (
    <div className="cd-card cd-kpi">
      <span className="cd-label">{label}</span>
      <strong>{value}</strong>
      {note && <span className={`cd-note cd-${tone || 'neutral'}`}>{note}</span>}
    </div>
  );
}

function Empty({ children }) {
  return <p className="cd-empty">{children}</p>;
}

function monthTitle(care) {
  return care.months.find((m) => m.key === care.month)?.label || '';
}

function dueDate(value) {
  if (!value) return 'a date to be confirmed';
  return day(value.length === 10 ? `${value}T12:00:00` : value);
}

function BalancesDueCard({ workspace, go }) {
  const invoice = currentDueInvoice(
    workspace.invoices || [],
    workspace.billingAccounts || []
  );
  const note = invoice ? dueInvoiceNote(invoice, dueDate) : null;
  return (
    <section className="cd-card cd-due" aria-labelledby="due-invoices-heading">
      <div className="cd-card-head">
        <h3 id="due-invoices-heading">Balances due</h3>
        <button type="button" onClick={() => go('invoices')}>
          View invoices
        </button>
      </div>
      {invoice && note ? (
        <div className="cd-due-balance">
          <p className="cd-due-amount">
            {invoiceMoney(invoice.amount_due, invoice.currency)}
          </p>
          <p
            className={
              note.kind === 'past_due'
                ? 'cd-due-past'
                : note.kind === 'autopay'
                  ? 'cd-due-autopay'
                  : 'cd-due-note'
            }
          >
            {note.text}
          </p>
          {canPayInvoice(invoice) && (
            <div className="cd-due-actions">
              <a
                className="cd-due-pay"
                href={invoice.hosted_url}
                target="_blank"
                rel="noreferrer"
              >
                Pay now
              </a>
              {canSchedulePayment(invoice) && (
                <a
                  className="cd-due-schedule"
                  href={invoice.hosted_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Schedule payment
                </a>
              )}
            </div>
          )}
        </div>
      ) : (
        <p className="cd-empty cd-due-empty">
          When an invoice is issued, it will appear here with its due date.
        </p>
      )}
    </section>
  );
}

export function OverviewPanel({ care, workspace, go, onMonth, busy }) {
  const name = workspace.clients[0]?.name || '';
  const company = workspace.clients[0]?.company || name;
  const hasCare = !!care?.plan?.includes_care;
  const g = care?.gbp;
  const u = care?.uptime;
  return (
    <div className="cd">
      <div className="cd-head">
        <div>
          <p className="cd-eyebrow">
            {hasCare ? `Monthly report · ${monthTitle(care)}` : 'Your account'}
          </p>
          <h2>{company}</h2>
          {care?.plan && <p className="cd-sub">{care.plan.name} plan</p>}
        </div>
        <Period care={hasCare ? care : null} onMonth={onMonth} busy={busy} />
      </div>
      <BalancesDueCard workspace={workspace} go={go} />
      <Loading care={care} />
      {hasCare && (
        <>
          <section className="cd-kpis" aria-label="Key metrics">
            <Kpi
              label="Profile views"
              value={g ? num(g.impressions) : '—'}
              note={g ? change(g.change?.impressions) : 'Google not connected yet'}
              tone={g?.change?.impressions < 0 ? 'down' : 'up'}
            />
            <Kpi
              label="Calls from profile"
              value={g ? num(g.calls) : '—'}
              note={g ? change(g.change?.calls) : null}
              tone={g?.change?.calls < 0 ? 'down' : 'up'}
            />
            <Kpi
              label="Direction requests"
              value={g ? num(g.directions) : '—'}
              note={g ? change(g.change?.directions) : null}
              tone={g?.change?.directions < 0 ? 'down' : 'up'}
            />
            <Kpi
              label="Website clicks"
              value={g ? num(g.websiteClicks) : '—'}
              note={g ? change(g.change?.websiteClicks) : null}
              tone={g?.change?.websiteClicks < 0 ? 'down' : 'up'}
            />
            <Kpi
              label="Website uptime"
              value={u.percent == null ? '—' : `${u.percent}%`}
              note={u.checks ? `${u.failedChecks} failed check${u.failedChecks === 1 ? '' : 's'}` : 'No checks yet'}
            />
            <Kpi
              label="Open requests"
              value={workspace.tickets.filter((t) => t.status !== 'resolved').length}
              note="Support tickets"
            />
          </section>

          <section className="cd-row">
            <div className="cd-card cd-wide">
              <div className="cd-card-head">
                <h3>Google Business Profile</h3>
                <span className="cd-label">
                  {g ? `Profile views · ${g.history.length} sync${g.history.length === 1 ? '' : 's'}` : ''}
                </span>
              </div>
              {g && g.history.length > 1 ? (
                <div className="cd-bars" role="img" aria-label="Profile views by sync">
                  {(() => {
                    const max = Math.max(...g.history.map((h) => h.value), 1);
                    return g.history.map((h, i) => (
                      <div key={h.label}>
                        <span>{num(h.value)}</span>
                        <i
                          className={i === g.history.length - 1 ? 'cd-bar-now' : ''}
                          style={{ height: `${Math.max(6, Math.round((h.value / max) * 150))}px` }}
                        />
                        <small>{h.label}</small>
                      </div>
                    ));
                  })()}
                </div>
              ) : (
                <Empty>
                  {g
                    ? 'More syncs are needed to show a trend.'
                    : 'Your Google Business Profile numbers appear here once it is connected.'}
                </Empty>
              )}
            </div>
            <div className="cd-card cd-narrow">
              <div className="cd-card-head">
                <h3>Website uptime</h3>
                {u.up != null && (
                  <span className={`cd-pill ${u.up ? 'cd-pill-ok' : 'cd-pill-bad'}`}>
                    {u.up ? 'Operational' : 'Having trouble'}
                  </span>
                )}
              </div>
              <div className="cd-big">
                {u.percent == null ? '—' : `${u.percent}%`}
                <span>this month</span>
              </div>
              <div className="cd-strip" role="img" aria-label="Daily uptime this month">
                {u.strip.map((state, i) => (
                  <span key={i} className={`cd-day cd-day-${state}`} />
                ))}
              </div>
              <dl className="cd-facts">
                <div>
                  <dt>Failed checks</dt>
                  <dd>{u.failedChecks}</dd>
                </div>
                <div>
                  <dt>Avg. response time</dt>
                  <dd>{u.avgResponseMs ? `${u.avgResponseMs} ms` : '—'}</dd>
                </div>
                <div>
                  <dt>Incidents</dt>
                  <dd>{u.incidents.length ? u.incidents.join(', ') : 'None'}</dd>
                </div>
              </dl>
            </div>
          </section>

          <section className="cd-card">
            <h3>Updates this month</h3>
            {care.work.updates.length ? (
              <ul className="cd-updates">
                {care.work.updates.map((item) => (
                  <li key={item.id}>
                    <span>{item.date}</span>
                    <div>
                      <strong>{item.title}</strong>
                      {item.where && <small>{item.where}</small>}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <Empty>Completed work will be listed here.</Empty>
            )}
            <button onClick={() => go('care')}>See Care &amp; Optimization</button>
          </section>
        </>
      )}
    </div>
  );
}


const SEC_HEADLINE = {
  secure: 'Your website looks secure',
  attention: 'A few things to improve',
  at_risk: 'Needs attention',
  unknown: 'Not scanned yet',
};
const SEC_GROUPS = [
  { key: 'malware', title: 'Malware & blacklists', note: 'Checks for hacked code and warnings from Google.' },
  { key: 'vulnerabilities', title: 'Vulnerabilities', note: 'Checks for weak settings and out-of-date code.' },
  { key: 'trust', title: 'Web trust', note: 'Checks your certificate, domain and email protection.' },
];
// Flat status glyphs drawn as SVG so they stay crisp and match the portal's style.
const GLYPHS = {
  pass: <path d="M5.5 12.5l4.2 4.2L18.5 8" />,
  warn: <path d="M12 6.5v7M12 17.5h.01" />,
  fail: <path d="M8 8l8 8M16 8l-8 8" />,
};
function StatusGlyph({ kind, size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {GLYPHS[kind] || GLYPHS.warn}
    </svg>
  );
}

// The security score card: an overall result, then the checks grouped as malware, vulnerabilities and trust.
function SecurityCard({ security, onScan, busy, readOnly }) {
  const status = security?.status || 'unknown';
  const rows = security?.results || [];
  const checked = security?.lastRunAt
    ? new Date(security.lastRunAt).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
    : null;
  return (
    <section className="cd-card cd-sec">
      <div className="cd-sec-head">
        <div className={`cd-sec-score cd-sec-${status}`} aria-label={security?.score != null ? `Security score ${security.score} out of 100` : 'No score yet'}>
          {security?.score != null ? security.score : '–'}
        </div>
        <div className="cd-sec-title">
          <strong>{SEC_HEADLINE[status] || SEC_HEADLINE.unknown}</strong>
          <span>{checked ? `Last scanned ${checked}. We scan automatically every week.` : 'Your first scan will run soon. You can also scan now.'}</span>
        </div>
        {readOnly && <span className="cd-sec-note">Clients see a Scan now button here.</span>}
        {!readOnly && (
          <button className="cd-sec-scan" disabled={busy} onClick={onScan}>
            {busy ? 'Scanning…' : 'Scan now'}
          </button>
        )}
      </div>
      {rows.length ? (
        <div className="cd-sec-groups">
          {SEC_GROUPS.map((g) => {
            const list = rows.filter((r) => r.group === g.key);
            if (!list.length) return null;
            return (
              <div className="cd-sec-group" key={g.key}>
                <h4>{g.title}</h4>
                <p>{g.note}</p>
                <ul>
                  {list.map((r) => (
                    <li key={r.id}>
                      <span className={`cd-sec-icon cd-sec-i-${r.status}`} aria-hidden="true">
                        <StatusGlyph kind={r.status} />
                      </span>
                      <div>
                        <strong>{r.label}</strong>
                        <span>{r.detail}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      ) : (
        <Empty>Results will appear here after the first scan.</Empty>
      )}
      <p className="cd-sec-foot">These checks look at your public website from the outside. They don't read the files on your server.</p>
    </section>
  );
}

export function CarePanel({ care, onMonth, busy, onTalk, onScan, readOnly }) {
  const [talked, setTalked] = useState(false);
  const v = care?.vitals;
  const w = care?.work;
  const u = care?.uptime;
  const rep = care?.report;
  const vitalTile = (label, k, format, lowerIsBetter) => {
    const { now, before } = v[k];
    const better = now != null && before != null && (lowerIsBetter ? now < before : now > before);
    return (
      <div className="cd-vital" key={label}>
        <span className="cd-label">{label}</span>
        <strong>{now == null ? '—' : format(now)}</strong>
        <span className="cd-vital-note">
          {before == null || now == null ? (
            'No prior month yet'
          ) : now === before ? (
            <span className="cd-trend-text">No change from {format(before)}</span>
          ) : (
            <>
              <Trend dir={now < before ? 'down' : 'up'} good={better}>
                {Math.abs(Math.round(((now - before) / before) * 100))}%
              </Trend>{' '}
              <span className="cd-trend-text">from {format(before)}</span>
            </>
          )}
        </span>
      </div>
    );
  };
  return (
    <div className="cd">
      <div className="cd-head">
        <div>
          <p className="cd-eyebrow">Your plan · {care ? monthTitle(care) : ''}</p>
          <h2>Care &amp; Optimization</h2>
          <p className="cd-sub">Keeping your digital systems healthy and making them better over time.</p>
        </div>
        <div className="cd-head-side">
          {u?.up != null && (
            <span className={`cd-pill ${u.up ? 'cd-pill-ok' : 'cd-pill-bad'}`}>
              {u.up ? (
                <>
                  <StatusGlyph kind="pass" size={14} /> Website is online
                </>
              ) : (
                'Website is having trouble'
              )}
            </span>
          )}
          <Period care={care} onMonth={onMonth} busy={busy} />
        </div>
      </div>
      <Loading care={care} />
      {care && (
        <>
          <section className="cd-kpis" aria-label="Plan at a glance">
            <Kpi label="Website uptime" value={u.percent == null ? '—' : `${u.percent}%`} note={`${u.failedChecks} failed check${u.failedChecks === 1 ? '' : 's'}`} />
            <Kpi label="Updates applied" value={rep.updates.length} note={`${rep.updates.filter((x) => x.kind === 'security').length === 1 ? '1 security patch' : `${rep.updates.filter((x) => x.kind === 'security').length} security patches`}`} />
            <Kpi label="Change requests" value={w.requested ? `${w.completed} / ${w.requested}` : '—'} note={w.requested && w.completed === w.requested ? 'All completed' : 'Completed'} tone={w.requested && w.completed === w.requested ? 'up' : 'neutral'} />
            <Kpi label="Mobile speed score" value={v.performance.now == null ? '—' : Math.round(v.performance.now)} note={v.performance.before != null && v.performance.now != null ? change(Math.round(((v.performance.now - v.performance.before) / v.performance.before) * 100), 'vs last month') : null} tone={v.performance.now < v.performance.before ? 'down' : 'up'} />
            <Kpi label="Avg. turnaround" value={turnaround(w.avgTurnaroundDays)} />
            <Kpi label="Avg. first response" value={hours(w.firstResponseHours)} note="Business hours" />
          </section>

          {(
            <>
              <h3 className="cd-section">Hosting, updates, backups &amp; monitoring</h3>
              <section className="cd-row">
                <div className="cd-card cd-narrow">
                  <h3>Backups &amp; security</h3>
                  {rep.health.length ? (
                    <ul className="cd-health">
                      {rep.health.map((h) => (
                        <li key={h.label}>
                          <span>{h.label}</span>
                          <strong>
                            {h.value}
                            {h.details?.length ? (
                              <span className="cd-info" tabIndex={0} aria-label={`${h.label} details`}>
                                <span className="cd-info-icon" aria-hidden="true">i</span>
                                <span className="cd-info-pop" role="tooltip">
                                  {h.details.map((d) => (
                                    <span key={d.label} className={d.ok ? 'cd-info-ok' : 'cd-info-warn'}>
                                      <b><StatusGlyph kind={d.ok ? 'pass' : 'warn'} size={12} /></b>
                                      <span>
                                        {d.label}
                                        <em>{d.ok ? 'In place' : 'Needs attention'}. {d.note}</em>
                                      </span>
                                    </span>
                                  ))}
                                </span>
                              </span>
                            ) : null}
                          </strong>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <Empty>Details will appear here.</Empty>
                  )}
                </div>
                <div className="cd-card cd-wide">
                  <div className="cd-card-head">
                    <h3>Updates applied</h3>
                    <span className="cd-label">
                      {rep.updates.length} total · {rep.updates.filter((x) => x.kind === 'security').length} security
                    </span>
                  </div>
                  {rep.updates.length ? (
                    <ul className="cd-patches">
                      {rep.updates.map((x) => (
                        <li key={x.id}>
                          <span>{x.date}</span>
                          <span>{x.item}</span>
                          <em className={x.kind === 'security' ? 'cd-kind-sec' : 'cd-kind-maint'}>
                            {x.kind === 'security' ? 'Security' : 'Maintenance'}
                          </em>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <Empty>No updates recorded this month.</Empty>
                  )}
                </div>
              </section>
            </>
          )}

          <h3 className="cd-section">Website security</h3>
          <SecurityCard security={rep.security} onScan={onScan} busy={busy} readOnly={readOnly} />

          <h3 className="cd-section">Content &amp; configuration changes</h3>
          <section className="cd-card">
            <div className="cd-summary">
              <div>
                <span className="cd-label">Requests completed</span>
                <strong>{w.requested ? `${w.completed} of ${w.requested}` : '—'}</strong>
              </div>
              <div>
                <span className="cd-label">Avg. turnaround</span>
                <strong>{turnaround(w.avgTurnaroundDays)}</strong>
              </div>
              <div className="cd-meter">
                <div className="cd-meter-top">
                  <span className="cd-label">Change time used</span>
                  <b>
                    {rep.hoursUsed} hrs{rep.includedHours ? ` of ${rep.includedHours}` : ''}
                  </b>
                </div>
                <div className="cd-track" role="img" aria-label="Change time used this month">
                  <i style={{ width: `${rep.includedHours ? Math.min(100, Math.round((rep.hoursUsed / rep.includedHours) * 100)) : 0}%` }} />
                </div>
              </div>
            </div>
            {w.rows.length ? (
              <div className="cd-scroll">
                <table className="cd-table">
                  <thead>
                    <tr>
                      <th>Requested</th>
                      <th>Change</th>
                      <th>Done</th>
                      <th>Turnaround</th>
                    </tr>
                  </thead>
                  <tbody>
                    {w.rows.map((r) => (
                      <tr key={r.id}>
                        <td>{r.asked}</td>
                        <td>{r.what}</td>
                        <td>{r.done || 'In progress'}</td>
                        <td>{r.done ? turnaround(r.turnaroundDays) : '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <Empty>No change requests this month.</Empty>
            )}
          </section>

          <h3 className="cd-section">Performance &amp; reliability</h3>
          <section className="cd-row">
            <div className="cd-card cd-wide">
              <h3>Mobile speed · this month vs. last</h3>
              {v.pages ? (
                <>
                  <div className="cd-vitals">
                    {vitalTile('Performance score', 'performance', (n) => Math.round(n), false)}
                    {vitalTile('Largest content load', 'lcpMs', (n) => secs(n), true)}
                    {vitalTile('Response to taps', 'inpMs', (n) => `${Math.round(n)} ms`, true)}
                    {vitalTile('Layout shift', 'cls', (n) => Number(n).toFixed(2), true)}
                  </div>
                </>
              ) : (
                <Empty>Speed results appear here once your first test has run.</Empty>
              )}
            </div>
            <div className="cd-card cd-narrow">
              <h3>Improvements made</h3>
              {w.improvements.length ? (
                <ul className="cd-list">
                  {w.improvements.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              ) : (
                <Empty>Improvements we complete this month will be listed here.</Empty>
              )}
            </div>
          </section>

          <h3 className="cd-section">Your partner</h3>
          <section className="cd-row">
            <div className="cd-card cd-third">
              <h3>Responsiveness</h3>
              <div>
                <span className="cd-label">Avg. first response</span>
                <div className="cd-stat">{hours(w.firstResponseHours)}</div>
              </div>
            </div>
            <div className="cd-card cd-third">
              <h3>Coming next month</h3>
              {w.upcoming.length ? (
                <ul className="cd-list">
                  {w.upcoming.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              ) : (
                <Empty>Nothing planned yet. Submit a ticket to add something.</Empty>
              )}
            </div>
            {rep.recommendation && (
              <div className="cd-card cd-third cd-dark">
                <span className="cd-eyebrow-dark">Recommendation</span>
                <h3>{rep.recommendation.title}</h3>
                {rep.recommendation.body && <p>{rep.recommendation.body}</p>}
                {talked ? (
                  <span className="cd-talk-sent">Request sent — we'll be in touch soon.</span>
                ) : (
                  <button
                    type="button"
                    disabled={busy || readOnly}
                    onClick={async () => {
                      if (await onTalk(rep.recommendation)) setTalked(true);
                    }}
                  >
                    {rep.recommendation.button_label}
                  </button>
                )}
              </div>
            )}
          </section>
        </>
      )}
    </div>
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
