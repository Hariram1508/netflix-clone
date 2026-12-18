import { Link, useParams } from "react-router-dom";
import MovieRow from "../components/MovieRow";
import { movies } from "../data";

export default function Details() {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 pt-20">
        <h1 className="text-2xl font-bold">Title not found</h1>
        <Link to="/" className="font-semibold text-brand hover:underline">Go back home</Link>
      </main>
    );
  }

  const similar = movies.filter((m) => m.genre === movie.genre && m.id !== movie.id);

  return (
    <main className="pb-16">
      <section className="relative pt-24">
        <div
          className="h-[55vh] min-h-[340px] w-full"
          style={{ background: `linear-gradient(135deg, ${movie.colors[0]}, ${movie.colors[1]})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-6 sm:px-6">
          <div className="animate-fadeUp max-w-2xl space-y-4">
            <Link to="/" className="inline-block text-sm font-medium text-slate-500 hover:text-brand">← Back</Link>
            <h1 className="text-4xl font-black text-slate-900 sm:text-5xl">{movie.title}</h1>
            <p className="text-sm text-slate-500">
              <span className="font-semibold text-emerald-600">{movie.match}% Match</span> · {movie.year} · {movie.rating} · {movie.genre}
            </p>
            <p className="text-base leading-relaxed text-slate-600">{movie.desc}</p>
            <div className="flex gap-3 pt-2">
              <button className="rounded-md bg-brand px-6 py-3 font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-red-700">▶ Play</button>
              <button className="rounded-md bg-slate-200 px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-300">+ My List</button>
            </div>
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <div className="mx-auto mt-12 max-w-7xl">
          <MovieRow title={`More ${movie.genre} titles`} movies={similar} />
        </div>
      )}
    </main>
  );
}
