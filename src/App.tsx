import { MobileBottomNav } from "./components/layout/MobileBottomNav";
import { PageContainer } from "./components/layout/PageContainer";
import { SiteHeader } from "./components/layout/SiteHeader";
import { BirdGrid } from "./features/birds/components/BirdGrid";
import { birds } from "./features/birds/data/birds";
import "./App.css";

function App() {
  return (
    <>
      <SiteHeader />

      <main>
        <section id="catalogue">
          <PageContainer>
            <BirdGrid birds={birds} />
          </PageContainer>
        </section>
      </main>

      <MobileBottomNav />
    </>
  );
}

export default App;
