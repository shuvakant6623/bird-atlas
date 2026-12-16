import type { BirdHabitat, IucnCategory } from "../types/bird";

import "./BirdFilters.css";

export type HabitatFilter = BirdHabitat | "all";
export type ConservationFilter = IucnCategory | "unassessed" | "all";

interface BirdFiltersProps {
  habitat: HabitatFilter;
  conservation: ConservationFilter;
  onHabitatChange: (value: HabitatFilter) => void;
  onConservationChange: (value: ConservationFilter) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}

const habitats: { value: BirdHabitat; label: string }[] = [
  { value: "forest", label: "Forest" },
  { value: "woodland", label: "Woodland" },
  { value: "grassland", label: "Grassland" },
  { value: "open-country", label: "Open country" },
  { value: "wetland", label: "Wetland" },
  { value: "coastal", label: "Coastal" },
  { value: "scrubland", label: "Scrubland" },
  { value: "agricultural", label: "Agricultural" },
  { value: "urban", label: "Urban" },
  { value: "desert", label: "Desert" },
  { value: "montane", label: "Montane" },
];

const conservationStatuses: {
  value: IucnCategory;
  label: string;
}[] = [
  { value: "LC", label: "Least Concern" },
  { value: "NT", label: "Near Threatened" },
  { value: "VU", label: "Vulnerable" },
  { value: "EN", label: "Endangered" },
  { value: "CR", label: "Critically Endangered" },
  { value: "EW", label: "Extinct in the Wild" },
  { value: "EX", label: "Extinct" },
  { value: "DD", label: "Data Deficient" },
  { value: "NE", label: "Not Evaluated" },
];

export function BirdFilters({
  habitat,
  conservation,
  onHabitatChange,
  onConservationChange,
  onReset,
  hasActiveFilters,
}: BirdFiltersProps) {
  return (
    <div className="bird-filters">
      <div className="bird-filters__heading">
        <span className="bird-filters__label">FILTER BY</span>

        {hasActiveFilters && (
          <button
            className="bird-filters__reset"
            type="button"
            onClick={onReset}
          >
            Reset filters
          </button>
        )}
      </div>

      <div className="bird-filters__controls">
        <label className="bird-filters__field">
          <span>Habitat</span>
          <select
            value={habitat}
            onChange={(event) =>
              onHabitatChange(event.target.value as HabitatFilter)
            }
          >
            <option value="all">All habitats</option>
            {habitats.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <label className="bird-filters__field">
          <span>Conservation status</span>
          <select
            value={conservation}
            onChange={(event) =>
              onConservationChange(event.target.value as ConservationFilter)
            }
          >
            <option value="all">All statuses</option>
            <option value="unassessed">Not assessed</option>
            {conservationStatuses.map((item) => (
              <option key={item.value} value={item.value}>
                {item.value} — {item.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
