"use client"

import { motion } from "framer-motion"
import { Play, Info } from "lucide-react"
import Link from "next/link"
import type { Anime } from "@/lib/api"

export default function Hero({ anime }: { anime: Anime }) {
  const title = anime.title_english || anime.title;
  
  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex px-4 mb-8">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-[center_top_20%]"
        style={{ 
          backgroundImage: `url('${anime.images.jpg.large_image_url || anime.images.jpg.image_url}')` 
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="container mx-auto z-10 relative flex flex-col justify-center h-full pt-16">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="max-w-3xl"
        >
          <div className="flex gap-2 mb-4">
            <span className="px-2.5 py-1 text-xs font-bold bg-primary text-white rounded shadow-sm">TV</span>
            <span className="px-2.5 py-1 text-xs font-semibold bg-white/20 text-white rounded glass shadow-sm">HD</span>
            <span className="px-2.5 py-1 text-xs font-semibold text-gray-200">{anime.score ? `${anime.score} Score` : "Unrated"}</span>
          </div>

          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight drop-shadow-2xl text-white"
          >
            {title}
          </motion.h1>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-300 text-lg mb-8 line-clamp-3 md:line-clamp-4 max-w-2xl font-medium drop-shadow-md"
          >
            {anime.synopsis}
          </motion.p>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <Link href={`/anime/${anime.mal_id}/watch`} className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(244,63,94,0.4)]">
              <Play className="fill-current w-5 h-5" />
              Watch Now
            </Link>
            
            <Link href={`/anime/${anime.mal_id}`} className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold text-lg transition-all backdrop-blur-md">
              <Info className="w-5 h-5" />
              Details
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
