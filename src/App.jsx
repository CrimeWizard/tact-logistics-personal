import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";

import Layout from "./components/layout/Layout";
import Home from "./pages/Home";

const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const SeaFreight = lazy(() => import("./pages/services/SeaFreight"));
const AirFreight = lazy(() => import("./pages/services/AirFreight"));
const InlandTransport = lazy(() => import("./pages/services/InlandTransport"));
const CustomsClearance = lazy(() => import("./pages/services/CustomsClearance"));
const WarehousingPage = lazy(() => import("./pages/services/Warehousing"));
const ProjectLogistics = lazy(() => import("./pages/services/ProjectLogistics"));
const RoRo = lazy(() => import("./pages/services/RoRo"));
const Consultancy = lazy(() => import("./pages/services/Consultancy"));
const WhyAndIndustries = lazy(() => import("./pages/WhyAndIndustries"));
const Company = lazy(() => import("./pages/Company"));
const Contact = lazy(() => import("./pages/Contact"));
const Quote = lazy(() => import("./pages/Quote"));
const Careers = lazy(() => import("./pages/Careers"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfUse = lazy(() => import("./pages/TermsOfUse"));
const PageNotFound = lazy(() => import("./lib/PageNotFound"));

/**
 * Unfinished legal drafts are never exposed on production tactfreight.com.
 * They remain accessible only on controlled non-production review hosts
 * (localhost / *.tact-marketing.pages.dev) or when explicitly enabled for review.
 */
function isControlledLegalReviewHost() {
  if (import.meta.env.VITE_ENABLE_LEGAL_DRAFTS === "true") return true;
  if (typeof window === "undefined") return false;
  const host = window.location.hostname.toLowerCase();
  return (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host.endsWith(".tact-marketing.pages.dev") ||
    host.endsWith(".tact-logistics-personal.pages.dev")
  );
}

function DeferredPage({ children }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" aria-busy="true" />}>
      {children}
    </Suspense>
  );
}

function App() {
  const allowLegalDraftRoutes = isControlledLegalReviewHost();

  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<DeferredPage><About /></DeferredPage>} />
            <Route path="/services" element={<DeferredPage><Services /></DeferredPage>} />
            <Route path="/services/sea-freight" element={<DeferredPage><SeaFreight /></DeferredPage>} />
            <Route path="/services/air-freight" element={<DeferredPage><AirFreight /></DeferredPage>} />
            <Route path="/services/inland-transport" element={<DeferredPage><InlandTransport /></DeferredPage>} />
            <Route path="/services/customs-clearance" element={<DeferredPage><CustomsClearance /></DeferredPage>} />
            <Route path="/services/warehousing" element={<DeferredPage><WarehousingPage /></DeferredPage>} />
            <Route path="/services/project-logistics" element={<DeferredPage><ProjectLogistics /></DeferredPage>} />
            <Route path="/services/roro" element={<DeferredPage><RoRo /></DeferredPage>} />
            <Route path="/services/consultancy" element={<DeferredPage><Consultancy /></DeferredPage>} />
            <Route path="/why-us" element={<DeferredPage><WhyAndIndustries /></DeferredPage>} />
            <Route path="/company" element={<DeferredPage><Company /></DeferredPage>} />
            <Route path="/contact" element={<DeferredPage><Contact /></DeferredPage>} />
            <Route path="/quote" element={<DeferredPage><Quote /></DeferredPage>} />
            <Route path="/careers" element={<DeferredPage><Careers /></DeferredPage>} />
            {allowLegalDraftRoutes && (
              <>
                <Route path="/privacy" element={<DeferredPage><PrivacyPolicy /></DeferredPage>} />
                <Route path="/terms" element={<DeferredPage><TermsOfUse /></DeferredPage>} />
              </>
            )}
            <Route path="*" element={<DeferredPage><PageNotFound /></DeferredPage>} />
          </Route>
        </Routes>
      </Router>
    </MotionConfig>
  );
}

export default App;
