import React from "react";
import { Link } from "react-router-dom";
import { analyticsService } from "../services";
import {
  tagline,
  homeFeatureTiles,
  loopStages,
  loopSignals,
  paths,
  steps,
} from "../content/site";
import {
  Icon,
  StudioMock,
  PricingSection,
} from "../components/site/parts";
import { WaitlistButton } from "../components/site/WaitlistModal";

const Home = () => {
  React.useEffect(() => {
    analyticsService.trackPageView("home");
  }, []);

  return (
    <div className="ic-page">
      {/* Hero */}
      <section className="ic-hero ic-band">
        <div className="ic-wrap">
          <p className="ic-eyebrow">{tagline}</p>
          <h1 className="ic-h1 ic-h1-wave">
            <span className="ic-line">You run your business.</span>
            <span className="ic-line">
              We make the technology <span className="ic-accent">work for you.</span>
            </span>
          </h1>
          <p className="ic-lead">
            We build the websites, automations and custom software small
            businesses need, and we are launching Infinite Studio to keep it all
            running with AI.
          </p>
          <div className="ic-actions">
            <Link to="/get-started" className="ic-btn ic-btn-primary">
              Start with a Conversation
            </Link>
            <Link to="/portfolio" className="ic-btn ic-btn-outline">
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Loop */}
      <section className="ic-section">
        <div className="ic-wrap">
          <p className="ic-eyebrow">Coming soon with Infinite Studio</p>
          <h2 className="ic-h2">
            An AI that keeps improving how your business runs online.
          </h2>
          <p className="ic-lead">
            Studio watches how your site performs, suggests what to change, and
            waits for your yes before anything goes live.
          </p>
          <div className="ic-grid ic-grid-4">
            {loopStages.map((s) => (
              <div key={s.title} className={`ic-cell${s.tone === "dark" ? " dark" : ""}`}>
                <span className="ic-stage-num">{s.n}</span>
                <h3 className="ic-h3">{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <div className="ic-grid ic-grid-3" style={{ marginTop: 32 }}>
            <div className="ic-cell">
              <h3 className="ic-h3">What Studio noticed</h3>
              <ul className="ic-list" style={{ color: "#666" }}>
                {loopSignals.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="ic-cell">
              <h3 className="ic-h3">What it suggests</h3>
              <p>
                Change the main button from <b>"Contact us"</b> to{" "}
                <b>"Book a free call"</b> so visitors know what happens next.
              </p>
            </div>
            <div className="ic-cell dark">
              <h3 className="ic-h3">What you do</h3>
              <ul className="ic-list">
                <li>Approve and publish</li>
                <li>Edit first</li>
                <li>Not now</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Studio band */}
      <section className="ic-dark ic-section">
        <div className="ic-wrap">
          <p className="ic-eyebrow">Introducing Infinite Studio · Coming soon</p>
          <h2 className="ic-h2">
            Your business online. Run by AI. Approved by you.
          </h2>
          <p className="ic-lead">
            Ask for a change in plain words. Studio drafts it, shows you exactly
            what will change, and publishes when you approve.
          </p>
          <div className="ic-actions" style={{ marginBottom: 48 }}>
            <Link to="/studio" className="ic-btn ic-btn-primary">
              Learn about Infinite Studio
            </Link>
            <WaitlistButton className="ic-btn ic-btn-outline">
              Join the waitlist
            </WaitlistButton>
          </div>
          <StudioMock />
        </div>
      </section>

      {/* Feature tiles */}
      <section className="ic-section">
        <div className="ic-wrap">
          <h2 className="ic-h2" style={{ maxWidth: 760 }}>
            Automation that runs your online presence and follows up for you.
          </h2>
          <div className="ic-grid ic-grid-4" style={{ marginTop: 40 }}>
            {homeFeatureTiles.map((t) => (
              <div key={t.title} className={`ic-cell${t.tone === "dark" ? " dark" : ""}`}>
                <Icon d={t.icon} />
                <h3 className="ic-h3">{t.title}</h3>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Paths */}
      <section className="ic-section ic-band">
        <div className="ic-wrap">
          <p className="ic-eyebrow">Choose the right solution</p>
          <h2 className="ic-h2">Start with the problem, not the tool.</h2>
          <div className="ic-grid ic-grid-3" style={{ marginTop: 40 }}>
            {paths.map((p) => (
              <div key={p.name} className="ic-cell">
                <span className="ic-stage-num">{p.num}</span>
                <h3 className="ic-h3">{p.name}</h3>
                <p>{p.tagline}</p>
                <p className="ic-note">
                  <b style={{ color: "#1a1a1a" }}>{p.price}</b> · {p.unit}
                </p>
              </div>
            ))}
          </div>
          <div className="ic-actions" style={{ marginTop: 32 }}>
            <Link to="/services" className="ic-btn ic-btn-outline">
              See all services
            </Link>
          </div>
        </div>
      </section>

      <PricingSection />

      {/* Steps */}
      <section className="ic-section ic-band">
        <div className="ic-wrap">
          <p className="ic-eyebrow">How we work</p>
          <h2 className="ic-h2">Three steps to a smarter business.</h2>
          <div className="ic-grid ic-grid-3" style={{ marginTop: 40 }}>
            {steps.map((s) => (
              <div key={s.n} className="ic-cell">
                <span className="ic-stage-num">{s.n}</span>
                <h3 className="ic-h3">{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
