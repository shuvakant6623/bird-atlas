import { Search, X } from "lucide-react";

import "./BirdSearch.css";

interface BirdSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function BirdSearch({ value, onChange }: BirdSearchProps) {
  return (
    <div className="bird-search">
      <Search className="bird-search__icon" size={20} aria-hidden="true" />

      <input
        className="bird-search__input"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by bird name, scientific name, family or habitat..."
        aria-label="Search bird species"
      />

      {value && (
        <button
          className="bird-search__clear"
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
          <X size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
