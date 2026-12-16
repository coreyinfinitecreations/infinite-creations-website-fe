import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

// html/body set overflow-x: hidden, so the page scrolls on document.body
// rather than the window. Reset every scroller the browser might use.
function scrollToPosition(top) {
  window.scrollTo(0, top);
  document.documentElement.scrollTop = top;
  document.body.scrollTop = top;
}

function hashTarget(hash) {
  if (!hash || hash.length < 2) return null;
  const id = decodeURIComponent(hash.slice(1));
  // Auth callback hashes look like #access_token=... and are not element ids.
  if (!id || id.includes("=")) return null;
  return document.getElementById(id);
}

// New routes should open at the top. Hash links still jump to their target
// when that element is already on the page.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    const target = hashTarget(hash);
    if (target) {
      target.scrollIntoView();
      return;
    }
    scrollToPosition(0);
  }, [pathname, hash]);

  return null;
}
