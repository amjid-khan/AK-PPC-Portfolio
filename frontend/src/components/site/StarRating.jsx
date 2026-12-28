import { Star } from "lucide-react";

const STARS = [1, 2, 3, 4, 5];

function StarRow({ className }) {
  return STARS.map((n) => (
    <Star key={n} className={`h-full w-auto shrink-0 fill-current ${className}`} />
  ));
}

// Gold stars over grey ones, clipped to the rating, so 4.6 shows a partly filled star.
export function StarRating({ rating, className = "h-4" }) {
  return (
    <span
      role="img"
      aria-label={`${rating} out of 5 stars`}
      className={`relative inline-flex shrink-0 ${className}`}
    >
      <StarRow className="text-muted-foreground/25" />
      <span
        className="absolute inset-y-0 left-0 flex overflow-hidden"
        style={{ width: `${(rating / 5) * 100}%` }}
      >
        <StarRow className="text-star" />
      </span>
    </span>
  );
}

export const reviewCountLabel = (count) =>
  `${count} ${count === 1 ? "review" : "reviews"}`;
