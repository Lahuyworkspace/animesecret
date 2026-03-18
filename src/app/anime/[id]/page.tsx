import Image from "next/image"
import Link from "next/link"
import { Play, Heart, Star, Calendar, Clock, Tv } from "lucide-react"
import { getAnimeDetails } from "@/lib/api"
import { notFound } from "next/navigation"

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const p = await params
  const anime = await getAnimeDetails(p.id)
  return {
    title: anime ? `${anime.title_english || anime.title} - Animesecret` : "Anime Not Found",
  }
}

export default async function AnimeDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const p = await params
  const anime = await getAnimeDetails(p.id)
  
  if (!anime) {
    return notFound()
  }

  const title = anime.title_english || anime.title;
  const bannerImage = anime.images.jpg.large_image_url || anime.images.jpg.image_url;

  return (
    <div className="w-full flex flex-col min-h-screen pb-20">
      {/* Banner Section */}
      <div className="relative w-full h-[50vh] min-h-[400px]">
        <div 
          className="absolute inset-0 bg-cover bg-[center_top_30%]"
          style={{ backgroundImage: `url('${bannerImage}')` }}
        >
          <div className="absolute inset-0 bg-background/80 backdrop-blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>

        <div className="container mx-auto px-4 h-full flex items-end relative z-10 pb-8">
          <div className="flex flex-col md:flex-row gap-8 items-end md:items-stretch w-full">
            {/* Poster Image */}
            <div className="w-48 md:w-64 flex-shrink-0 rounded-xl overflow-hidden shadow-2xl border-4 border-background -mb-16 md:-mb-24 relative aspect-[2/3] bg-muted">
              <Image
                src={bannerImage}
                alt={title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 192px, 256px"
              />
            </div>
            
            {/* Header Info */}
            <div className="flex-1 pb-4">
              <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2 drop-shadow-md">{title}</h1>
              {anime.title_japanese && (
                <p className="text-gray-400 font-medium mb-4 text-lg">{anime.title_japanese}</p>
              )}
              
              <div className="flex flex-wrap gap-4 items-center mb-6 text-sm font-medium">
                <div className="flex items-center gap-1 text-yellow-500 bg-yellow-500/10 px-3 py-1.5 rounded-full backdrop-blur-sm border border-yellow-500/20">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{anime.score ? anime.score : "N/A"}</span>
                </div>
                
                {anime.year && (
                  <div className="flex items-center gap-1 text-gray-300 bg-white/5 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/5">
                    <Calendar className="w-4 h-4" />
                    <span>{anime.year}</span>
                  </div>
                )}
                
                {anime.episodes && (
                  <div className="flex items-center gap-1 text-gray-300 bg-white/5 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/5">
                    <Tv className="w-4 h-4" />
                    <span>{anime.episodes} Episodes</span>
                  </div>
                )}
                
                {anime.duration && (
                  <div className="flex items-center gap-1 text-gray-300 bg-white/5 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/5">
                    <Clock className="w-4 h-4" />
                    <span>{anime.duration}</span>
                  </div>
                )}
              </div>
              
              <div className="flex flex-wrap gap-3 mt-8">
                <Link href={`/anime/${anime.mal_id}/watch`} className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-3.5 rounded-full font-bold transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(244,63,94,0.4)]">
                  <Play className="fill-current w-5 h-5" />
                  Watch Trailer
                </Link>
                <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-3.5 rounded-full font-bold transition-all border border-white/5 backdrop-blur-md">
                  <Heart className="w-5 h-5" />
                  Add to Favorites
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="container mx-auto px-4 mt-24 md:mt-32">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-primary rounded-full shadow-[0_0_10px_rgba(244,63,94,0.5)]"></span>
                Synopsis
              </h2>
              <p className="text-gray-300 leading-relaxed text-lg bg-white/5 p-8 rounded-3xl border border-white/5 shadow-xl">
                {anime.synopsis || "No synopsis available."}
              </p>
            </section>
            
            {/* Trailer Video (If available) */}
            {anime.trailer?.youtube_id && (
              <section>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-purple-500 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]"></span>
                  Trailer
                </h2>
                <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                  <iframe 
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${anime.trailer.youtube_id}`}
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </section>
            )}
          </div>
          
          {/* Sidebar */}
          <div className="space-y-8">
            <section className="bg-white/5 p-8 rounded-3xl border border-white/5 shadow-xl">
              <h3 className="font-bold text-xl mb-6 text-white border-b border-white/10 pb-4">Information</h3>
              <div className="space-y-5 text-sm">
                <div>
                  <span className="text-gray-400 block mb-1">Status</span>
                  <span className="font-medium text-white text-base">{anime.status || "Unknown"}</span>
                </div>
                <div>
                  <span className="text-gray-400 block mb-1">Source</span>
                  <span className="font-medium text-white text-base">{anime.source || "Unknown"}</span>
                </div>
                <div>
                  <span className="text-gray-400 block mb-1">Rating</span>
                  <span className="font-medium text-white text-base">{anime.rating || "Unknown"}</span>
                </div>
                {anime.genres && anime.genres.length > 0 && (
                  <div>
                    <span className="text-gray-400 block mb-3">Genres</span>
                    <div className="flex flex-wrap gap-2">
                      {anime.genres.map((g: any) => (
                        <span key={g.mal_id} className="bg-white/10 px-4 py-1.5 rounded-full text-xs font-semibold text-gray-200 border border-white/5">
                          {g.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
