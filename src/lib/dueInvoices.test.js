import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  canPayInvoice,
  canSchedulePayment,
  currentDueInvoice,
  dueInvoiceNote,
  dueInvoices,
} from './dueInvoices.js';

const now = Date.parse('2026-06-15T12:00:00-05:00');
const invoice = (overrides) => ({
  stripe_id: 'in_1',
  client_id: 'c1',
  number: 'INV-1',
  description: 'Hosting',
  status: 'open',
  currency: 'usd',
  total: 10000,
  amount_due: 10000,
  due_at: '2026-06-20T04:59:59.000Z',
  hosted_url: 'https://invoice.stripe.com/i/1',
  ...overrides,
});

describe('due invoices card', () => {
  it('shows open balances and hides paid or empty invoices', () => {
    const rows = dueInvoices(
      [
        invoice({ stripe_id: 'in_open' }),
        invoice({ stripe_id: 'in_paid', status: 'paid', amount_due: 0 }),
        invoice({ stripe_id: 'in_zero', amount_due: 0 }),
        invoice({ stripe_id: 'in_draft', status: 'draft' }),
      ],
      [],
      now
    );
    assert.deepEqual(
      rows.map((row) => row.stripe_id),
      ['in_open']
    );
  });

  it('marks autopay vs due date vs past due', () => {
    const past = invoice({
      stripe_id: 'in_late',
      due_at: '2026-06-01T04:59:59.000Z',
    });
    const upcoming = invoice({ stripe_id: 'in_soon', client_id: 'c2' });
    const rows = dueInvoices(
      [upcoming, past],
      [
        { client_id: 'c1', autopay_state: 'disabled' },
        { client_id: 'c2', autopay_state: 'enabled' },
      ],
      now
    );
    assert.equal(rows[0].stripe_id, 'in_late');
    assert.equal(rows[0].past_due, true);
    assert.equal(rows[0].autopay, false);
    assert.equal(rows[1].stripe_id, 'in_soon');
    assert.equal(rows[1].past_due, false);
    assert.equal(rows[1].autopay, true);
    const format = () => 'Jun 20, 2026';
    assert.deepEqual(dueInvoiceNote(rows[0], format), {
      kind: 'past_due',
      text: 'This invoice was due Jun 20, 2026.',
    });
    assert.deepEqual(dueInvoiceNote(rows[1], format), {
      kind: 'autopay',
      text: 'Autopay enabled. We’ll draft this payment on Jun 20, 2026.',
    });
    assert.deepEqual(
      dueInvoiceNote({ ...rows[1], autopay: false, past_due: false }, format),
      {
        kind: 'due',
        text: 'Due Jun 20, 2026',
      }
    );
  });

  it('picks the most recently issued open balance', () => {
    const current = currentDueInvoice(
      [
        invoice({
          stripe_id: 'in_old',
          created_at: '2026-05-01T00:00:00.000Z',
          due_at: '2026-06-01T04:59:59.000Z',
        }),
        invoice({
          stripe_id: 'in_current',
          created_at: '2026-06-10T00:00:00.000Z',
          due_at: '2026-06-20T04:59:59.000Z',
        }),
      ],
      [],
      now
    );
    assert.equal(current?.stripe_id, 'in_current');
  });

  it('offers pay now and schedule payment only without autopay', () => {
    const due = dueInvoices([invoice()], [], now)[0];
    const autopay = dueInvoices(
      [invoice({ client_id: 'c2' })],
      [{ client_id: 'c2', autopay_state: 'enabled' }],
      now
    )[0];
    const past = dueInvoices(
      [invoice({ due_at: '2026-06-01T04:59:59.000Z' })],
      [],
      now
    )[0];
    const tomorrow = dueInvoices(
      [invoice({ due_at: '2026-06-16T12:00:00-05:00' })],
      [],
      now
    )[0];
    assert.equal(canPayInvoice(due), true);
    assert.equal(canSchedulePayment(due, now), true);
    assert.equal(canPayInvoice(autopay), false);
    assert.equal(canSchedulePayment(autopay, now), false);
    assert.equal(canPayInvoice(past), true);
    assert.equal(canSchedulePayment(past, now), false);
    assert.equal(canSchedulePayment(tomorrow, now), false);
  });
});
