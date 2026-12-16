import { BrowserRouter, HashRouter, Route, Routes } from "react-router";

import { MobileBottomNav } from "./components/layout/MobileBottomNav";
import { SiteHeader } from "./components/layout/SiteHeader";
import { BirdCataloguePage } from "./features/birds/pages/BirdCataloguePage";
import { BirdDetailPage } from "./features/birds/pages/BirdDetailPage";

function App() {
  const Router = window.electronAPI?.isDesktop ? HashRouter : BrowserRouter;

  return (
    <Router>
      <SiteHeader />

      <Routes>
        <Route path="/" element={<BirdCataloguePage />} />
        <Route path="/birds/:slug" element={<BirdDetailPage />} />
      </Routes>

      <MobileBottomNav />
    </Router>
  );
}

export default App;
