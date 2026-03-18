"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Star } from "lucide-react"
import type { Anime } from "@/lib/api"

interface AnimeCardProps {
  anime: Anime;
  index: number;
}

export default function AnimeCard({ anime, index }: AnimeCardProps) {
  const title = anime.title_english || anime.title;
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative rounded-xl overflow-hidden card-glass cursor-pointer shadow-lg"
    >
      <Link href={`/anime/${anime.mal_id}`}>
        <div className="relative aspect-[2/3] w-full bg-muted/20">
          <Image
            src={anime.images.jpg.large_image_url || anime.images.jpg.image_url}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 16vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 transition-opacity group-hover:opacity-100 duration-500" />
          
          <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md flex items-center gap-1 text-xs font-bold text-yellow-400">
            <Star className="w-3 h-3 fill-current" />
            {anime.score || "N/A"}
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-90 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <h3 className="font-bold text-white line-clamp-2 leading-tight drop-shadow-md pb-1 text-sm md:text-base">
              {title}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              {anime.year && (
                <span className="text-xs text-gray-300 font-medium">{anime.year}</span>
              )}
              {anime.episodes && (
                <>
                  <span className="w-1 h-1 rounded-full bg-gray-500"></span>
                  <span className="text-xs text-gray-300 font-medium">{anime.episodes} EPS</span>
                </>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
