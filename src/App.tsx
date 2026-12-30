import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { TransitionProvider } from "./context/TransitionContext";
import { GridOverlay } from "./components/GridOverlay";
import { MenuOverlay } from "./components/MenuOverlay";
import { ContactModal } from "./components/ContactModal";
import { EditorialCursor } from "./components/EditorialCursor";
import { HomePage } from "./pages/HomePage";

const WorkPage = lazy(() => import("./pages/WorkPage").then((m) => ({ default: m.WorkPage })));
const AboutPage = lazy(() => import("./pages/AboutPage").then((m) => ({ default: m.AboutPage })));
const CaseStudyPage = lazy(() => import("./pages/CaseStudyPage").then((m) => ({ default: m.CaseStudyPage })));
const LegalPage = lazy(() => import("./pages/LegalPage").then((m) => ({ default: m.LegalPage })));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })));

export function App() {
  return (
    <BrowserRouter>
      <TransitionProvider>
        <div className="paper-grain" aria-hidden="true" />
        <EditorialCursor />
        <GridOverlay />
        <MenuOverlay />
        <ContactModal />
        <Suspense fallback={<div className="min-h-[100dvh]" style={{ backgroundColor: "var(--paper-base)" }} />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/work/:slug" element={<CaseStudyPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/legal" element={<LegalPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </TransitionProvider>
    </BrowserRouter>
  );
}

export default App;
