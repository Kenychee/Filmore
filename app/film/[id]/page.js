import Link from "next/link";
import RatingStars from "@/components/RatingStars";

async function getFilms() {
  const res = await fetch("http://localhost:3000/api/films", { cache: "no-store" });
  return res.json();
}

export default async function FilmDetail({ params }) {
  const films = await getFilms();

  // log buat ngecek data
  console.log("FILMS:", films);

  const film = films.find((f) => f._id.toString() === params.id);

  if (!film) {
    return (
      <div className="text-center py-20 text-gray-500">
        <p>Film tidak ditemukan 😢</p>
        <Link
          href="/"
          className="inline-block mt-4 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          ← Kembali ke Beranda
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden mt-8">
      <img
        src={film.image}
        alt={film.title}
        className="w-full h-96 object-cover"
      />
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-2">{film.title}</h1>
        <div className="flex items-center gap-2 mb-3">
          <RatingStars rating={film.rating} />
          <span className="text-lg font-medium">{film.rating.toFixed(1)}</span>
        </div>
        <p className="text-gray-600 mb-6 leading-relaxed">{film.description}</p>

        <Link
          href="/"
          className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          ← Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
