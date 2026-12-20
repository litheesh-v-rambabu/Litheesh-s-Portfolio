import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Outlet, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import Background from "./components/ui/Background";
import ScrollProgress from "./components/ui/ScrollProgress";
import PageNav from "./components/ui/PageNav";
import BackToTop from "./components/ui/BackToTop";
import { CommandPaletteProvider } from "./components/ui/CommandPalette";
import { projects } from "./constants";
import { slugify } from "./utils/slug";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ExperiencePage from "./pages/ExperiencePage";
import ProjectsPage from "./pages/ProjectsPage";
import CertificationsPage from "./pages/CertificationsPage";
import AchievementsPage from "./pages/AchievementsPage";
import ContactPage from "./pages/ContactPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import NotFoundPage from "./pages/NotFoundPage";

const projectSlugs = new Set(projects.map((p) => slugify(p.name)));

// New page: start at the top. Section hash (e.g. /#skills):
// scroll to it. Project hashes open a modal instead, so leave those alone.
const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const id = hash.slice(1);
    if (id && !projectSlugs.has(id)) {
      const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 80);
      return () => clearTimeout(t);
    }
    if (!id) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

// The home page has Bit, its own guide, so the chat assistant shows on the
// other pages only.
const SiteChat = () => (useLocation().pathname === "/" ? null : <Chatbot />);

const PageLayout = () => (
  <CommandPaletteProvider>
    <Background />
    <ScrollProgress />
    <Navbar />
    <main id="main" className="relative">
      <Outlet />
    </main>
    <PageNav />
    <Footer />
    <BackToTop />
    <SiteChat />
  </CommandPaletteProvider>
);

// `Router` can be swapped (e.g. MemoryRouter) for static previews and tests.
const App = ({ Router = BrowserRouter, routerProps = {} }) => (
  <HelmetProvider>
    <Router {...routerProps}>
      <ScrollManager />
      <Routes>
        <Route element={<PageLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Router>
  </HelmetProvider>
);

export default App;
