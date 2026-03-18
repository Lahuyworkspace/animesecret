export interface Anime {
  mal_id: number;
  title: string;
  title_english: string | null;
  images: {
    jpg: {
      large_image_url: string;
      image_url: string;
    };
  };
  score: number | null;
  synopsis: string | null;
  year: number | null;
  episodes: number | null;
  duration?: string;
  status?: string;
  source?: string;
  rating?: string;
  title_japanese?: string;
  genres?: Array<{mal_id: number; name: string}>;
  trailer?: {
    youtube_id: string | null;
  }
}

export async function getTrendingAnime(limit = 12): Promise<Anime[]> {
  try {
    const res = await fetch(`https://api.jikan.moe/v4/seasons/now?limit=${limit}`, {
      next: { revalidate: 3600 }
    });
    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.error("Failed to fetch trending anime:", error);
    return [];
  }
}

export async function getTopAnime(limit = 12): Promise<Anime[]> {
  try {
    const res = await fetch(`https://api.jikan.moe/v4/top/anime?limit=${limit}`, {
      next: { revalidate: 3600 }
    });
    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.error("Failed to fetch top anime:", error);
    return [];
  }
}

export async function getAnimeDetails(id: string): Promise<Anime | null> {
  try {
    const res = await fetch(`https://api.jikan.moe/v4/anime/${id}/full`, {
      next: { revalidate: 3600 }
    });
    const data = await res.json();
    return data.data || null;
  } catch (error) {
    console.error(`Failed to fetch details for anime ${id}:`, error);
    return null;
  }
}
