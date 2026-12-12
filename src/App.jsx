import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout, CookieConsent } from "./components";
import { Home, ComingSoon, ViewOurWork, GetStarted, About, Services, Studio, Privacy, Terms } from "./pages";
import "./App.css";
import ClientPortal from "./pages/ClientPortal";
import ScrollReveal from "./components/site/ScrollReveal";
import ScrollToTop from "./components/site/ScrollToTop";
import { WaitlistProvider } from "./components/site/WaitlistModal";

function App() {
  return (
    <Router>
      <WaitlistProvider>
      <ScrollToTop />
      <ScrollReveal />
      <Layout>
        <Routes>
          <Route path="/client" element={<ClientPortal />} />
          <Route path="/client/login" element={<ClientPortal />} />
          <Route path="/client/reset-password" element={<ClientPortal />} />
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/portfolio" element={<ViewOurWork />} />
          <Route path="/get-started" element={<GetStarted />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/coming-soon" element={<ComingSoon />} />
          <Route path="*" element={<ComingSoon />} />
        </Routes>
      </Layout>
      </WaitlistProvider>
      <CookieConsent />
    </Router>
  );
}

export default App;
