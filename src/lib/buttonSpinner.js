/**
 * Shows a spinner on the button a person just clicked while the page is busy.
 * Pages here disable their buttons while work is running, so this watches the clicked button:
 * if it becomes disabled, it gets a spinner until it is enabled again. No per-button code needed.
 * Add data-no-spinner to a button or its container to skip it.
 */
export function installButtonSpinners() {
  const start = (button) => {
    button.setAttribute('data-loading', 'true');
    const stop = () => {
      observer.disconnect();
      window.clearTimeout(timer);
      button.removeAttribute('data-loading');
    };
    const observer = new MutationObserver(() => {
      if (!button.isConnected || !button.disabled) stop();
    });
    observer.observe(button, { attributes: true, attributeFilter: ['disabled'] });
    const timer = window.setTimeout(stop, 120000);
  };
  const onClick = (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const button = target?.closest('button');
    if (!button || button.disabled || button.closest('[data-no-spinner]')) return;
    // After the click handler runs and the page re-renders, a busy page has disabled the button.
    window.setTimeout(() => {
      if (button.isConnected && button.disabled && !button.hasAttribute('data-loading')) start(button);
    }, 50);
  };
  document.addEventListener('click', onClick, true);
  return () => document.removeEventListener('click', onClick, true);
}
