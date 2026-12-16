import React from "react";
import { studioFeatures, studioControl, studioFaq } from "../content/site";
import {
  StudioMock,
  Icon,
  PricingSection,
  Faq,
} from "../components/site/parts";
import { WaitlistButton } from "../components/site/WaitlistModal";

const [featured, ...moreFeatures] = studioFeatures;

const Studio = () => (
  <div className="ic-page">
    <section className="ic-dark ic-hero ic-studio-hero">
      <div className="ic-wrap">
        <p className="ic-eyebrow">Infinite Studio · Coming soon</p>
        <h1 className="ic-h1 ic-h1-wave">
          <span className="ic-line">Your business online.</span>
          <span className="ic-line">
            Run by AI. <span className="ic-accent">Approved by you.</span>
          </span>
        </h1>
        <p className="ic-lead">
          Infinite Studio is the subscription that keeps your site current. Ask
          for changes in plain words and approve them before they go live.
        </p>
        <div className="ic-actions">
          <WaitlistButton>Join the waitlist</WaitlistButton>
          <a href="#plans" className="ic-btn ic-btn-outline">
            See planned pricing
          </a>
        </div>
        <StudioMock />
      </div>
    </section>

    <section className="ic-section ic-band">
      <div className="ic-wrap">
        <p className="ic-eyebrow">What is included</p>
        <h2 className="ic-h2">Everything you need to keep your site working.</h2>
        <p className="ic-lead">
          Start with a clear editor. Add the AI assistant when you want help —
          every change still waits for your yes.
        </p>

        <div className="ic-feature-spotlight">
          <div className="ic-cell dark">
            <div className="ic-feature-spotlight-copy">
              <Icon d={featured.icon} />
              <h3 className="ic-h3">{featured.title}</h3>
              <p>{featured.text}</p>
            </div>
            <span className="ic-plan-note">{featured.plan}</span>
          </div>
        </div>

        <div className="ic-grid ic-grid-4 ic-feature-grid">
          {moreFeatures.map((f) => (
            <div key={f.title} className="ic-cell">
              <Icon d={f.icon} />
              <h3 className="ic-h3">{f.title}</h3>
              <p>{f.text}</p>
              <span className="ic-plan-note">{f.plan}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="ic-dark ic-section ic-control-band">
      <div className="ic-wrap">
        <p className="ic-eyebrow">You stay in control</p>
        <h2 className="ic-h2">The AI proposes. You decide.</h2>
        <div className="ic-grid ic-grid-3 ic-control-grid">
          {studioControl.map((c) => (
            <div key={c.n} className="ic-cell dark">
              <span className="ic-stage-num">{c.n}</span>
              <h3 className="ic-h3">{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <PricingSection />

    <section className="ic-section ic-band">
      <div className="ic-wrap ic-faq-layout">
        <div className="ic-faq-intro">
          <p className="ic-eyebrow">Questions</p>
          <h2 className="ic-h2">Frequently asked</h2>
        </div>
        <Faq items={studioFaq} />
      </div>
    </section>

    <section className="ic-dark ic-section ic-studio-cta">
      <div className="ic-wrap ic-center">
        <p className="ic-eyebrow">Coming soon</p>
        <h2 className="ic-h2">Be first when Infinite Studio opens.</h2>
        <p className="ic-lead">
          Join the waitlist for early access. We will email you when it is
          ready — nothing else.
        </p>
        <div className="ic-actions ic-actions-center">
          <WaitlistButton>Join the waitlist</WaitlistButton>
        </div>
      </div>
    </section>
  </div>
);

export default Studio;
