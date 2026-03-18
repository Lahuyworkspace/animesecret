"use client"

import { Play, Heart, Clock, Settings, LogOut, User } from "lucide-react"

export default function ProfilePage() {
  // In a real app, you would fetch user data and favorites from Supabase here.
  const activeTab = "history" // Mock state

  return (
    <div className="container mx-auto px-4 py-8 pt-24 min-h-screen">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 shrink-0">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 shadow-xl backdrop-blur-md">
            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-white/10">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center text-white font-bold text-xl shadow-[0_0_15px_rgba(244,63,94,0.4)]">
                AS
              </div>
              <div>
                <h2 className="font-bold text-lg text-white">Anime Fan</h2>
                <p className="text-sm text-gray-400">Free Tier</p>
              </div>
            </div>

            <nav className="space-y-2">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/20 text-primary font-bold transition-all shadow-inner">
                <Clock className="w-5 h-5" />
                Watch History
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-300 font-medium transition-all">
                <Heart className="w-5 h-5" />
                Favorites
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-300 font-medium transition-all">
                <Settings className="w-5 h-5" />
                Settings
              </button>
            </nav>

            <button className="w-full mt-8 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-white/10 hover:bg-white/5 text-gray-400 font-medium transition-all">
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 shadow-xl backdrop-blur-md min-h-[600px]">
            <h1 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-primary rounded-full shadow-[0_0_10px_rgba(244,63,94,0.5)]"></span>
              Continue Watching
            </h1>

            {/* Mock History Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="group rounded-2xl overflow-hidden bg-black/40 border border-white/5 hover:border-white/20 transition-all">
                  <div className="relative aspect-video">
                    {/* Placeholder image */}
                    <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                      <Play className="w-10 h-10 text-white/20" />
                    </div>
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button className="bg-primary text-white p-3 rounded-full shadow-[0_0_15px_rgba(244,63,94,0.5)] hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 fill-current" />
                      </button>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                      <div className="h-full bg-primary shadow-[0_0_10px_rgba(244,63,94,0.5)]" style={{ width: `${Math.random() * 60 + 20}%` }} />
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-white line-clamp-1 mb-1">Anime Title {i}</h3>
                    <p className="text-sm text-gray-400">Episode 4</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State Mock (for when there is no data) */}
            {/* <div className="flex flex-col items-center justify-center h-[400px] text-center">
              <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-6">
                <Clock className="w-10 h-10 text-gray-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No watch history yet</h3>
              <p className="text-gray-400 max-w-sm">Start watching your favorite anime, and your progress will appear here automatically.</p>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  )
}
