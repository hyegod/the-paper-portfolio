import { BrowserRouter, Route, Routes } from "react-router";
import { TransitionProvider } from "./context/TransitionContext";
import { GridOverlay } from "./components/GridOverlay";
import { MenuOverlay } from "./components/MenuOverlay";
import { ContactModal } from "./components/ContactModal";
import { EditorialCursor } from "./components/EditorialCursor";
import { HomePage } from "./pages/HomePage";
import { WorkPage } from "./pages/WorkPage";
import { AboutPage } from "./pages/AboutPage";
import { CaseStudyPage } from "./pages/CaseStudyPage";
import { LegalPage } from "./pages/LegalPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export function App() {
  return (
    <BrowserRouter>
      <TransitionProvider>
        <div className="paper-grain" aria-hidden="true" />
        <div className="ink-grain" aria-hidden="true" />
        <EditorialCursor />
        <GridOverlay />
        <MenuOverlay />
        <ContactModal />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/legal" element={<LegalPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </TransitionProvider>
    </BrowserRouter>
  );
}

export default App;
