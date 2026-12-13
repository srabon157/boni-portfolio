import React, { useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { PageTransition } from "./components/motion/PageTransition";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { EducationPage } from "./pages/EducationPage";
import { ResearchPage } from "./pages/ResearchPage";
import { LeadershipPage } from "./pages/LeadershipPage";
import { AchievementsPage } from "./pages/AchievementsPage";
import { CreativePage } from "./pages/CreativePage";
import { ContactPage } from "./pages/ContactPage";

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
  return null;
};

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <HomePage />
            </PageTransition>
          }
        />
        <Route
          path="/about"
          element={
            <PageTransition>
              <AboutPage />
            </PageTransition>
          }
        />
        <Route
          path="/education"
          element={
            <PageTransition>
              <EducationPage />
            </PageTransition>
          }
        />
        <Route
          path="/research"
          element={
            <PageTransition>
              <ResearchPage />
            </PageTransition>
          }
        />
        <Route
          path="/leadership"
          element={
            <PageTransition>
              <LeadershipPage />
            </PageTransition>
          }
        />
        <Route
          path="/achievements"
          element={
            <PageTransition>
              <AchievementsPage />
            </PageTransition>
          }
        />
        <Route
          path="/creative"
          element={
            <PageTransition>
              <CreativePage />
            </PageTransition>
          }
        />
        <Route
          path="/contact"
          element={
            <PageTransition>
              <ContactPage />
            </PageTransition>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="archival-grain flex min-h-screen flex-col bg-[#F6F1E8] text-[#1A1714]">
          <Navbar />
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
};

export default App;
