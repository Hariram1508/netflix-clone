import { Link } from "react-router-dom";

export default function Hero({ movie }) {
  return (
    <section className="relative overflow-hidden pt-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-20 blur-3xl"
        style={{ background: `linear-gradient(120deg, ${movie.colors[0]}, ${movie.colors[1]})` }}
      />
      <div className="relative mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center gap-6 px-4 sm:px-6">
        <span className="animate-fadeUp inline-flex w-fit rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
          Featured · {movie.genre}
        </span>
        <h1 className="animate-fadeUp max-w-2xl text-4xl font-black leading-tight text-slate-900 sm:text-6xl" style={{ animationDelay: "100ms" }}>
          {movie.title}
        </h1>
        <p className="animate-fadeUp max-w-xl text-base text-slate-600 sm:text-lg" style={{ animationDelay: "200ms" }}>
          {movie.desc}
        </p>
        <div className="animate-fadeUp flex flex-wrap gap-3" style={{ animationDelay: "300ms" }}>
          <Link to={`/title/${movie.id}`} className="rounded-md bg-brand px-6 py-3 font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-red-700">
            ▶ Play
          </Link>
          <Link to={`/title/${movie.id}`} className="rounded-md bg-slate-200 px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-300">
            More Info
          </Link>
        </div>
      </div>
    </section>
  );
}
