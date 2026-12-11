import React, { useState } from "react";
import { Link } from "react-router-dom";
import { SocialIcon } from "react-social-icons";
import { CookieSettings } from "../index";
import "./Footer.css";

const Footer = () => {
  const [isCookieSettingsOpen, setIsCookieSettingsOpen] = useState(false);

  return (
    <footer className="ic-footer">
      <div className="ic-wrap">
        <div className="ic-footer-cta">
          <h2>Ready to make the technology work for you?</h2>
          <div className="ic-actions">
            <Link to="/get-started" className="ic-btn ic-btn-primary">
              Start with a Conversation
            </Link>
            <Link
              to="/get-started?topic=studio-waitlist"
              className="ic-btn ic-btn-outline"
              style={{ color: "#fff", borderColor: "#4b5563" }}
            >
              Join the Studio waitlist
            </Link>
          </div>
        </div>

        <div className="ic-footer-cols">
          <div>
            <img
              src="/infinite-creations-logo.png"
              alt="Infinite Creations"
              className="ic-footer-logo"
            />
            <p style={{ maxWidth: 320, lineHeight: 1.6, margin: 0 }}>
              AI-powered digital solutions and automation for small businesses.
            </p>
            <div className="social-links">
              {[
                "https://facebook.com/infinitecreationsagency",
                "https://instagram.com/infinitecreations",
                "https://linkedin.com/company/infinitecreations",
                "https://youtube.com/infinitecreations",
              ].map((url) => (
                <SocialIcon
                  key={url}
                  url={url}
                  bgColor="#2a2a2a"
                  style={{ height: 36, width: 36 }}
                />
              ))}
            </div>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/studio">Infinite Studio (coming soon)</Link></li>
              <li><Link to="/portfolio">Our Work</Link></li>
              <li><Link to="/about">About</Link></li>
            </ul>
          </div>
          <div>
            <h4>Get in Touch</h4>
            <ul>
              <li><Link to="/get-started">Get Started</Link></li>
              <li>
                <a href="mailto:hello@infinitecreations.io">
                  hello@infinitecreations.io
                </a>
              </li>
              <li><Link to="/client/login">Client Login</Link></li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="ic-footer-bar">
          <span>© 2026 Infinite Creations. All rights reserved.</span>
          <div className="l">
            <button type="button" onClick={() => setIsCookieSettingsOpen(true)}>
              Cookie Settings
            </button>
          </div>
        </div>
      </div>
      <p className="ic-footer-word" aria-hidden="true">Infinite Creations</p>

      <CookieSettings
        isOpen={isCookieSettingsOpen}
        onClose={() => setIsCookieSettingsOpen(false)}
      />
    </footer>
  );
};

export default Footer;
