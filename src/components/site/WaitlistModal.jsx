import React, { useCallback, useEffect, useRef, useState } from "react";
import { WaitlistContext, useWaitlist } from "./waitlistContext";
import Turnstile from "./Turnstile";
import { TURNSTILE_SITE_KEY } from "./turnstileConfig";

const EMPTY = { name: "", email: "", business: "", interest: "", note: "" };

// Opens the waitlist modal. Renders a real button so it works with the keyboard.
export const WaitlistButton = ({ className = "ic-btn ic-btn-primary", children }) => {
  const { open } = useWaitlist();
  return (
    <button type="button" className={className} onClick={open}>
      {children}
    </button>
  );
};

const WaitlistModal = ({ onClose }) => {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | failed
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const dialogRef = useRef(null);
  const firstField = useRef(null);

  useEffect(() => {
    const previous = document.activeElement;
    firstField.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialogRef.current) {
        const items = dialogRef.current.querySelectorAll(
          "button, input, select, textarea, a[href]"
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [onClose]);

  const change = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((x) => ({ ...x, [name]: "" }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim()) next.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) next.email = "Please enter a valid email";
    if (TURNSTILE_SITE_KEY && !token) next.captcha = "Please complete the security check";
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "3b4ec01f-9bf9-472f-80a8-960275a2553b",
          name: form.name,
          email: form.email,
          company: form.business,
          project_type: "studio-waitlist",
          plan_interest: form.interest,
          message: form.note || "(no note)",
          subject: `Infinite Studio waitlist: ${form.name}`,
          from_name: form.name,
          to_email: "hello@infinitecreations.io",
          "cf-turnstile-response": token,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || "Failed");
      setStatus("done");
    } catch (err) {
      console.error("Waitlist submission error:", err);
      setStatus("failed");
      setToken("");
      setResetKey((k) => k + 1);
    }
  };

  return (
    <div
      className="ic-modal-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="ic-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="waitlist-title"
        ref={dialogRef}
      >
        <button
          type="button"
          className="ic-modal-close"
          aria-label="Close"
          onClick={onClose}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>

        {status === "done" ? (
          <div>
            <p className="ic-eyebrow">You are on the list</p>
            <h2 className="ic-h2" id="waitlist-title" style={{ fontSize: 32 }}>
              Thank you. We will let you know.
            </h2>
            <p className="ic-lead" style={{ fontSize: 17 }}>
              We will email you when Infinite Studio early access opens.
            </p>
            <button type="button" className="ic-btn ic-btn-primary" onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <p className="ic-eyebrow">Infinite Studio · Coming soon</p>
            <h2 className="ic-h2" id="waitlist-title" style={{ fontSize: 32 }}>
              Join the waitlist
            </h2>
            <p className="ic-note" style={{ margin: "0 0 24px" }}>
              Tell us where to reach you. We will email you when early access
              opens. Plans and pricing may change before launch.
            </p>

            <div className="ic-field">
              <label htmlFor="wl-name">Full Name *</label>
              <input id="wl-name" name="name" ref={firstField} value={form.name} onChange={change} autoComplete="name" />
              {errors.name && <span className="ic-err">{errors.name}</span>}
            </div>
            <div className="ic-field">
              <label htmlFor="wl-email">Email Address *</label>
              <input id="wl-email" name="email" type="email" value={form.email} onChange={change} autoComplete="email" />
              {errors.email && <span className="ic-err">{errors.email}</span>}
            </div>
            <div className="ic-field">
              <label htmlFor="wl-business">Business Name</label>
              <input id="wl-business" name="business" value={form.business} onChange={change} autoComplete="organization" />
            </div>
            <div className="ic-field">
              <label htmlFor="wl-interest">Which plan interests you?</label>
              <select id="wl-interest" name="interest" value={form.interest} onChange={change}>
                <option value="">Not sure yet</option>
                <option value="essentials">Infinite Studio Essentials</option>
                <option value="starter">Studio AI Starter</option>
                <option value="studio-ai">Studio AI</option>
                <option value="pro">Studio AI Pro</option>
                <option value="care">Add Infinite Care</option>
              </select>
            </div>
            <div className="ic-field">
              <label htmlFor="wl-note">Anything we should know? (optional)</label>
              <textarea id="wl-note" name="note" rows="3" value={form.note} onChange={change} />
            </div>

            <Turnstile onToken={setToken} resetKey={resetKey} />
            {errors.captcha && <span className="ic-err">{errors.captcha}</span>}

            {status === "failed" && (
              <p className="ic-err" role="alert" style={{ marginBottom: 12 }}>
                Something went wrong. Please try again or email hello@infinitecreations.io.
              </p>
            )}
            <button type="submit" className="ic-btn ic-btn-primary" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Join the waitlist"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const WaitlistProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  return (
    <WaitlistContext.Provider value={{ open }}>
      {children}
      {isOpen && <WaitlistModal onClose={close} />}
    </WaitlistContext.Provider>
  );
};
