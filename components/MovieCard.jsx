import Link from "next/link";
import RatingStars from "@/components/RatingStars";

export default function MovieCard({ film }) {
  return (
    <Link href={`/film/${film._id}`}>
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-4 cursor-pointer">
        <img
          src={film.image}
          alt={film.title}
          className="w-full h-64 object-cover rounded-lg mb-3"
        />
        <h2 className="text-xl font-semibold mb-1">{film.title}</h2>
        <div className="flex items-center gap-2">
          <RatingStars rating={film.rating} />
          <span className="text-sm text-gray-600">{film.rating.toFixed(1)}</span>
        </div>
      </div>
    </Link>
  );
}
