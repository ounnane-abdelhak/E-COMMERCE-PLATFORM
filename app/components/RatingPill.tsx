type RatingPillProps = {
  rating: string;
  reviews: string;
};

export default function RatingPill({ rating, reviews }: RatingPillProps) {
  return (
    <div className="flex items-center gap-2 text-sm text-slate-600">
      <div className="flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-amber-700">
        <span className="text-xs">★</span>
        <span className="font-semibold">{rating}</span>
      </div>
      <span className="text-[15px] leading-none">{reviews} reviews</span>
    </div>
  );
}
