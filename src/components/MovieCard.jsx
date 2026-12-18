import { Link } from "react-router-dom";

export default function MovieCard({ movie, className = "w-44 sm:w-52" }) {
  return (
    <Link to={`/title/${movie.id}`} className={`group block shrink-0 snap-start ${className}`}>
      <div
        className="aspect-[2/3] w-full overflow-hidden rounded-xl shadow-md transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-[1.03] group-hover:shadow-xl"
        style={{ background: `linear-gradient(160deg, ${movie.colors[0]}, ${movie.colors[1]})` }}
      >
        <div className="flex h-full flex-col justify-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-4">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-white/80">{movie.genre}</span>
          <h3 className="text-lg font-bold leading-tight text-white">{movie.title}</h3>
        </div>
      </div>
      <p className="mt-2 text-xs text-slate-500">
        <span className="font-semibold text-emerald-600">{movie.match}% Match</span> · {movie.year}
      </p>
    </Link>
  );
}
