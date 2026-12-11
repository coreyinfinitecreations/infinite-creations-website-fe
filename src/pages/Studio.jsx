import React from "react";
import { Link } from "react-router-dom";
import { studioFeatures, studioControl, studioFaq } from "../content/site";
import {
  PageHero,
  StudioMock,
  Icon,
  PricingSection,
  Faq,
  WAITLIST,
} from "../components/site/parts";

const Studio = () => (
  <div className="ic-page">
    <PageHero
      eyebrow="Infinite Studio · Coming soon"
      title="Your business online. Run by AI. Approved by you."
      actions={
        <>
          <Link to={WAITLIST} className="ic-btn ic-btn-primary">
            Join the waitlist
          </Link>
          <a href="#plans" className="ic-btn ic-btn-outline">
            See planned pricing
          </a>
        </>
      }
    >
      Infinite Studio is the subscription that keeps your site current. Ask for
      changes in plain words and approve them before they go live.
    </PageHero>

    <section className="ic-section">
      <div className="ic-wrap">
        <StudioMock />
      </div>
    </section>

    <section className="ic-section ic-band">
      <div className="ic-wrap">
        <p className="ic-eyebrow">What is included</p>
        <h2 className="ic-h2">Everything you need to keep your site working.</h2>
        <div className="ic-grid ic-grid-3" style={{ marginTop: 40 }}>
          {studioFeatures.map((f) => (
            <div key={f.title} className="ic-cell">
              <Icon d={f.icon} />
              <h3 className="ic-h3">{f.title}</h3>
              <p>{f.text}</p>
              <span className="ic-tag">{f.plan}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="ic-dark ic-section">
      <div className="ic-wrap">
        <p className="ic-eyebrow">You stay in control</p>
        <h2 className="ic-h2">The AI proposes. You decide.</h2>
        <div className="ic-grid ic-grid-3" style={{ marginTop: 40, borderColor: "#374151" }}>
          {studioControl.map((c) => (
            <div key={c.n} className="ic-cell dark" style={{ borderColor: "#374151" }}>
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
      <div className="ic-wrap" style={{ maxWidth: 840 }}>
        <p className="ic-eyebrow">Questions</p>
        <h2 className="ic-h2">Frequently asked</h2>
        <Faq items={studioFaq} />
      </div>
    </section>
  </div>
);

export default Studio;
