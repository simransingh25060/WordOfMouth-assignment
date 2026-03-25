import { Star } from 'lucide-react';

export default function StarRating({ rating, size = 16, color = "currentColor" }: { rating: number, size?: number, color?: string }) {
  return (
    <div className="flex" style={{ color }}>
      {[1, 2, 3, 4, 5].map(i => (
        <Star
          key={i}
          size={size}
          fill={i <= rating ? "currentColor" : "none"}
          className={i <= rating ? "" : "text-gray-300"}
        />
      ))}
    </div>
  );
}
