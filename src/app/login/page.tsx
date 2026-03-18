"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { PlayCircle } from "lucide-react"

export default function LoginPage() {
  const [loading, setLoading] = useState(false)
  
  // Guard check
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const isSupabaseConfigured = supabaseUrl && supabaseUrl !== "your_supabase_project_url" && supabaseUrl.length > 0;

  const handleGoogleLogin = async () => {
    if (!isSupabaseConfigured) {
      alert("Please add your Supabase URL and Anon Key to .env.local to enable login.")
      return;
    }

    try {
      setLoading(true)
      const supabase = createClient()
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      })
      if (error) throw error
    } catch (error) {
      console.error("Error logging in:", error)
      alert("Error logging in with Google")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center pt-20 px-4">
      <div className="w-full max-w-md p-8 bg-white/5 border border-white/10 rounded-3xl shadow-2xl backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none" />

        <div className="flex flex-col items-center mb-10 relative z-10">
          <PlayCircle className="w-16 h-16 text-primary mb-6 drop-shadow-md" />
          <h1 className="text-3xl font-extrabold text-white mb-3 text-center leading-tight">Welcome to Animesecret</h1>
          <p className="text-gray-400 text-center font-medium leading-relaxed">
            Sign in to track your watch history, save favorites, and connect with other fans.
          </p>
        </div>

        <div className="relative z-10">
          <button 
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-white text-black font-extrabold text-lg py-4 rounded-xl hover:bg-gray-100 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)] disabled:opacity-50 disabled:hover:scale-100"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              <path fill="none" d="M1 1h22v22H1z" />
            </svg>
            {loading ? "Connecting..." : "Continue with Google"}
          </button>

          {!isSupabaseConfigured && (
            <p className="text-red-400 text-sm mt-6 text-center bg-red-500/10 px-4 py-3 rounded-lg border border-red-500/20 font-medium">
              Supabase isn't configured yet. Add your URL and Anon Key to `.env.local` to enable login.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
