import MovieCard from "@/components/MovieCard";

async function getFilms() {
  const res = await fetch("http://localhost:3000/api/films", { cache: "no-store" });
  return res.json();
}

export default async function HomePage() {
  const films = await getFilms();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-indigo-600">Film Populer</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {films.map((film) => (
          <MovieCard key={film._id} film={film} />
        ))}
      </div>
    </div>
  );
}
