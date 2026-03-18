import Link from "next/link"
import { PlayCircle, Github, Twitter, Disc } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background/50 backdrop-blur-lg mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 group inline-flex">
              <PlayCircle className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
              <span className="text-2xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                Anime<span className="text-primary">secret</span>
              </span>
            </Link>
            <p className="text-muted-foreground max-w-sm mb-6">
              Watch your favorite anime online in high quality. Animesecret is a demo streaming platform built with Next.js and Supabase.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all">
                <Disc className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Navigation</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/trending" className="text-muted-foreground hover:text-primary transition-colors">Trending</Link></li>
              <li><Link href="/popular" className="text-muted-foreground hover:text-primary transition-colors">Popular Movies</Link></li>
              <li><Link href="/recent" className="text-muted-foreground hover:text-primary transition-colors">Recently Added</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">Legal</h3>
            <ul className="space-y-3">
              <li><Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/dmca" className="text-muted-foreground hover:text-primary transition-colors">DMCA</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Animesecret. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            Designed for anime fans.
          </p>
        </div>
      </div>
    </footer>
  )
}
