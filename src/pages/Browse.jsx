import { useSearchParams } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import { movies, genres } from "../data";

export default function Browse() {
  const [params, setParams] = useSearchParams();
  const rawQuery = params.get("q") || "";
  const q = rawQuery.toLowerCase();
  const genre = params.get("genre") || "All";

  const results = movies.filter(
    (m) => (genre === "All" || m.genre === genre) && m.title.toLowerCase().includes(q)
  );

  const setGenre = (g) => {
    const next = {};
    if (rawQuery) next.q = rawQuery;
    if (g !== "All") next.genre = g;
    setParams(next);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6">
      <h1 className="animate-fadeUp text-3xl font-black text-slate-900">Browse</h1>
      {rawQuery && <p className="mt-1 text-slate-500">Results for “{rawQuery}”</p>}

      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-2">
        {["All", ...genres].map((g) => (
          <button
            key={g}
            onClick={() => setGenre(g)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
              genre === g ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {results.length ? (
        <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {results.map((m) => (
            <div key={m.id} className="animate-fadeUp">
              <MovieCard movie={m} className="w-full" />
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center text-slate-500">No titles found. Try another search.</p>
      )}
    </main>
  );
}
