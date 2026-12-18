import MovieCard from "./MovieCard";

export default function MovieRow({ title, movies }) {
  return (
    <section className="animate-fadeUp space-y-4">
      <h2 className="px-4 text-xl font-bold text-slate-900 sm:px-6 lg:px-0">{title}</h2>
      <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:px-6 lg:px-0">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
