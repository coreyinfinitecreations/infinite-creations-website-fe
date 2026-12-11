import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  essentials,
  studioPlans,
  care,
  assistantChanges,
  studioNav,
} from "../../content/site";

export const CheckIcon = () => (
  <svg className="ic-check" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12.5l3 3 5-6" />
  </svg>
);

export const Icon = ({ d }) => (
  <svg className="ic-icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} />
  </svg>
);

export const CheckList = ({ items }) => (
  <ul className="ic-list">
    {items.map((t) => (
      <li key={t}>
        <CheckIcon />
        <span>{t}</span>
      </li>
    ))}
  </ul>
);

export const PageHero = ({ eyebrow, title, children, actions }) => (
  <section className="ic-dark ic-hero">
    <div className="ic-wrap">
      <p className="ic-eyebrow">{eyebrow}</p>
      <h1 className="ic-h1">{title}</h1>
      {children && <p className="ic-lead">{children}</p>}
      {actions && <div className="ic-actions">{actions}</div>}
    </div>
  </section>
);

export const Faq = ({ items }) => (
  <div className="ic-faq">
    {items.map((f) => (
      <details key={f.q}>
        <summary>{f.q}</summary>
        <p>{f.a}</p>
      </details>
    ))}
  </div>
);

export const WAITLIST = "/get-started?topic=studio-waitlist";

export const StudioMock = () => (
  <div className="ic-mock" aria-label="Example of the Infinite Studio assistant">
    <div className="ic-mock-side">
      {studioNav.map((n, i) => (
        <span key={n} className={i === 2 ? "on" : ""}>
          {n}
        </span>
      ))}
    </div>
    <div className="ic-mock-main">
      <div className="ic-bubble">
        Add Saturday hours to the Contact page and tell my email list.
      </div>
      <div className="ic-changes">
        {assistantChanges.map((c) => (
          <div key={c.title}>
            <b>{c.title}</b> {c.detail}
          </div>
        ))}
      </div>
      <div className="ic-actions">
        <span className="ic-btn ic-btn-primary ic-btn-sm">Approve and publish</span>
        <span className="ic-btn ic-btn-outline ic-btn-sm">Edit first</span>
      </div>
    </div>
  </div>
);

export const PricingSection = ({ id = "plans" }) => {
  const [yearly, setYearly] = useState(true);
  return (
    <section className="ic-section" id={id}>
      <div className="ic-wrap">
        <p className="ic-eyebrow">Coming soon: planned pricing</p>
        <h2 className="ic-h2">
          Pick an Infinite Studio plan. Add a person if you want one.
        </h2>
        <p className="ic-lead" style={{ marginBottom: 16 }}>
          Infinite Studio is not open yet. These plans are planned and may
          change before launch.
        </p>
        <div className="ic-actions ic-pricing-controls">
          <Link to={WAITLIST} className="ic-btn ic-btn-primary">
            Join the waitlist
          </Link>
          <div className="ic-toggle" role="group" aria-label="Billing period">
            <button
              type="button"
              aria-pressed={yearly}
              onClick={() => setYearly(true)}
            >
              Yearly
            </button>
            <button
              type="button"
              aria-pressed={!yearly}
              onClick={() => setYearly(false)}
            >
              Monthly
            </button>
          </div>
        </div>

        <div className="ic-rowbox">
          <div>
            <h3 className="ic-h3">Just want to edit it yourself?</h3>
            <p className="ic-note" style={{ marginTop: 0 }}>
              {essentials.name}. {essentials.note}
            </p>
            <p style={{ margin: "20px 0 0" }}>
              <span className="ic-price">
                {yearly ? essentials.yearly : essentials.monthly}
                <small>{yearly ? " / year" : " / month"}</small>
              </span>
            </p>
            <p className="ic-note">
              {yearly ? essentials.yearlyNote : essentials.monthlyNote}
            </p>
          </div>
          <div>
            <CheckList items={essentials.items} />
          </div>
        </div>

        <div className="ic-grid ic-grid-3">
          {studioPlans.map((p) => (
            <div
              key={p.name}
              className={`ic-cell${p.tone === "dark" ? " dark" : ""}`}
            >
              <p className="ic-eyebrow" style={{ marginBottom: 12 }}>
                {p.badge}
              </p>
              <h3 className="ic-h3">{p.name}</h3>
              <p style={{ margin: "16px 0 0" }}>
                <span className="ic-price">
                  {yearly ? p.yearly : p.monthly}
                  <small>{yearly ? " / year" : " / month"}</small>
                </span>
              </p>
              <p className="ic-note" style={{ marginBottom: 20 }}>
                {yearly ? p.yearlyNote : "Billed monthly"}. {p.requests}.
              </p>
              <CheckList items={p.items} />
            </div>
          ))}
        </div>
        <p className="ic-note">
          Need more requests in a month? Add 100 requests for $25 any time.
        </p>

        <div className="ic-care">
          <div className="l">
            <p className="ic-eyebrow">Optional add-on</p>
            <h3 className="ic-h3">{care.name}</h3>
            <p style={{ margin: "12px 0" }}>
              <span className="ic-price" style={{ color: "#fff" }}>
                {care.price}
                <small style={{ color: "#9ca3af" }}> / month</small>
              </span>
            </p>
            <p className="ic-note">{care.availability}</p>
          </div>
          <div className="r">
            <CheckList items={care.items} />
          </div>
        </div>
      </div>
    </section>
  );
};
