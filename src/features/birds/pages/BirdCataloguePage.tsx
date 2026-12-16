import { PageContainer } from "../../../components/layout/PageContainer";
import { BirdGrid } from "../components/BirdGrid";
import { birds } from "../data/birds";

import "./BirdCataloguePage.css";

export function BirdCataloguePage() {
  return (
    <main className="catalogue-page">
      <PageContainer>
        <section className="catalogue-intro" aria-labelledby="catalogue-title">
          <div className="catalogue-intro__content">
            <p className="catalogue-intro__eyebrow">
              THE BIRD ATLAS COLLECTION
            </p>

            <h1 id="catalogue-title">
              Discover the world
              <br />
              <span>through birds.</span>
            </h1>

            <p className="catalogue-intro__description">
              Explore fascinating bird species, discover their habitats, learn
              about their characteristics, and get closer to the incredible
              diversity of the natural world.
            </p>
          </div>

          <div
            className="catalogue-intro__count"
            aria-label={`${birds.length} bird species in the collection`}
          >
            <span className="catalogue-intro__count-number">
              {birds.length.toString().padStart(2, "0")}
            </span>

            <span className="catalogue-intro__count-label">
              Species in collection
            </span>
          </div>
        </section>

        <section
          className="catalogue-collection"
          aria-labelledby="collection-title"
        >
          <div className="catalogue-collection__header">
            <div>
              <p className="catalogue-collection__eyebrow">
                EXPLORE THE COLLECTION
              </p>

              <h2 id="collection-title">Bird species</h2>
            </div>

            <span className="catalogue-collection__total">
              {birds.length} species
            </span>
          </div>

          <BirdGrid birds={birds} />
        </section>
      </PageContainer>
    </main>
  );
}
