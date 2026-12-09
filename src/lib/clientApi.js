// Support view: an administrator opens the portal from the manage app with a
// one-time link (#view-as=TOKEN). The token is kept for this tab only, sent on
// every request, and the portal becomes read-only. The server enforces this too.
const VIEW_KEY = 'ic-view-as-token';
const VIEW_ALLOWED = new Set(['session', 'workspace', 'replies', 'billing', 'care', 'endView']);
let memoryToken = '';

function readViewToken() {
  if (memoryToken) return memoryToken;
  try {
    return sessionStorage.getItem(VIEW_KEY) || '';
  } catch {
    return '';
  }
}

export function captureViewToken() {
  const match = /(?:^|[#&])view-as=([A-Za-z0-9_-]{43})(?:&|$)/.exec(window.location.hash);
  if (!match) return readViewToken();
  memoryToken = match[1];
  try {
    sessionStorage.setItem(VIEW_KEY, match[1]);
  } catch {
    /* The in-memory copy still works for this page load. */
  }
  // Remove the token from the address bar and history entry.
  window.history.replaceState({}, '', window.location.pathname + window.location.search);
  return match[1];
}

export function endViewMode() {
  memoryToken = '';
  try {
    sessionStorage.removeItem(VIEW_KEY);
  } catch {
    /* Nothing stored. */
  }
}

export async function api(requested, data) {
  const viewToken = captureViewToken();
  // In support view, signing out means leaving the support view.
  const action = viewToken && requested === 'logout' ? 'endView' : requested;
  if (viewToken && !VIEW_ALLOWED.has(action))
    throw new Error('View-only support mode: changes are turned off.');
  const response = await fetch('/api/client', {
    method: 'POST',
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
      ...(viewToken ? { 'X-View-As-Token': viewToken } : {}),
    },
    body: JSON.stringify({ action, data }),
  });
  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error(
      'Your account service is unavailable. Please try again shortly.'
    );
  }
  if (viewToken && (result.code === 'view_expired' || action === 'endView')) {
    endViewMode();
    window.dispatchEvent(new Event('client-signed-out'));
  }
  if (!response.ok || result.error)
    throw new Error(result.error || 'Unable to complete this request.');
  if (!viewToken && ['login', 'logout', 'profile', 'password'].includes(action))
    window.dispatchEvent(new Event('client-session-changed'));
  if (!viewToken && action === 'logout') {
    window.dispatchEvent(new Event('client-signed-out'));
    try {
      localStorage.setItem('client-auth-refresh', String(Date.now()));
    } catch {
      /* Optional cross-tab notification. */
    }
  }
  return result.data;
}
