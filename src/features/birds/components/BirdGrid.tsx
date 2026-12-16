import type { Bird } from "../types/bird";
import { BirdCard } from "./BirdCard";
import "./BirdGrid.css";

interface BirdGridProps {
  birds: readonly Bird[];
  emptyMessage?: string;
}

export function BirdGrid({
  birds,
  emptyMessage = "No birds found. Try changing your search or filters.",
}: BirdGridProps) {
  if (birds.length === 0) {
    return (
      <div className="bird-grid__empty" role="status">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="bird-grid" aria-label="Bird catalogue">
      {birds.map((bird) => (
        <BirdCard key={bird.id} bird={bird} />
      ))}
    </div>
  );
}
