import { create } from "zustand";
import aboutBannerFarmWaste from "@/assets/about-banner-farm-waste.webp";
import aboutBannerLaddoo from "@/assets/about-banner-laddoo.webp";
import almondCollage from "@/assets/almond-powder-collage.webp";
import cashewCollage from "@/assets/cashew-powder-collage.webp";

export interface HeroBanner {
  id: number;
  title: string;
  subtitle?: string;
  image_url: string;
  mobile_image_url?: string;
  alt_text?: string;
  hide_overlay?: boolean | number;
  display_order?: number;
  is_active?: boolean | number;
  created_at?: string;
}

const PRESET_HERO_ASSETS: Record<string, string> = {
  "preset:cashew": cashewCollage,
  "preset:laddoo": aboutBannerLaddoo,
  "preset:almond": almondCollage,
  "preset:farm": aboutBannerFarmWaste,
};

export function resolveHeroBannerImage(url?: string | null): string {
  if (!url) return "";
  const trimmed = url.trim();
  return PRESET_HERO_ASSETS[trimmed] || trimmed;
}

export const DEFAULT_HERO_BANNERS: HeroBanner[] = [
  {
    id: 1,
    title: "DUST™ Premium Cashew Powder",
    subtitle: "Pure Cashew Goodness | Everyday Nutrition",
    image_url: "preset:cashew",
    mobile_image_url: "/hero-cashew-mobile.webp",
    alt_text: "DUST Premium Cashew Powder - Pure Cashew Goodness",
    hide_overlay: 0,
    display_order: 1,
    is_active: 1,
  },
  {
    id: 2,
    title: "Shahi Ragi & Dry Fruit Laddoo Mix",
    subtitle: "Wholesome Laddoo Premix | Premium Nuts",
    image_url: "preset:laddoo",
    mobile_image_url: "/hero-laddoo-mobile.webp",
    alt_text: "Warm Family Laddoo Mix - DUST Wholesome Goodness",
    hide_overlay: 0,
    display_order: 2,
    is_active: 1,
  },
  {
    id: 3,
    title: "DUST™ Almond Powder",
    subtitle: "Pure Almond Goodness | Everyday Nutrition",
    image_url: "preset:almond",
    mobile_image_url: "/hero-almond-mobile.webp",
    alt_text: "DUST Almond Powder - Pure Almond Goodness",
    hide_overlay: 0,
    display_order: 3,
    is_active: 1,
  },
  {
    id: 4,
    title: "From Farm Surplus to Superfoods",
    subtitle: "100% Real Fruit & Pure Nutrition",
    image_url: "preset:farm",
    mobile_image_url: "/hero-farm-mobile.webp",
    alt_text: "From Farm Waste to Nourishing Goodness - DUST",
    hide_overlay: 1,
    display_order: 4,
    is_active: 1,
  },
];

interface HeroBannersState {
  heroBanners: HeroBanner[];
  isLoading: boolean;
  fetchHeroBanners: (all?: boolean) => Promise<void>;
  createHeroBanner: (banner: Omit<HeroBanner, "id">) => Promise<boolean>;
  updateHeroBanner: (id: number, banner: Partial<HeroBanner>) => Promise<boolean>;
  deleteHeroBanner: (id: number) => Promise<boolean>;
}

const API_BASE =
  typeof window !== "undefined" && window.location.hostname !== "localhost"
    ? "/api"
    : "http://localhost:5000/api";

export const useHeroBannersStore = create<HeroBannersState>((set, get) => ({
  heroBanners: DEFAULT_HERO_BANNERS,
  isLoading: false,

  fetchHeroBanners: async (all = false) => {
    set({ isLoading: true });
    try {
      const res = await fetch(`${API_BASE}/hero-banners${all ? "?all=true" : ""}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.banners)) {
          if (data.banners.length > 0) {
            set({ heroBanners: data.banners });
          } else if (!all) {
            set({ heroBanners: DEFAULT_HERO_BANNERS });
          } else {
            set({ heroBanners: [] });
          }
        }
      }
    } catch (err) {
      console.warn("Could not load homepage hero banners from server:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  createHeroBanner: async (newBanner) => {
    try {
      const res = await fetch(`${API_BASE}/hero-banners`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newBanner),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        await get().fetchHeroBanners(true);
        return true;
      }
    } catch (err) {
      console.error("Create hero banner failed:", err);
    }
    return false;
  },

  updateHeroBanner: async (id, updatedFields) => {
    try {
      const res = await fetch(`${API_BASE}/hero-banners/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedFields),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        await get().fetchHeroBanners(true);
        return true;
      }
    } catch (err) {
      console.error("Update hero banner failed:", err);
    }
    return false;
  },

  deleteHeroBanner: async (id) => {
    try {
      const res = await fetch(`${API_BASE}/hero-banners/${id}`, {
        method: "DELETE",
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        set((state) => ({
          heroBanners: state.heroBanners.filter((b) => b.id !== id),
        }));
        return true;
      }
    } catch (err) {
      console.error("Delete hero banner failed:", err);
    }
    return false;
  },
}));
