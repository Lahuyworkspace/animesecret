import { Play, SkipForward, MessageSquare, ListVideo } from "lucide-react"
import { getAnimeDetails } from "@/lib/api"
import { notFound } from "next/navigation"

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const p = await params
  const anime = await getAnimeDetails(p.id)
  return {
    title: anime ? `Watch ${anime.title_english || anime.title} Episode 1 - Animesecret` : "Watch",
  }
}

export default async function WatchPage({ params }: { params: Promise<{ id: string }> }) {
  const p = await params
  const anime = await getAnimeDetails(p.id)
  
  if (!anime) return notFound()

  const title = anime.title_english || anime.title;
  // Use known episode count or mock 12 episodes minimum for demonstration
  const numEpisodes = anime.episodes ? Math.max(anime.episodes, 1) : 12; 

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8 min-h-screen pt-24">
      {/* Main Video Section */}
      <div className="flex-1">
        {/* Video Player UI Trailer embed */}
        <div className="relative w-full aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
          {anime.trailer?.youtube_id ? (
            <iframe 
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube.com/embed/${anime.trailer.youtube_id}?autoplay=1&rel=0`}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#09090b] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800 to-black">
              <div className="p-6 rounded-full bg-white/5 backdrop-blur-md mb-6 border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.05)]">
                <Play className="w-16 h-16 text-white/50 pl-2" />
              </div>
              <p className="text-gray-400 font-medium text-lg">No video source available for this anime.</p>
            </div>
          )}
          
          {/* Custom Player Controls Top Bar Mock */}
          <div className="absolute top-0 left-0 right-0 p-6 bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
             <span className="font-semibold text-white drop-shadow-md text-lg">{title} - Episode 1</span>
          </div>
        </div>

        {/* Video Header / Actions */}
        <div className="mt-8 flex flex-col md:flex-row md:items-start justify-between gap-6 bg-white/5 p-8 rounded-3xl border border-white/5 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none" />
          
          <div className="relative z-10">
            <h1 className="text-3xl font-extrabold text-white mb-2 drop-shadow-sm">Episode 1 : The Beginning</h1>
            <p className="text-primary font-bold text-lg hover:underline cursor-pointer">{title}</p>
          </div>
          
          <div className="flex items-center gap-4 relative z-10">
            <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-full font-bold transition-colors border border-white/5 backdrop-blur-md">
              <MessageSquare className="w-5 h-5" />
              Comments (24)
            </button>
            <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-full font-bold transition-all shadow-[0_0_20px_rgba(244,63,94,0.3)] hover:scale-105 active:scale-95">
              Next EP
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar: Episodes List */}
      <div className="w-full lg:w-[380px] shrink-0">
        <div className="bg-white/5 rounded-3xl border border-white/5 shadow-2xl overflow-hidden h-full max-h-[800px] flex flex-col">
          <div className="p-6 border-b border-white/10 bg-black/40 flex items-center justify-between backdrop-blur-md">
            <h3 className="font-bold text-xl flex items-center gap-3 text-white">
              <ListVideo className="w-6 h-6 text-primary" />
              Episodes
            </h3>
            <span className="text-sm font-bold bg-white/10 px-3 py-1.5 rounded-lg text-gray-200">
              {numEpisodes} EPS
            </span>
          </div>
          
          <div className="overflow-y-auto flex-1 p-3 space-y-2">
            {Array.from({ length: numEpisodes }).map((_, i) => (
              <button 
                key={i} 
                className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${
                  i === 0 
                  ? "bg-primary/20 border border-primary/30 text-primary shadow-[0_0_15px_rgba(244,63,94,0.1)]" 
                  : "hover:bg-white/10 text-gray-300 border border-transparent"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className={`text-base font-bold w-6 text-center ${i === 0 ? "text-primary" : "text-gray-500"}`}>
                    {i + 1}
                  </span>
                  <div className="text-left">
                    <span className={`block font-semibold ${i === 0 ? "text-primary" : "text-white"}`}>Episode {i + 1}</span>
                    <span className="text-xs text-muted-foreground mt-0.5 block">Sub / Dub</span>
                  </div>
                </div>
                {i === 0 && <Play className="w-5 h-5 fill-current" />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
