import "./BirdSort.css";

export type BirdSortOption =
  | "common-asc"
  | "common-desc"
  | "scientific-asc"
  | "scientific-desc"
  | "conservation";

interface BirdSortProps {
  value: BirdSortOption;
  onChange: (value: BirdSortOption) => void;
}

export function BirdSort({ value, onChange }: BirdSortProps) {
  return (
    <div className="bird-sort">
      <label className="bird-sort__field">
        <span>Sort by</span>

        <select
          value={value}
          onChange={(event) => onChange(event.target.value as BirdSortOption)}
          aria-label="Sort bird species"
        >
          <option value="common-asc">Common name: A–Z</option>
          <option value="common-desc">Common name: Z–A</option>
          <option value="scientific-asc">Scientific name: A–Z</option>
          <option value="scientific-desc">Scientific name: Z–A</option>
          <option value="conservation">Conservation priority</option>
        </select>
      </label>
    </div>
  );
}
