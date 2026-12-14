import { create } from "zustand";

export interface UgcVideo {
  id: number;
  title: string;
  description?: string;
  category_tag?: string;
  product_slug: string;
  product_name?: string;
  video_url: string;
  poster_url?: string;
  duration?: string;
  display_order?: number;
  is_active?: boolean | number;
  created_at?: string;
}

export function getYouTubeEmbedUrl(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  const watchMatch = trimmed.match(/youtube\.com\/watch\?v=([a-zA-Z0-9_-]+)/);
  if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;
  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;
  const shortsMatch = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/);
  if (shortsMatch) return `https://www.youtube.com/embed/${shortsMatch[1]}`;
  if (trimmed.includes("youtube.com/embed/")) return trimmed;
  return null;
}

interface UgcVideosState {
  videos: UgcVideo[];
  isLoading: boolean;
  fetchVideos: (all?: boolean) => Promise<void>;
  createVideo: (video: Omit<UgcVideo, "id">) => Promise<boolean>;
  updateVideo: (id: number, video: Partial<UgcVideo>) => Promise<boolean>;
  deleteVideo: (id: number) => Promise<boolean>;
}

const API_BASE =
  typeof window !== "undefined" && window.location.hostname !== "localhost"
    ? "/api"
    : "http://localhost:5000/api";

export const useUgcVideosStore = create<UgcVideosState>((set, get) => ({
  videos: [],
  isLoading: false,

  fetchVideos: async (all = false) => {
    set({ isLoading: true });
    try {
      const res = await fetch(`${API_BASE}/ugc-videos${all ? "?all=true" : ""}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.videos)) {
          set({ videos: data.videos });
        }
      }
    } catch (err) {
      console.warn("Could not load UGC videos from server:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  createVideo: async (newVideo) => {
    try {
      const res = await fetch(`${API_BASE}/ugc-videos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newVideo),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        await get().fetchVideos(true);
        return true;
      }
    } catch (err) {
      console.error("Create UGC video failed:", err);
    }
    return false;
  },

  updateVideo: async (id, updatedFields) => {
    try {
      const res = await fetch(`${API_BASE}/ugc-videos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedFields),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        await get().fetchVideos(true);
        return true;
      }
    } catch (err) {
      console.error("Update UGC video failed:", err);
    }
    return false;
  },

  deleteVideo: async (id) => {
    try {
      const res = await fetch(`${API_BASE}/ugc-videos/${id}`, {
        method: "DELETE",
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        set((state) => ({
          videos: state.videos.filter((v) => v.id !== id),
        }));
        return true;
      }
    } catch (err) {
      console.error("Delete UGC video failed:", err);
    }
    return false;
  },
}));
