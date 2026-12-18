import Hero from "../components/Hero";
import MovieRow from "../components/MovieRow";
import { movies, categories } from "../data";

export default function Home() {
  return (
    <main className="pb-16">
      <Hero movie={movies[0]} />
      <div className="mx-auto mt-10 max-w-7xl space-y-12">
        {categories.map((cat) => (
          <MovieRow key={cat} title={cat} movies={movies.filter((m) => m.cat === cat)} />
        ))}
      </div>
    </main>
  );
}
