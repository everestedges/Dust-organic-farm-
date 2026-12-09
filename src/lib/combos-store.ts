import { create } from "zustand";
import comboAdBanner from "@/assets/dust-wellness-combo-advertisement.webp";

export interface CombosPageHero {
  badge: string;
  title: string;
  subtitle: string;
  hero_image_url: string;
  ad_banner_image_url: string;
  ad_banner_alt: string;
  ad_banner_link: string;
}

export interface ComboOffer {
  id: number;
  title: string;
  badge?: string;
  savings_text?: string;
  pack_tag?: string;
  description?: string;
  features: string[];
  image_url?: string;
  preset_key?: string;
  original_price: number;
  offer_price: number;
  cta_text?: string;
  cta_link?: string;
  display_order?: number;
  is_active?: boolean | number;
}

const PRESET_COMBO_ASSETS: Record<string, string> = {
  "preset:combo-ad": comboAdBanner,
};

export function resolveComboImage(url?: string | null): string {
  if (!url) return "";
  const trimmed = url.trim();
  return PRESET_COMBO_ASSETS[trimmed] || trimmed;
}

export const DEFAULT_COMBOS_HERO: CombosPageHero = {
  badge: "BUNDLE & SAVE MORE",
  title: "Combos & Variety Boxes",
  subtitle:
    "Get the complete DUST taste experience. Multipacks, Digestive duos, and seasonal refreshment bundles at exclusive direct-to-consumer prices.",
  hero_image_url: "",
  ad_banner_image_url: "preset:combo-ad",
  ad_banner_alt: "DUST Wellness Combo Advertisement — Digestive Care & Nutritious Snacking",
  ad_banner_link: "",
};

export const DEFAULT_COMBO_OFFERS: ComboOffer[] = [
  {
    id: 1,
    title: "Shahi Ragi Laddoo Mix Twin Pack (500g)",
    badge: "SUPER SAVER TWIN PACK",
    savings_text: "SAVE ₹60",
    pack_tag: "500g Value Twin Pack (2× 250g)",
    description:
      "2× Shahi Ragi & Dry Fruit Laddoo Mix (250g each). Pure millet & nut laddoo premix with zero added sugar. Yields 20–24 nutritious home-made laddoos.",
    features: [
      "2× 250g Pure Millet & Nut Laddoo Mix (500g Total)",
      "Yields 20–24 Fresh Wholesome Laddoos",
      "100% Wholesome Ingredients (Zero Added Sugar)",
      "Free Express Shipping Pan-India",
    ],
    image_url: "",
    preset_key: "ragi-twin",
    original_price: 518,
    offer_price: 458,
    cta_text: "Order Combo",
    cta_link: "/product/shahi-ragi-dry-fruit-laddoo-mix",
    display_order: 1,
    is_active: 1,
  },
  {
    id: 2,
    title: "The Royal Heritage & Superfood Pack",
    badge: "BEST SELLER COMBO",
    savings_text: "SAVE ₹160",
    pack_tag: "500g Laddoo Mix (2 Packs) + 20 Paan Sachets",
    description:
      "2× Shahi Ragi & Dry Fruit Laddoo Mix (250g each = 500g) + 20 Paan Digestive Shot Sachets (Makes 40 Fresh Shots). The ideal combination of Wholesome Laddoo premix nutrition and royal post-meal digestive freshness.",
    features: [
      "2 Packets Laddoo Mix (250g + 250g = 500g Total)",
      "20 Royal Paan Digestive Sachets (Makes 40 Fresh Shots)",
      "Free Express Shipping Pan-India",
    ],
    image_url: "",
    preset_key: "heritage-duo",
    original_price: 1218,
    offer_price: 1058,
    cta_text: "Order Combo",
    cta_link: "/product/shahi-ragi-dry-fruit-laddoo-mix",
    display_order: 2,
    is_active: 1,
  },
  {
    id: 3,
    title: "30 Shots Monthly Combo",
    badge: "MONTHLY RITUAL PACK",
    savings_text: "SAVE ₹101",
    pack_tag: "30 Shots Monthly Combo • 3 Boxes",
    description:
      "Your complete 30-day post-dinner digestive ritual. 3 boxes (30 digestive shots) of authentic Banarasi betel leaf, rose gulkand, and prebiotic inulin fiber.",
    features: [
      "30 Royal Paan Digestive Shots (30-Day Ritual)",
      "Enriched with Prebiotic Inulin Fiber",
      "Zero Artificial Preservatives & 100% Vegetarian",
      "Free Express Shipping Pan-India",
    ],
    image_url: "",
    preset_key: "paan-monthly",
    original_price: 900,
    offer_price: 799,
    cta_text: "Order Combo",
    cta_link: "/product/paan-digestive-shot",
    display_order: 3,
    is_active: 1,
  },
];

interface CombosState {
  hero: CombosPageHero;
  combos: ComboOffer[];
  isLoading: boolean;
  fetchHero: () => Promise<void>;
  updateHero: (hero: CombosPageHero) => Promise<boolean>;
  fetchCombos: (all?: boolean) => Promise<void>;
  createCombo: (combo: Omit<ComboOffer, "id">) => Promise<boolean>;
  updateCombo: (id: number, combo: Partial<ComboOffer>) => Promise<boolean>;
  deleteCombo: (id: number) => Promise<boolean>;
}

const API_BASE =
  typeof window !== "undefined" && window.location.hostname !== "localhost"
    ? "/api"
    : "http://localhost:5000/api";

export const useCombosStore = create<CombosState>((set, get) => ({
  hero: DEFAULT_COMBOS_HERO,
  combos: DEFAULT_COMBO_OFFERS,
  isLoading: false,

  fetchHero: async () => {
    try {
      const res = await fetch(`${API_BASE}/combos-page/hero`, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.hero) {
          set({ hero: { ...DEFAULT_COMBOS_HERO, ...data.hero } });
        }
      }
    } catch (err) {
      console.warn("Could not fetch combos hero config:", err);
    }
  },

  updateHero: async (heroPayload) => {
    try {
      const res = await fetch(`${API_BASE}/combos-page/hero`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(heroPayload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        set({ hero: data.hero || heroPayload });
        return true;
      }
    } catch (err) {
      console.error("Update combos hero failed:", err);
    }
    return false;
  },

  fetchCombos: async (all = false) => {
    set({ isLoading: true });
    try {
      const res = await fetch(`${API_BASE}/combo-offers${all ? "?all=true" : ""}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.combos)) {
          if (data.combos.length > 0) {
            set({ combos: data.combos });
          } else if (!all) {
            set({ combos: DEFAULT_COMBO_OFFERS });
          } else {
            set({ combos: [] });
          }
        }
      }
    } catch (err) {
      console.warn("Could not load combo offers from server:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  createCombo: async (newCombo) => {
    try {
      const res = await fetch(`${API_BASE}/combo-offers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newCombo),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        await get().fetchCombos(true);
        return true;
      }
    } catch (err) {
      console.error("Create combo offer failed:", err);
    }
    return false;
  },

  updateCombo: async (id, updatedFields) => {
    try {
      const res = await fetch(`${API_BASE}/combo-offers/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedFields),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        await get().fetchCombos(true);
        return true;
      }
    } catch (err) {
      console.error("Update combo offer failed:", err);
    }
    return false;
  },

  deleteCombo: async (id) => {
    try {
      const res = await fetch(`${API_BASE}/combo-offers/${id}`, {
        method: "DELETE",
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        set((state) => ({
          combos: state.combos.filter((c) => c.id !== id),
        }));
        return true;
      }
    } catch (err) {
      console.error("Delete combo offer failed:", err);
    }
    return false;
  },
}));
