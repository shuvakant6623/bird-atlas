import { useMemo, useState } from "react";

import { PageContainer } from "../../../components/layout/PageContainer";
import { BirdFilters } from "../components/BirdFilters";
import type {
  ConservationFilter,
  HabitatFilter,
} from "../components/BirdFilters";
import { BirdGrid } from "../components/BirdGrid";
import { BirdSearch } from "../components/BirdSearch";
import { birds } from "../data/birds";

import "./BirdCataloguePage.css";

export function BirdCataloguePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedHabitat, setSelectedHabitat] = useState<HabitatFilter>("all");
  const [selectedConservation, setSelectedConservation] =
    useState<ConservationFilter>("all");

  const hasActiveFilters =
    selectedHabitat !== "all" || selectedConservation !== "all";

  const filteredBirds = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return birds.filter((bird) => {
      const matchesSearch =
        !query ||
        [
          bird.commonName,
          bird.scientificName,
          bird.family,
          bird.order,
          bird.description,
          ...bird.habitats,
          ...bird.nativeRange,
        ].some((field) => field.toLowerCase().includes(query));

      const matchesHabitat =
        selectedHabitat === "all" || bird.habitats.includes(selectedHabitat);

      const matchesConservation =
        selectedConservation === "all" ||
        (selectedConservation === "unassessed"
          ? bird.conservationStatus === null
          : bird.conservationStatus?.category === selectedConservation);

      return matchesSearch && matchesHabitat && matchesConservation;
    });
  }, [searchQuery, selectedHabitat, selectedConservation]);

  function resetFilters() {
    setSelectedHabitat("all");
    setSelectedConservation("all");
  }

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

            <span className="catalogue-collection__total" aria-live="polite">
              Showing {filteredBirds.length} of {birds.length} species
            </span>
          </div>

          <div className="catalogue-collection__search">
            <BirdSearch value={searchQuery} onChange={setSearchQuery} />
          </div>

          <BirdFilters
            habitat={selectedHabitat}
            conservation={selectedConservation}
            onHabitatChange={setSelectedHabitat}
            onConservationChange={setSelectedConservation}
            onReset={resetFilters}
            hasActiveFilters={hasActiveFilters}
          />

          <BirdGrid
            birds={filteredBirds}
            emptyMessage="No birds match your search and selected filters. Try changing or resetting them."
          />
        </section>
      </PageContainer>
    </main>
  );
}
