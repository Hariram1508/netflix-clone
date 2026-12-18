// Local mock data. Posters are generated with CSS gradients, so no external images are needed.
export const movies = [
  { id: 1, title: "Neon Horizon", year: 2024, rating: "TV-MA", genre: "Sci-Fi", cat: "Trending Now", match: 98, colors: ["#f43f5e", "#8b5cf6"], desc: "In a neon-drenched future, a rogue pilot uncovers a conspiracy that could reshape the entire city." },
  { id: 2, title: "Midnight Protocol", year: 2023, rating: "TV-14", genre: "Thriller", cat: "Trending Now", match: 95, colors: ["#0ea5e9", "#1e293b"], desc: "A cybersecurity analyst must stop a silent blackout before the clock runs out." },
  { id: 3, title: "Sunday Dinners", year: 2022, rating: "TV-PG", genre: "Comedy", cat: "Trending Now", match: 92, colors: ["#fb923c", "#facc15"], desc: "Three generations of a chaotic family gather for one unforgettable weekend." },
  { id: 4, title: "The Last Lighthouse", year: 2024, rating: "TV-14", genre: "Drama", cat: "Netflix Originals", match: 97, colors: ["#14b8a6", "#0f766e"], desc: "A widowed keeper and a stranded teenager find an unexpected bond on a storm-battered coast." },
  { id: 5, title: "Iron Meridian", year: 2025, rating: "TV-MA", genre: "Action", cat: "Netflix Originals", match: 94, colors: ["#64748b", "#111827"], desc: "An elite strike team races across a collapsing continent to stop a weapon of mass disruption." },
  { id: 6, title: "Paper Kingdoms", year: 2023, rating: "TV-Y7", genre: "Fantasy", cat: "Netflix Originals", match: 90, colors: ["#a78bfa", "#ec4899"], desc: "A young cartographer draws a map that begins to rewrite the kingdom it describes." },
  { id: 7, title: "Wild Frontiers", year: 2024, rating: "TV-PG", genre: "Documentary", cat: "Top Picks for You", match: 96, colors: ["#22c55e", "#065f46"], desc: "Breathtaking journeys through the planet's last untouched ecosystems." },
  { id: 8, title: "Velvet Hours", year: 2021, rating: "TV-MA", genre: "Drama", cat: "Top Picks for You", match: 89, colors: ["#be185d", "#4c1d95"], desc: "Two rival jazz musicians reunite for one final concert in a city that never sleeps." },
  { id: 9, title: "Pixel Pirates", year: 2024, rating: "TV-Y", genre: "Comedy", cat: "Top Picks for You", match: 91, colors: ["#38bdf8", "#6366f1"], desc: "A crew of misfit game developers accidentally launches their own virtual adventure." },
  { id: 10, title: "Ashfall Run", year: 2022, rating: "TV-14", genre: "Action", cat: "Trending Now", match: 88, colors: ["#f97316", "#7f1d1d"], desc: "A courier with a dangerous package outruns bounty hunters across a volcanic wasteland." },
  { id: 11, title: "Quiet Orbit", year: 2025, rating: "TV-14", genre: "Sci-Fi", cat: "Netflix Originals", match: 93, colors: ["#3b82f6", "#a855f7"], desc: "Stranded on a distant station, an astronaut receives messages from her future self." },
  { id: 12, title: "Garden of Echoes", year: 2023, rating: "TV-PG", genre: "Documentary", cat: "Top Picks for You", match: 87, colors: ["#84cc16", "#14532d"], desc: "Scientists and artists explore how sound shapes the living world around us." },
];

export const categories = [...new Set(movies.map((m) => m.cat))];
export const genres = [...new Set(movies.map((m) => m.genre))];
