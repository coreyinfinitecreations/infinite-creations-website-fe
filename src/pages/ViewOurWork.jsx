import React from "react";
import { Link } from "react-router-dom";
import { PageHero } from "../components/site/parts";

const projects = [
  {
    title: "Gatherflow",
    category: "Custom Product",
    description: "A purpose-built digital product that demonstrates our ability to move from an idea to a working platform.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    problem: "Turn a new product concept into a clear, usable experience supported by dependable application architecture.",
    solution: "Product strategy, experience design, and full-stack software development delivered as one connected engagement.",
    integrations: "Application data, authentication, and the supporting services needed to operate the product.",
    outcome: "A real product foundation ready to be used, learned from, and improved, rather than a static concept or prototype.",
  },
  {
    title: "Providence Medical Clinic",
    category: "Digital Foundation",
    description: "A modern healthcare website designed to make essential information and next steps easier to find.",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    problem: "Create a credible digital front door that organizes clinic information for patients across devices.",
    solution: "A responsive website with structured service content, clear calls to action, and maintainable publishing tools.",
    integrations: "Patient-access and appointment pathways connected to the clinic's broader digital experience.",
    outcome: "A clearer, more professional foundation for helping patients understand services and choose a next step.",
    url: "https://www.providenceclinic.org",
  },
];

const ViewOurWork = () => (
  <div className="ic-page">
    <PageHero eyebrow="Our work" title="Work built around real business needs.">
      A closer look at the problem, the solution, the connected systems, and the
      result, not a gallery of generic deliverables.
    </PageHero>

    <section className="ic-section" style={{ paddingTop: 72 }}>
      <div className="ic-wrap" style={{ display: "grid", gap: 56 }}>
        {projects.map((p) => (
          <article key={p.title} className="ic-grid ic-grid-2">
            <div className="ic-cell" style={{ padding: 0 }}>
              <img
                src={p.image}
                alt={`${p.title} project`}
                style={{ width: "100%", height: "100%", minHeight: 280, objectFit: "cover", display: "block" }}
              />
            </div>
            <div className="ic-cell">
              <p className="ic-eyebrow">{p.category}</p>
              <h2 className="ic-h2" style={{ fontSize: 32 }}>{p.title}</h2>
              <p style={{ marginBottom: 20 }}>{p.description}</p>
              <dl style={{ margin: 0, display: "grid", gap: 14 }}>
                {[
                  ["Customer problem", p.problem],
                  ["Solution", p.solution],
                  ["Connected systems", p.integrations],
                  ["Documented outcome", p.outcome],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt style={{ fontWeight: 700, color: "#1a1a1a" }}>{k}</dt>
                    <dd style={{ margin: "2px 0 0", color: "#666", lineHeight: 1.55 }}>{v}</dd>
                  </div>
                ))}
              </dl>
              {p.url && (
                <p style={{ margin: "24px 0 0" }}>
                  <a className="ic-btn ic-btn-outline ic-btn-sm" href={p.url} target="_blank" rel="noreferrer">
                    Visit the live project
                  </a>
                </p>
              )}
            </div>
          </article>
        ))}
        <p className="ic-note">
          We only publish results we can support. As projects produce approved
          measurements and customer stories, this collection will grow with the
          evidence.
        </p>
      </div>
    </section>

    <section className="ic-section ic-band ic-center">
      <div className="ic-wrap">
        <h2 className="ic-h2">What could work better in your business?</h2>
        <p className="ic-lead">
          Bring us the bottleneck, the disconnected process, or the product
          idea. We will help you find a practical path forward.
        </p>
        <div className="ic-actions" style={{ justifyContent: "center" }}>
          <Link to="/get-started" className="ic-btn ic-btn-primary">Start a Conversation</Link>
          <Link to="/services" className="ic-btn ic-btn-outline">Explore Services</Link>
        </div>
      </div>
    </section>
  </div>
);

export default ViewOurWork;
