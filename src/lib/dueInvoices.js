/** Open invoices with a remaining balance, past due first, then soonest due. */
export function dueInvoices(invoices = [], accounts = [], now = Date.now()) {
  const autopay = new Set(
    accounts
      .filter((account) => account.autopay_state === 'enabled')
      .map((account) => account.client_id)
  );
  return invoices
    .filter((invoice) => invoice.status === 'open' && invoice.amount_due > 0)
    .map((invoice) => ({
      stripe_id: invoice.stripe_id,
      client_id: invoice.client_id,
      number: invoice.number,
      description: invoice.description,
      amount_due: invoice.amount_due,
      currency: invoice.currency,
      due_at: invoice.due_at,
      created_at: invoice.created_at,
      hosted_url: invoice.hosted_url,
      autopay: autopay.has(invoice.client_id),
      past_due: invoice.due_at ? Date.parse(invoice.due_at) < now : false,
    }))
    .sort((a, b) => {
      if (a.past_due !== b.past_due) return a.past_due ? -1 : 1;
      const aDue = a.due_at ? Date.parse(a.due_at) : Number.POSITIVE_INFINITY;
      const bDue = b.due_at ? Date.parse(b.due_at) : Number.POSITIVE_INFINITY;
      return aDue - bDue;
    });
}

function issuedAt(invoice) {
  return Date.parse(invoice.created_at || '') || Date.parse(invoice.due_at || '') || 0;
}

/** The current bill: most recently issued open balance. */
export function currentDueInvoice(invoices = [], accounts = [], now = Date.now()) {
  const rows = dueInvoices(invoices, accounts, now);
  if (!rows.length) return null;
  return rows.reduce((best, row) => (issuedAt(row) >= issuedAt(best) ? row : best));
}

export function dueInvoiceNote(invoice, formatDate) {
  if (invoice.past_due)
    return {
      kind: 'past_due',
      text: `This invoice was due ${formatDate(invoice.due_at)}.`,
    };
  if (invoice.autopay)
    return {
      kind: 'autopay',
      text: `Autopay enabled. We’ll draft this payment on ${formatDate(
        invoice.due_at
      )}.`,
    };
  return {
    kind: 'due',
    text: invoice.due_at
      ? `Due ${formatDate(invoice.due_at)}`
      : 'Due date not set',
  };
}

/** Manual pay actions on the Stripe hosted invoice page. */
export function canPayInvoice(invoice) {
  return !invoice.autopay && !!invoice.hosted_url;
}

/**
 * Stripe scheduled payments are unavailable same day, next day, or past due.
 * https://docs.stripe.com/invoicing/hosted-invoice-page/scheduled-payments
 */
export function canSchedulePayment(invoice, now = Date.now()) {
  if (!canPayInvoice(invoice) || !invoice.due_at) return false;
  const due = Date.parse(invoice.due_at);
  if (!Number.isFinite(due)) return false;
  return due - now >= 2 * 24 * 60 * 60 * 1000;
}

export function invoiceMoney(amount, currency = 'usd') {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(
    amount /
      10 **
        new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency,
        }).resolvedOptions().maximumFractionDigits
  );
}
