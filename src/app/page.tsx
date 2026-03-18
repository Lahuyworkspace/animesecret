import { getTrendingAnime, getTopAnime } from "@/lib/api"
import AnimeCard from "@/components/AnimeCard"
import Hero from "@/components/Hero"

export default async function Home() {
  const trendingAnime = await getTrendingAnime(12)
  const topAnime = await getTopAnime(12)
  const heroAnime = trendingAnime[0] // Use the #1 trending for the hero

  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      {heroAnime && <Hero anime={heroAnime} />}

      {/* Trending Section */}
      <section className="container mx-auto px-4 py-16 flex-1 relative z-20 -mt-20">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span className="w-1.5 h-6 bg-primary rounded-full shadow-[0_0_10px_rgba(244,63,94,0.5)]"></span>
          Trending Now
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 xl:gap-6">
          {trendingAnime.map((anime, i) => (
            <AnimeCard key={anime.mal_id} anime={anime} index={i} />
          ))}
        </div>
      </section>

      {/* Top Anime Section */}
      <section className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span className="w-1.5 h-6 bg-purple-500 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]"></span>
          Top Rated Anime
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 xl:gap-6">
          {topAnime.map((anime, i) => (
            <AnimeCard key={anime.mal_id} anime={anime} index={i} />
          ))}
        </div>
      </section>
    </div>
  )
}
