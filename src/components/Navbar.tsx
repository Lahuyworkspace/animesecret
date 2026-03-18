"use client"

import Link from "next/link"
import { Search, PlayCircle, Menu, User } from "lucide-react"
import { motion } from "framer-motion"

export default function Navbar() {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 glass"
    >
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <PlayCircle className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
          <span className="text-2xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            Anime<span className="text-primary">secret</span>
          </span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
            <Link href="/trending" className="hover:text-foreground transition-colors">Trending</Link>
            <Link href="/popular" className="hover:text-foreground transition-colors">Popular</Link>
            <Link href="/movies" className="hover:text-foreground transition-colors">Movies</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-white/5">
            <Search className="w-5 h-5" />
          </button>
          
          <Link href="/login" className="hidden sm:flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(244,63,94,0.3)]">
            <User className="w-4 h-4" />
            Sign In
          </Link>
          
          <button className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </motion.header>
  )
}
