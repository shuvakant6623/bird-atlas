import { MobileBottomNav } from "./components/layout/MobileBottomNav";
import { SiteHeader } from "./components/layout/SiteHeader";
import { BirdCataloguePage } from "./features/birds/pages/BirdCataloguePage";

function App() {
  return (
    <>
      <SiteHeader />
      <BirdCataloguePage />
      <MobileBottomNav />
    </>
  );
}

export default App;
