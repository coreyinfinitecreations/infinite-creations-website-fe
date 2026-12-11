import React from "react";
import { Link } from "react-router-dom";
import { paths } from "../content/site";
import { PageHero, CheckList, PricingSection } from "../components/site/parts";

const Services = () => (
  <div className="ic-page">
    <PageHero
      eyebrow="Services"
      title="Solutions that fit how your business actually runs."
      actions={
        <>
          <Link to="/get-started" className="ic-btn ic-btn-primary">
            Start with a Conversation
          </Link>
          <Link to="/studio" className="ic-btn ic-btn-outline">
            Infinite Studio (coming soon)
          </Link>
        </>
      }
    >
      Three ways to work with us, from a focused website to connected systems
      and custom software. Then Infinite Studio and Infinite Care to keep it all
      running.
    </PageHero>

    <section className="ic-section" style={{ paddingTop: 72 }}>
      <div className="ic-wrap">
        <p className="ic-eyebrow">Launch projects</p>
        <h2 className="ic-h2">Choose where to start.</h2>
        <div className="ic-grid ic-grid-3" style={{ marginTop: 40 }}>
          {paths.map((p) => (
            <div key={p.name} className="ic-cell">
              <span className="ic-stage-num">{p.num}</span>
              <h3 className="ic-h3">{p.name}</h3>
              <p style={{ marginBottom: 16 }}>{p.tagline}</p>
              <p style={{ margin: "0 0 20px" }}>
                <span className="ic-price" style={{ fontSize: 32 }}>{p.price}</span>
                <span className="ic-note"> · {p.unit}</span>
              </p>
              <CheckList items={p.features} />
            </div>
          ))}
        </div>
      </div>
    </section>

    <div className="ic-band">
      <PricingSection />
    </div>
  </div>
);

export default Services;
