import { BrowserRouter, Route, Routes } from "react-router";

import { MobileBottomNav } from "./components/layout/MobileBottomNav";
import { SiteHeader } from "./components/layout/SiteHeader";
import { BirdCataloguePage } from "./features/birds/pages/BirdCataloguePage";
import { BirdDetailPage } from "./features/birds/pages/BirdDetailPage";

function App() {
  return (
    <BrowserRouter>
      <SiteHeader />

      <Routes>
        <Route path="/" element={<BirdCataloguePage />} />
        <Route path="/birds/:slug" element={<BirdDetailPage />} />
      </Routes>

      <MobileBottomNav />
    </BrowserRouter>
  );
}

export default App;
