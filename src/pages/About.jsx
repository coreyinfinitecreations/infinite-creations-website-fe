import React from "react";
import { Link } from "react-router-dom";
import { PageHero } from "../components/site/parts";

const values = [
  { title: "Outcomes Before Tools", text: "We begin with the operational or customer problem, then choose technology that fits the job." },
  { title: "Partner, Not a Handoff", text: "You get direct communication, honest tradeoffs, and a team that stays close from discovery through improvement." },
  { title: "Connected by Design", text: "We consider the people, data, and systems around every solution so it works in the real business." },
  { title: "Useful, Measurable Progress", text: "We ship practical improvements, document what we build, and measure what changes." },
];

const About = () => (
  <div className="ic-page">
    <PageHero eyebrow="About" title="About Infinite Creations.">
      We are a technology partner for small businesses ready to simplify
      operations, connect their systems, and build what comes next.
    </PageHero>

    <section className="ic-section" style={{ paddingTop: 72 }}>
      <div className="ic-wrap" style={{ maxWidth: 820 }}>
        <p className="ic-eyebrow">Our story</p>
        <h2 className="ic-h2">Practical technology, built with the business in mind.</h2>
        <p className="ic-lead" style={{ fontSize: 18 }}>
          Infinite Creations started by helping businesses create a stronger
          digital presence. That work exposed a bigger need: teams were also
          losing time to disconnected tools, manual processes, and software that
          did not fit how they operated.
        </p>
        <p className="ic-lead" style={{ fontSize: 18 }}>
          Today we build AI-powered digital solutions and automation, from
          connected workflows and custom products to the websites that support
          them, and we are launching Infinite Studio to keep it all running. The
          goal is not more technology. It is a business that works better
          because the right technology is in place.
        </p>
      </div>
    </section>

    <section className="ic-section ic-band">
      <div className="ic-wrap">
        <p className="ic-eyebrow">What we stand for</p>
        <h2 className="ic-h2">How we work.</h2>
        <div className="ic-grid ic-grid-4" style={{ marginTop: 40 }}>
          {values.map((v) => (
            <div key={v.title} className="ic-cell">
              <h3 className="ic-h3">{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="ic-dark ic-section ic-center">
      <div className="ic-wrap">
        <h2 className="ic-h2">Have a process that should work better?</h2>
        <p className="ic-lead">
          Tell us where the friction is. We will respond with honest feedback and
          a clear next step. No pressure, no jargon.
        </p>
        <div className="ic-actions" style={{ justifyContent: "center" }}>
          <Link to="/get-started" className="ic-btn ic-btn-primary">Start a Conversation</Link>
          <Link to="/portfolio" className="ic-btn ic-btn-outline">View Our Work</Link>
        </div>
      </div>
    </section>
  </div>
);

export default About;
