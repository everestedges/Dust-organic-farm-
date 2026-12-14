import React, { useState, useEffect } from "react";
import { useNavigate, Navigate, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Building2,
  Users,
  DollarSign,
  TrendingUp,
  Ticket,
  Image as ImageIcon,
  BookOpen,
  Utensils,
  Star,
  MessageSquare,
  Plus,
  Edit3,
  Trash2,
  CheckCircle2,
  XCircle,
  Eye,
  LogOut,
  Save,
  Search,
  Filter,
  ArrowUpRight,
  ShieldCheck,
  Video,
  Film,
  Play,
  X,
  ThumbsUp,
  RefreshCw,
  Upload,
  Loader2,
  AlertCircle,
  Sparkles,
  Truck,
  Download,
  FileSpreadsheet,
} from "lucide-react";
import { products as initialProducts, companyInfo, Product } from "@/lib/data";
import { useAdminAuthStore } from "@/lib/admin-auth-store";
import { useTestimonialsStore, Testimonial } from "@/lib/testimonials-store";
import { useProductsStore } from "@/lib/products-store";
import { useUpcomingBannersStore, UpcomingBanner } from "@/lib/upcoming-banners-store";
import {
  useHeroBannersStore,
  HeroBanner,
  resolveHeroBannerImage,
} from "@/lib/hero-banners-store";
import { useTickerStore, DEFAULT_TICKER_ITEMS } from "@/lib/ticker-store";
import { useCouponsStore, Coupon } from "@/lib/coupons-store";
import { useCategoriesStore, Category, PackageVariant } from "@/lib/categories-store";
import {
  useCombosStore,
  ComboOffer,
  CombosPageHero,
  resolveComboImage,
} from "@/lib/combos-store";
import {
  useUgcVideosStore,
  UgcVideo,
  getYouTubeEmbedUrl,
} from "@/lib/ugc-videos-store";

export const Admin: React.FC = () => {
  const navigate = useNavigate();
  const { isAdminLoggedIn, adminLogout, adminUser } = useAdminAuthStore();

  if (!isAdminLoggedIn) {
    return <Navigate to="/admin-login" replace />;
  }

  // Active Tab State (16 Client Requirements organized in 12 Control Tabs)
  const [activeTab, setActiveTab] = useState<
    | "reports"
    | "products"
    | "categories"
    | "inventory"
    | "orders"
    | "customers"
    | "coupons"
    | "banners"
    | "combos"
    | "upcoming-banners"
    | "ugc-videos"
    | "reviews"
    | "content"
    | "leads"
  >("reports");

  // State: Upcoming Product Banners Store
  const {
    banners: upcomingBanners,
    fetchBanners: fetchUpcomingBanners,
    createBanner: createUpcomingBanner,
    updateBanner: updateUpcomingBanner,
    deleteBanner: deleteUpcomingBanner,
    isLoading: isLoadingUpcomingBanners,
  } = useUpcomingBannersStore();

  const [isUpcomingModalOpen, setIsUpcomingModalOpen] = useState(false);
  const [editingUpcomingBanner, setEditingUpcomingBanner] = useState<UpcomingBanner | null>(null);
  const [upcomingForm, setUpcomingForm] = useState({
    title: "",
    subtitle: "",
    tagline: "COMING SOON",
    launch_date: "Expected Launch: Q1 2027",
    image_url: "",
    description: "",
    cta_text: "Pre-Order Inquiry",
    cta_link: "/combos",
    display_order: 0,
  });
  const [isUploadingUpcomingImg, setIsUploadingUpcomingImg] = useState(false);
  const [isSavingUpcomingBanner, setIsSavingUpcomingBanner] = useState(false);

  // State: Homepage Hero Banners Store (4+ Live Hero Slides)
  const {
    heroBanners,
    fetchHeroBanners,
    createHeroBanner,
    updateHeroBanner,
    deleteHeroBanner,
    isLoading: isLoadingHeroBanners,
  } = useHeroBannersStore();

  const [isHeroBannerModalOpen, setIsHeroBannerModalOpen] = useState(false);
  const [editingHeroBanner, setEditingHeroBanner] = useState<HeroBanner | null>(null);
  const [heroBannerForm, setHeroBannerForm] = useState({
    title: "",
    subtitle: "",
    image_url: "",
    mobile_image_url: "",
    alt_text: "",
    hide_overlay: false,
    display_order: 1,
    is_active: true,
  });
  const [isUploadingHeroDesktopImg, setIsUploadingHeroDesktopImg] = useState(false);
  const [isUploadingHeroMobileImg, setIsUploadingHeroMobileImg] = useState(false);
  const [isSavingHeroBanner, setIsSavingHeroBanner] = useState(false);

  // State: Combos & Offer Page Store
  const {
    hero: combosHero,
    combos: comboOffers,
    fetchHero: fetchCombosHero,
    updateHero: updateCombosHero,
    fetchCombos: fetchComboOffers,
    createCombo: createComboOffer,
    updateCombo: updateComboOffer,
    deleteCombo: deleteComboOffer,
    isLoading: isLoadingComboOffers,
  } = useCombosStore();

  const [combosHeroForm, setCombosHeroForm] = useState<CombosPageHero>(combosHero);
  const [isUploadingCombosHeroBg, setIsUploadingCombosHeroBg] = useState(false);
  const [isUploadingCombosAdBanner, setIsUploadingCombosAdBanner] = useState(false);
  const [isSavingCombosHero, setIsSavingCombosHero] = useState(false);
  const [combosHeroSaveSuccess, setCombosHeroSaveSuccess] = useState(false);

  useEffect(() => {
    setCombosHeroForm(combosHero);
  }, [combosHero]);

  const [isComboOfferModalOpen, setIsComboOfferModalOpen] = useState(false);
  const [editingComboOffer, setEditingComboOffer] = useState<ComboOffer | null>(null);
  const [comboOfferForm, setComboOfferForm] = useState({
    title: "",
    badge: "COMBO OFFER",
    savings_text: "SAVE ₹100",
    pack_tag: "",
    description: "",
    featuresText: "",
    image_url: "",
    preset_key: "",
    original_price: 0,
    offer_price: 0,
    cta_text: "Order Combo",
    cta_link: "/shop",
    display_order: 1,
    is_active: true,
  });
  const [isUploadingComboOfferImg, setIsUploadingComboOfferImg] = useState(false);
  const [isSavingComboOffer, setIsSavingComboOffer] = useState(false);

  // State: Multicolor Marquee Ticker Bar Store
  const {
    items: tickerItems,
    fetchTicker,
    updateTicker,
    isLoading: isTickerLoading,
  } = useTickerStore();
  const [tickerInput, setTickerInput] = useState("");
  const [isSavingTicker, setIsSavingTicker] = useState(false);
  const [tickerSaveSuccess, setTickerSaveSuccess] = useState(false);

  useEffect(() => {
    fetchTicker();
  }, [fetchTicker]);

  useEffect(() => {
    if (tickerItems && tickerItems.length > 0) {
      setTickerInput(tickerItems.join("\n"));
    }
  }, [tickerItems]);

  const handleSaveTicker = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingTicker(true);
    setTickerSaveSuccess(false);
    const cleaned = tickerInput
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const ok = await updateTicker(cleaned.length > 0 ? cleaned : DEFAULT_TICKER_ITEMS);
    setIsSavingTicker(false);
    if (ok) {
      setTickerSaveSuccess(true);
      setTimeout(() => setTickerSaveSuccess(false), 3000);
    } else {
      alert("Failed to save ticker content to server.");
    }
  };

  // State: UGC Videos Store (Product Use Cases, Recipes & Benefits)
  const {
    videos: ugcVideos,
    fetchVideos: fetchUgcVideos,
    createVideo: createUgcVideo,
    updateVideo: updateUgcVideo,
    deleteVideo: deleteUgcVideo,
    isLoading: isLoadingUgcVideos,
  } = useUgcVideosStore();

  const [isUgcModalOpen, setIsUgcModalOpen] = useState(false);
  const [editingUgcVideo, setEditingUgcVideo] = useState<UgcVideo | null>(null);
  const [ugcForm, setUgcForm] = useState({
    title: "",
    description: "",
    category_tag: "Use Case & Benefits",
    product_slug: "all",
    video_url: "",
    poster_url: "",
    duration: "",
    display_order: 1,
    is_active: true,
  });
  const [isUploadingUgcVideo, setIsUploadingUgcVideo] = useState(false);
  const [isUploadingUgcPoster, setIsUploadingUgcPoster] = useState(false);
  const [isSavingUgcVideo, setIsSavingUgcVideo] = useState(false);

  // State: Testimonials & Written Reviews Store (Messages & Photos Only)
  const {
    testimonials,
    addTestimonial,
    updateTestimonial,
    deleteTestimonial,
    toggleApproval,
    toggleFeatured,
    markAsRead,
    markAllAsRead,
    fetchFromBackend: fetchTestimonialsFromBackend,
    resetToDefaults,
  } = useTestimonialsStore();

  const writtenTestimonials = testimonials.filter((t) => t.mediaType !== "video");
  const unreadReviewsCount = writtenTestimonials.filter((t) => t.isRead === false).length;

  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [previewVideoUrl, setPreviewVideoUrl] = useState<string | null>(null);
  const [reviewSearch, setReviewSearch] = useState("");
  const [reviewTypeFilter, setReviewTypeFilter] = useState<"all" | "image" | "text">("all");
  const [reviewProductFilter, setReviewProductFilter] = useState("all");

  // Form Fields for Testimonial Add/Edit
  const [tName, setTName] = useState("");
  const [tLocation, setTLocation] = useState("");
  const [tProductSlug, setTProductSlug] = useState(
    initialProducts[0]?.slug ?? "shahi-ragi-dry-fruit-laddoo-mix"
  );
  const [tRating, setTRating] = useState(5);
  const [tTitle, setTTitle] = useState("");
  const [tComment, setTComment] = useState("");
  const [tMediaType, setTMediaType] = useState<"text" | "image">("text");
  const [tVideoPoster, setTVideoPoster] = useState("");
  const [isUploadingReviewPoster, setIsUploadingReviewPoster] = useState(false);
  const [tVerified, setTVerified] = useState(true);
  const [tFeatured, setTFeatured] = useState(true);
  const [tApproved, setTApproved] = useState(true);

  const openNewReviewModal = () => {
    setEditingTestimonial(null);
    setTName("");
    setTLocation("");
    setTProductSlug(initialProducts[0]?.slug ?? "shahi-ragi-dry-fruit-laddoo-mix");
    setTRating(5);
    setTTitle("");
    setTComment("");
    setTMediaType("text");
    setTVideoPoster("");
    setTVerified(true);
    setTFeatured(true);
    setTApproved(true);
    setIsReviewModalOpen(true);
  };

  const openEditReviewModal = (t: Testimonial) => {
    setEditingTestimonial(t);
    setTName(t.customerName);
    setTLocation(t.location);
    setTProductSlug(t.productSlug);
    setTRating(t.rating);
    setTTitle(t.title);
    setTComment(t.comment);
    setTMediaType(t.mediaType === "image" ? "image" : "text");
    setTVideoPoster(t.videoPoster || "");
    setTVerified(t.verifiedBuyer);
    setTFeatured(t.isFeatured);
    setTApproved(t.isApproved);
    setIsReviewModalOpen(true);
  };

  const handleSaveReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tName.trim() || !tComment.trim()) return;
    if (tMediaType === "image" && !tVideoPoster.trim()) {
      alert("Please upload a photo from your device or paste an image link.");
      return;
    }

    const matchedProd = initialProducts.find((p) => p.slug === tProductSlug);
    const prodName = matchedProd ? matchedProd.name : "DUST Superfoods";

    if (editingTestimonial) {
      updateTestimonial(editingTestimonial.id, {
        customerName: tName.trim(),
        location: tLocation.trim(),
        productSlug: tProductSlug,
        productName: prodName,
        rating: tRating,
        title: tTitle.trim(),
        comment: tComment.trim(),
        mediaType: tMediaType,
        videoUrl: undefined,
        videoPoster:
          tMediaType === "image"
            ? (tVideoPoster.trim() || editingTestimonial.videoPoster)
            : undefined,
        verifiedBuyer: tVerified,
        isFeatured: tFeatured,
        isApproved: tApproved,
      });
    } else {
      addTestimonial({
        customerName: tName.trim(),
        location: tLocation.trim(),
        productSlug: tProductSlug,
        productName: prodName,
        rating: tRating,
        title: tTitle.trim(),
        comment: tComment.trim(),
        mediaType: tMediaType,
        videoUrl: undefined,
        videoPoster:
          tMediaType === "image"
            ? (tVideoPoster.trim() || undefined)
            : undefined,
        verifiedBuyer: tVerified,
        isFeatured: tFeatured,
        isApproved: tApproved,
      });
    }
    setIsReviewModalOpen(false);
  };

  // State 1: Products & Image Management via Live Database Store
  const {
    products: productsList,
    addProduct,
    updateProduct,
    updateProductPrice,
    updateProductStock,
    deleteProduct,
    fetchProducts: fetchStoreProducts,
  } = useProductsStore();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productModalTab, setProductModalTab] = useState<"basic" | "media" | "nutrition" | "ritual">("basic");

  // Inline Stock Management States
  const [stockInputs, setStockInputs] = useState<{ [id: string]: number }>({});
  const [savingStockId, setSavingStockId] = useState<string | null>(null);
  const [savedStockId, setSavedStockId] = useState<string | null>(null);

  const handleStockUpdate = async (productId: string, newStock: number) => {
    setSavingStockId(productId);
    const sanitized = Math.max(0, Number(newStock) || 0);
    const success = await updateProductStock(productId, sanitized);
    setSavingStockId(null);
    if (success) {
      setSavedStockId(productId);
      setTimeout(() => setSavedStockId(null), 2000);
    }
  };

  // Tab 1: Basic & Pricing
  const [newProductName, setNewProductName] = useState("");
  const [newProductCategory, setNewProductCategory] = useState<string>("heritage-wellness");
  const [newProductPrice, setNewProductPrice] = useState(299);
  const [newProductOriginalPrice, setNewProductOriginalPrice] = useState(349);
  const [newProductWeight, setNewProductWeight] = useState("200g");
  const [newProductServings, setNewProductServings] = useState("Makes 20 Servings");
  const [newProductStock, setNewProductStock] = useState(150);
  const [newProductSubtitle, setNewProductSubtitle] = useState("");
  const [newProductPitch, setNewProductPitch] = useState("");

  // Tab 2: Visuals & Badges
  const [newProductImageUrl, setNewProductImageUrl] = useState("");
  const [newProductGalleryUrls, setNewProductGalleryUrls] = useState("");
  const [newProductBadges, setNewProductBadges] = useState("100% NATURAL, SPRAY-DRIED, ZERO CHEMICALS");
  const [newProductAccent, setNewProductAccent] = useState<"rose" | "emerald" | "amber">("rose");
  const [isUploadingMainImg, setIsUploadingMainImg] = useState(false);
  const [isUploadingGallery, setIsUploadingGallery] = useState(false);

  // Tab 3: Description, Ingredients & Safety
  const [newProductDescription, setNewProductDescription] = useState("");
  const [newProductClaims, setNewProductClaims] = useState("100% Pure & Natural, Zero Added Sugar, Fast Absorption");
  const [newProductIngredients, setNewProductIngredients] = useState("");
  const [newProductAllergen, setNewProductAllergen] = useState("Contains no common allergens. 100% vegetarian.");
  const [newProductStorage, setNewProductStorage] = useState("Store in a cool dry place away from direct sunlight.");

  // Tab 4: Nutritional Facts
  const [newProductNutritionServing, setNewProductNutritionServing] = useState("Per 100g");
  const [newProductNutritionNote, setNewProductNutritionNote] = useState("Approximate values based on 2000 kcal diet");
  const [newProductNutritionRows, setNewProductNutritionRows] = useState<[string, string, string][]>([
    ["Energy", "45 kcal", "19%"],
    ["Protein", "1.2g", "24%"],
    ["Carbohydrates", "9.4g", "22%"],
    ["Dietary Fiber", "1.8g", "28%"],
    ["Total Fat", "0.2g", "6%"],
  ]);

  // Tab 5: Preparation Ritual & Heritage Story
  const [newProductRitualLabel, setNewProductRitualLabel] = useState("Preparation Ritual");
  const [newProductStep1Title, setNewProductStep1Title] = useState("Pour & Measure");
  const [newProductStep1Detail, setNewProductStep1Detail] = useState("Empty 1 sachet or 1 teaspoon into a glass or bowl.");
  const [newProductStep2Title, setNewProductStep2Title] = useState("Blend Smoothly");
  const [newProductStep2Detail, setNewProductStep2Detail] = useState("Add 60–100ml chilled water or milk and stir for 5 seconds.");
  const [newProductStep3Title, setNewProductStep3Title] = useState("Savor Natural Nutrition");
  const [newProductStep3Detail, setNewProductStep3Detail] = useState("Enjoy immediate digestive refreshment and natural energy.");
  const [newProductHeritageTitle, setNewProductHeritageTitle] = useState("Indian Heritage Wisdom");
  const [newProductHeritageQuote, setNewProductHeritageQuote] = useState("Inspired by time-tested Indian wellness traditions.");

  // State 2: Categories & Package Variants Store
  const {
    categories,
    variants,
    fetchCategories,
    addCategory,
    updateCategory,
    deleteCategory,
    fetchVariants,
    addVariant,
    updateVariant,
    deleteVariant,
    isLoading: isCategoriesLoading,
  } = useCategoriesStore();

  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [categoryForm, setCategoryForm] = useState({
    name: "",
    slug: "",
    desc: "",
    displayOrder: 1,
    isActive: true,
  });
  const [isSavingCategory, setIsSavingCategory] = useState(false);

  const [isVariantModalOpen, setIsVariantModalOpen] = useState(false);
  const [editingVariant, setEditingVariant] = useState<PackageVariant | null>(null);
  const [variantForm, setVariantForm] = useState({
    name: "",
    subtitle: "",
    price: "" as string | number,
    displayOrder: 1,
  });
  const [isSavingVariant, setIsSavingVariant] = useState(false);

  // State 3: Coupons & Promotional Offers Store
  const {
    coupons,
    fetchCoupons,
    addCoupon,
    updateCoupon,
    deleteCoupon,
    toggleCouponActive,
    isLoading: isCouponsLoading,
  } = useCouponsStore();

  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);
  const [couponForm, setCouponForm] = useState({
    code: "",
    discountType: "percentage" as "percentage" | "fixed",
    discountValue: 15,
    minOrderAmount: 0,
    maxDiscount: "" as string | number,
    expiryDate: "",
    description: "",
    isActive: true,
  });
  const [isSavingCoupon, setIsSavingCoupon] = useState(false);

  // State 5: Customer Reviews Moderation
  const [reviews, setReviews] = useState([
    { id: 1, author: "Ananya Sharma", location: "Pune", rating: 5, comment: "Tastes exactly like royal paan after dinner!", product: "Paan Digestive Shot", status: "Approved" },
    { id: 2, author: "Rajesh Kulkarni", location: "Mumbai", rating: 5, comment: "Authentic betel leaf and gulkand flavor in seconds!", product: "Paan Digestive Shot", status: "Approved" },
  ]);

  // State 6: Blogs & Recipes
  const [blogs, setBlogs] = useState([
    { id: 1, title: "The Science of Betel Leaf Digestion", author: "DUST Research Team", date: "24 Aug 2026", status: "Published" },
    { id: 2, title: "Why Spray-Dried Fruit Powders Retain 98% Nutrition", author: "Dr. V. Joshi", date: "15 Aug 2026", status: "Published" },
  ]);

  const [recipes, setRecipes] = useState([
    { id: 1, title: "5-Second Chilled Paan Digestive", prep: "5 Secs", product: "Paan Digestive Shot Box" },
    { id: 2, title: "Royal Gulkand & Paan Mocktail", prep: "2 Mins", product: "Paan Digestive Shot" },
  ]);

  // State 7: Customers
  const [customers, setCustomers] = useState<any[]>([]);
  const [customerSearchQuery, setCustomerSearchQuery] = useState("");

  const exportCustomersToCSV = () => {
    if (customers.length === 0) {
      alert("No registered customers found to export.");
      return;
    }

    const headers = [
      "Customer ID",
      "Full Name",
      "Email Address",
      "Mobile Number",
      "Orders Placed",
      "Total Spent (INR)",
      "Registered Date",
    ];

    const rows = customers.map((c) => [
      `"${c.id ?? ""}"`,
      `"${(c.name || "").replace(/"/g, '""')}"`,
      `"${(c.email || "").replace(/"/g, '""')}"`,
      `"${(c.phone || "").replace(/"/g, '""')}"`,
      `"${c.orders ?? 0}"`,
      `"${(c.totalSpent || "0").replace(/[^0-9.]/g, "")}"`,
      `"${(c.date || "").replace(/"/g, '""')}"`,
    ]);

    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\r\n");
    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const today = new Date().toISOString().split("T")[0];
    link.href = url;
    link.setAttribute("download", `dust-registered-customers-${today}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const filteredCustomers = customers.filter((c) => {
    if (!customerSearchQuery.trim()) return true;
    const q = customerSearchQuery.toLowerCase();
    return (
      (c.name || "").toLowerCase().includes(q) ||
      (c.email || "").toLowerCase().includes(q) ||
      (c.phone || "").toLowerCase().includes(q)
    );
  });

  // State 8: Customer Orders
  const [orders, setOrders] = useState<any[]>([]);

  // State 9: Distributor Leads
  const [distributorLeads, setDistributorLeads] = useState<any[]>([]);

  // Notification "Mark as Read" state for Coupons & Upcoming Banners (persisted in localStorage)
  const [seenCouponIds, setSeenCouponIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("dust_admin_seen_coupon_ids");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [seenBannerIds, setSeenBannerIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("dust_admin_seen_banner_ids");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const markCouponAsRead = (id: string | number) => {
    const key = String(id);
    setSeenCouponIds((prev) => {
      if (prev.includes(key)) return prev;
      const next = [...prev, key];
      try {
        localStorage.setItem("dust_admin_seen_coupon_ids", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const markAllCouponsAsRead = () => {
    const allIds = coupons.map((c) => String(c.id));
    setSeenCouponIds((prev) => {
      const next = Array.from(new Set([...prev, ...allIds]));
      try {
        localStorage.setItem("dust_admin_seen_coupon_ids", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const markBannerAsRead = (id: string | number) => {
    const key = String(id);
    setSeenBannerIds((prev) => {
      if (prev.includes(key)) return prev;
      const next = [...prev, key];
      try {
        localStorage.setItem("dust_admin_seen_banner_ids", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const markAllBannersAsRead = () => {
    const allIds = upcomingBanners.map((b) => String(b.id));
    setSeenBannerIds((prev) => {
      const next = Array.from(new Set([...prev, ...allIds]));
      try {
        localStorage.setItem("dust_admin_seen_banner_ids", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const markLeadAsRead = async (leadId: string | number) => {
    setDistributorLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, isRead: true, status: "Read" } : l))
    );
    try {
      await fetch(`${API_BASE}/distributor-leads/${leadId}/read`, { method: "PUT" });
    } catch {}
  };

  const markAllLeadsAsRead = async () => {
    setDistributorLeads((prev) =>
      prev.map((l) => ({ ...l, isRead: true, status: "Read" }))
    );
    try {
      await fetch(`${API_BASE}/distributor-leads/mark-all-read`, { method: "PUT" });
    } catch {}
  };

  const markOrderAsRead = async (orderId: string | number) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, isRead: true } : o))
    );
    try {
      await fetch(`${API_BASE}/orders/${orderId}/read`, { method: "PUT" });
    } catch {}
  };

  const markAllOrdersAsRead = async () => {
    setOrders((prev) => prev.map((o) => ({ ...o, isRead: true })));
    try {
      await fetch(`${API_BASE}/orders/mark-all-read`, { method: "PUT" });
    } catch {}
  };

  const unreadCouponsCount = coupons.filter((c) => !seenCouponIds.includes(String(c.id))).length;
  const unreadBannersCount = upcomingBanners.filter((b) => !seenBannerIds.includes(String(b.id))).length;
  const unreadLeadsCount = distributorLeads.filter((l) => !l.isRead).length;
  const unreadOrdersCount = orders.filter((o) => !o.isRead).length;

  const [isLoadingLive, setIsLoadingLive] = useState(false);

  const API_BASE =
    typeof window !== "undefined" && window.location.hostname !== "localhost"
      ? "/api"
      : "http://localhost:5000/api";

  const fetchOrdersOnly = async () => {
    try {
      const ordersRes = await fetch(`${API_BASE}/orders`, { cache: "no-store" });
      if (ordersRes.ok) {
        const data = await ordersRes.json();
        if (data.success && Array.isArray(data.orders)) {
          setOrders(
            data.orders.map((o: any) => ({
              id: o.order_reference || `DST-${o.id}`,
              customer: o.customer_name || "Valued Customer",
              email: o.customer_email || "N/A",
              phone: o.customer_phone || "N/A",
              total: Number(o.total_amount) || 0,
              payment: `${o.payment_status || "PAID"} (${o.payment_method || "UPI"})`,
              status: o.order_status || "Pending",
              items: o.items_summary || "1x DUST Blend",
              awb: o.velocity_awb || o.tracking_awb || "Pending Dispatch",
              courier: o.courier_name || "",
              labelUrl: o.velocity_label_url || "",
              velocityStatus: o.velocity_status || "",
              isRead: Boolean(o.is_read),
              date: o.created_at
                ? new Date(o.created_at).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
                : "Today",
            }))
          );
        }
      }
    } catch (err) {
      console.warn("Could not poll live orders:", err);
    }
  };

  const fetchLiveDatabaseData = async () => {
    setIsLoadingLive(true);
    try {
      // 1. Fetch live orders
      await fetchOrdersOnly();

      // 2. Fetch live registered customers
      const usersRes = await fetch(`${API_BASE}/users`, { cache: "no-store" });
      if (usersRes.ok) {
        const data = await usersRes.json();
        if (data.success && Array.isArray(data.users)) {
          setCustomers(
            data.users.map((u: any) => ({
              id: u.id,
              name: u.full_name || "Registered User",
              email: u.email,
              phone: u.phone || "N/A",
              orders: u.orders_count || 0,
              totalSpent: `₹${Number(u.total_spent || 0).toLocaleString("en-IN")}`,
              date: u.created_at
                ? new Date(u.created_at).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
                : "Recent",
            }))
          );
        }
      }

      // 3. Fetch distributor leads
      const leadsRes = await fetch(`${API_BASE}/distributor-leads`, { cache: "no-store" });
      if (leadsRes.ok) {
        const data = await leadsRes.json();
        if (data.success && Array.isArray(data.leads)) {
          setDistributorLeads(
            data.leads.map((l: any) => ({
              id: l.id,
              name: l.contact_name,
              company: l.company_name,
              phone: l.phone,
              email: l.email,
              location: l.city_state,
              channel: l.channel,
              investment: l.investment_capacity,
              message: l.message || "",
              isRead: Boolean(l.is_read),
              status: l.is_read ? "Read" : (l.status || "New"),
              date: l.created_at
                ? new Date(l.created_at).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
                : "Recent",
            }))
          );
        }
      }

      // 4. Fetch live products from MySQL
      fetchStoreProducts();

      // 5. Fetch homepage hero banners, combos page & upcoming banners from MySQL
      fetchHeroBanners(true);
      fetchCombosHero();
      fetchComboOffers(true);
      fetchUpcomingBanners(true);

      // 6. Fetch live UGC videos & customer written reviews
      fetchUgcVideos(true);
      fetchTestimonialsFromBackend();

      // 7. Fetch discount coupons & promotional offers
      fetchCoupons(true);

      // 8. Fetch product categories & package variants
      fetchCategories(true);
      fetchVariants();
    } catch (err) {
      console.warn("Could not load live database records:", err);
    } finally {
      setIsLoadingLive(false);
    }
  };

  useEffect(() => {
    fetchLiveDatabaseData();
    const reviewSyncTimer = setInterval(() => {
      fetchOrdersOnly();
      fetchTestimonialsFromBackend();
    }, 15000);
    return () => clearInterval(reviewSyncTimer);
  }, []);

  // Image Upload Helpers (Upload directly from laptop / mobile device)
  const uploadImageFile = async (file: File): Promise<string | null> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const base64Data = reader.result as string;
          const res = await fetch(`${API_BASE}/upload-image`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ image: base64Data, filename: file.name }),
          });
          const data = await res.json();
          if (data.success && data.url) {
            resolve(data.url);
          } else {
            alert(`Upload failed: ${data.error || "Unknown server error"}`);
            resolve(null);
          }
        } catch (err: any) {
          alert(`Image upload error: ${err.message}`);
          resolve(null);
        }
      };
      reader.onerror = () => {
        alert("Failed to read image from device.");
        resolve(null);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleMainImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingMainImg(true);
    const uploadedUrl = await uploadImageFile(file);
    setIsUploadingMainImg(false);
    if (uploadedUrl) {
      setNewProductImageUrl(uploadedUrl);
    }
    e.target.value = "";
  };

  const handleReviewPosterUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingReviewPoster(true);
    const uploadedUrl = await uploadImageFile(file);
    setIsUploadingReviewPoster(false);
    if (uploadedUrl) {
      setTVideoPoster(uploadedUrl);
    }
    e.target.value = "";
  };

  const uploadVideoFile = async (file: File): Promise<string | null> => {
    if (file.size > 50 * 1024 * 1024) {
      alert("Video file size is too large. Please select a video under 50 MB.");
      return null;
    }
    try {
      const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const res = await fetch(`${API_BASE}/upload-video`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ video: base64Data, filename: file.name }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.url) {
        return data.url;
      }
      alert(`Video upload failed: ${data.error || "Unknown server error"}`);
      return null;
    } catch (err: any) {
      alert(`Video upload error: ${err.message}`);
      return null;
    }
  };

  // UGC Videos Modal & CRUD Handlers
  const openNewUgcVideoModal = () => {
    setEditingUgcVideo(null);
    setUgcForm({
      title: "",
      description: "",
      category_tag: "Use Case & Benefits",
      product_slug: "all",
      video_url: "",
      poster_url: "",
      duration: "",
      display_order: ugcVideos.length + 1,
      is_active: true,
    });
    setIsUgcModalOpen(true);
  };

  const openEditUgcVideoModal = (vid: UgcVideo) => {
    setEditingUgcVideo(vid);
    setUgcForm({
      title: vid.title || "",
      description: vid.description || "",
      category_tag: vid.category_tag || "Use Case & Benefits",
      product_slug: vid.product_slug || "all",
      video_url: vid.video_url || "",
      poster_url: vid.poster_url || "",
      duration: vid.duration || "",
      display_order: vid.display_order ?? 1,
      is_active: vid.is_active === undefined ? true : Boolean(vid.is_active),
    });
    setIsUgcModalOpen(true);
  };

  const handleUgcVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingUgcVideo(true);
    const url = await uploadVideoFile(file);
    setIsUploadingUgcVideo(false);
    if (url) {
      setUgcForm((prev) => ({ ...prev, video_url: url }));
    }
    e.target.value = "";
  };

  const handleUgcPosterUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingUgcPoster(true);
    const url = await uploadImageFile(file);
    setIsUploadingUgcPoster(false);
    if (url) {
      setUgcForm((prev) => ({ ...prev, poster_url: url }));
    }
    e.target.value = "";
  };

  const handleSaveUgcVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ugcForm.video_url.trim()) {
      alert("Please upload a UGC video file or paste a video link.");
      return;
    }
    setIsSavingUgcVideo(true);
    try {
      const matchedProd =
        ugcForm.product_slug === "all"
          ? null
          : productsList.find((p) => p.slug === ugcForm.product_slug) ||
            initialProducts.find((p) => p.slug === ugcForm.product_slug);

      const payload = {
        title: ugcForm.title.trim() || (matchedProd ? `${matchedProd.name} — Use Case & Benefits` : "DUST Superfoods Use Case"),
        description: ugcForm.description.trim(),
        category_tag: ugcForm.category_tag.trim() || "Use Case & Benefits",
        product_slug: ugcForm.product_slug || "all",
        product_name: matchedProd ? matchedProd.name : "All DUST Products",
        video_url: ugcForm.video_url.trim(),
        poster_url: ugcForm.poster_url.trim(),
        duration: ugcForm.duration.trim(),
        display_order: Number(ugcForm.display_order) || 1,
        is_active: ugcForm.is_active,
      };

      if (editingUgcVideo) {
        const ok = await updateUgcVideo(editingUgcVideo.id, payload);
        if (ok) setIsUgcModalOpen(false);
        else alert("Failed to update UGC video.");
      } else {
        const ok = await createUgcVideo(payload);
        if (ok) setIsUgcModalOpen(false);
        else alert("Failed to upload UGC video.");
      }
    } finally {
      setIsSavingUgcVideo(false);
    }
  };

  const handleDeleteUgcVideo = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this UGC video?")) {
      await deleteUgcVideo(id);
    }
  };

  // Category Modal Handlers
  const openNewCategoryModal = () => {
    setEditingCategory(null);
    setCategoryForm({
      name: "",
      slug: "",
      desc: "",
      displayOrder: categories.length + 1,
      isActive: true,
    });
    setIsCategoryModalOpen(true);
  };

  const openEditCategoryModal = (cat: Category) => {
    if (!cat) return;
    setEditingCategory(cat);
    setCategoryForm({
      name: cat.name || "",
      slug: cat.slug || "",
      desc: cat.desc || cat.description || "",
      displayOrder: Number(cat.displayOrder) || 1,
      isActive: cat.isActive !== false,
    });
    setIsCategoryModalOpen(true);
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = categoryForm.name.trim();
    if (!cleanName) {
      alert("Please enter a category name");
      return;
    }
    const cleanSlug = (categoryForm.slug || cleanName)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    setIsSavingCategory(true);
    try {
      if (editingCategory) {
        const ok = await updateCategory(editingCategory.id, {
          name: cleanName,
          slug: cleanSlug,
          desc: categoryForm.desc.trim(),
          description: categoryForm.desc.trim(),
          displayOrder: Number(categoryForm.displayOrder) || 1,
          isActive: categoryForm.isActive,
        });
        if (ok) {
          setIsCategoryModalOpen(false);
          setEditingCategory(null);
        }
      } else {
        const ok = await addCategory({
          name: cleanName,
          slug: cleanSlug,
          desc: categoryForm.desc.trim(),
          description: categoryForm.desc.trim(),
          displayOrder: Number(categoryForm.displayOrder) || categories.length + 1,
          isActive: categoryForm.isActive,
        });
        if (ok) {
          setIsCategoryModalOpen(false);
        }
      }
    } finally {
      setIsSavingCategory(false);
    }
  };

  const handleDeleteCategory = async (cat: Category) => {
    if (window.confirm(`Are you sure you want to delete category "${cat.name}"? Products under this category might need to be reassigned.`)) {
      await deleteCategory(cat.id);
    }
  };

  // Package Variant Modal Handlers
  const openNewVariantModal = () => {
    setEditingVariant(null);
    setVariantForm({
      name: "",
      subtitle: "",
      price: "",
      displayOrder: variants.length + 1,
    });
    setIsVariantModalOpen(true);
  };

  const openEditVariantModal = (v: PackageVariant) => {
    if (!v) return;
    setEditingVariant(v);
    setVariantForm({
      name: v.name || "",
      subtitle: v.subtitle || "",
      price: v.price !== null && v.price !== undefined ? v.price : "",
      displayOrder: Number(v.displayOrder) || 1,
    });
    setIsVariantModalOpen(true);
  };

  const handleSaveVariant = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = variantForm.name.trim();
    if (!cleanName) {
      alert("Please enter a package variant name (e.g. 200g Standard Pouch)");
      return;
    }
    setIsSavingVariant(true);
    try {
      const priceNum = variantForm.price !== "" && !isNaN(Number(variantForm.price)) ? Number(variantForm.price) : null;
      if (editingVariant) {
        const ok = await updateVariant(editingVariant.id, {
          name: cleanName,
          subtitle: variantForm.subtitle.trim(),
          price: priceNum,
          displayOrder: Number(variantForm.displayOrder) || 1,
        });
        if (ok) {
          setIsVariantModalOpen(false);
          setEditingVariant(null);
        }
      } else {
        const ok = await addVariant({
          name: cleanName,
          subtitle: variantForm.subtitle.trim(),
          price: priceNum,
          displayOrder: Number(variantForm.displayOrder) || variants.length + 1,
        });
        if (ok) {
          setIsVariantModalOpen(false);
        }
      }
    } finally {
      setIsSavingVariant(false);
    }
  };

  const handleDeleteVariant = async (v: PackageVariant) => {
    if (window.confirm(`Are you sure you want to delete package variant "${v.name}"?`)) {
      await deleteVariant(v.id);
    }
  };

  // Upcoming Product Banners Modal & CRUD handlers
  const openNewUpcomingBannerModal = () => {
    setEditingUpcomingBanner(null);
    setUpcomingForm({
      title: "Dragon Berry Blast Fruit Drink Powder",
      subtitle: "Real Fruit Goodness • Instant Refreshment • Energizing & Reviving",
      tagline: "COMING SOON",
      launch_date: "Expected Launch: Q1 2027",
      image_url: "/banners/dragon-berry-blast-upcoming.jpg",
      description: "Pure dried dragon fruit, strawberries & blueberries drink powder. Just add water and shake.",
      cta_text: "Stay Tuned",
      cta_link: "/contact",
      display_order: upcomingBanners.length + 1,
    });
    setIsUpcomingModalOpen(true);
  };

  const openEditUpcomingBannerModal = (banner: UpcomingBanner) => {
    setEditingUpcomingBanner(banner);
    setUpcomingForm({
      title: banner.title || "",
      subtitle: banner.subtitle || "",
      tagline: banner.tagline || "COMING SOON • IN THE PIPELINE",
      launch_date: banner.launch_date || "",
      image_url: banner.image_url || "",
      description: banner.description || "",
      cta_text: banner.cta_text || "Pre-Order Inquiry",
      cta_link: banner.cta_link || "/combos",
      display_order: banner.display_order ?? 0,
    });
    setIsUpcomingModalOpen(true);
  };

  const handleSaveUpcomingBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!upcomingForm.title.trim()) {
      alert("Please enter a title for the upcoming product banner.");
      return;
    }
    if (!upcomingForm.image_url.trim()) {
      alert("Please upload or provide an image for the banner.");
      return;
    }
    setIsSavingUpcomingBanner(true);
    try {
      if (editingUpcomingBanner) {
        const ok = await updateUpcomingBanner(editingUpcomingBanner.id, upcomingForm);
        if (ok) {
          setIsUpcomingModalOpen(false);
        } else {
          alert("Failed to update banner. Please check the server connection.");
        }
      } else {
        const ok = await createUpcomingBanner({
          ...upcomingForm,
          is_active: 1,
        });
        if (ok) {
          setIsUpcomingModalOpen(false);
        } else {
          alert("Failed to create banner. Please check the server connection.");
        }
      }
    } finally {
      setIsSavingUpcomingBanner(false);
    }
  };

  const handleDeleteUpcomingBanner = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this upcoming product banner?")) {
      await deleteUpcomingBanner(id);
    }
  };

  const handleUpcomingImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingUpcomingImg(true);
    const uploadedUrl = await uploadImageFile(file);
    setIsUploadingUpcomingImg(false);
    if (uploadedUrl) {
      setUpcomingForm((prev) => ({ ...prev, image_url: uploadedUrl }));
    }
    e.target.value = "";
  };

  // Homepage Hero Banners Modal & CRUD handlers
  const openNewHeroBannerModal = () => {
    setEditingHeroBanner(null);
    setHeroBannerForm({
      title: "",
      subtitle: "",
      image_url: "",
      mobile_image_url: "",
      alt_text: "",
      hide_overlay: false,
      display_order: heroBanners.length + 1,
      is_active: true,
    });
    setIsHeroBannerModalOpen(true);
  };

  const openEditHeroBannerModal = (banner: HeroBanner) => {
    setEditingHeroBanner(banner);
    setHeroBannerForm({
      title: banner.title || "",
      subtitle: banner.subtitle || "",
      image_url: banner.image_url || "",
      mobile_image_url: banner.mobile_image_url || "",
      alt_text: banner.alt_text || banner.title || "",
      hide_overlay: Boolean(banner.hide_overlay),
      display_order: banner.display_order ?? 1,
      is_active: banner.is_active === undefined ? true : Boolean(banner.is_active),
    });
    setIsHeroBannerModalOpen(true);
  };

  const handleSaveHeroBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroBannerForm.image_url.trim()) {
      alert("Please upload or provide a Desktop Banner Image.");
      return;
    }

    setIsSavingHeroBanner(true);
    try {
      const payload = {
        ...heroBannerForm,
        title: heroBannerForm.title.trim() || `Hero Slide ${heroBannerForm.display_order || 1}`,
        alt_text: heroBannerForm.alt_text.trim() || heroBannerForm.title.trim() || "DUST Homepage Banner",
      };

      if (editingHeroBanner) {
        const ok = await updateHeroBanner(editingHeroBanner.id, payload);
        if (ok) {
          setIsHeroBannerModalOpen(false);
        } else {
          alert("Failed to update hero banner. Please check the server connection.");
        }
      } else {
        const ok = await createHeroBanner(payload);
        if (ok) {
          setIsHeroBannerModalOpen(false);
        } else {
          alert("Failed to add hero banner. Please check the server connection.");
        }
      }
    } finally {
      setIsSavingHeroBanner(false);
    }
  };

  const handleDeleteHeroBanner = async (id: number) => {
    if (heroBanners.length <= 1) {
      alert("At least 1 active homepage banner slide must remain.");
      return;
    }
    if (window.confirm("Are you sure you want to delete this homepage hero slide?")) {
      await deleteHeroBanner(id);
    }
  };

  const handleHeroDesktopImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingHeroDesktopImg(true);
    const uploadedUrl = await uploadImageFile(file);
    setIsUploadingHeroDesktopImg(false);
    if (uploadedUrl) {
      setHeroBannerForm((prev) => ({ ...prev, image_url: uploadedUrl }));
    }
    e.target.value = "";
  };

  const handleHeroMobileImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingHeroMobileImg(true);
    const uploadedUrl = await uploadImageFile(file);
    setIsUploadingHeroMobileImg(false);
    if (uploadedUrl) {
      setHeroBannerForm((prev) => ({ ...prev, mobile_image_url: uploadedUrl }));
    }
    e.target.value = "";
  };

  // Combos Page Hero & Offer Banner Handlers
  const handleUploadCombosHeroBgImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingCombosHeroBg(true);
    const uploadedUrl = await uploadImageFile(file);
    setIsUploadingCombosHeroBg(false);
    if (uploadedUrl) {
      setCombosHeroForm((prev) => ({ ...prev, hero_image_url: uploadedUrl }));
    }
    e.target.value = "";
  };

  const handleUploadCombosAdBannerImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingCombosAdBanner(true);
    const uploadedUrl = await uploadImageFile(file);
    setIsUploadingCombosAdBanner(false);
    if (uploadedUrl) {
      setCombosHeroForm((prev) => ({ ...prev, ad_banner_image_url: uploadedUrl }));
    }
    e.target.value = "";
  };

  const handleSaveCombosHero = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingCombosHero(true);
    setCombosHeroSaveSuccess(false);
    const ok = await updateCombosHero(combosHeroForm);
    setIsSavingCombosHero(false);
    if (ok) {
      setCombosHeroSaveSuccess(true);
      setTimeout(() => setCombosHeroSaveSuccess(false), 3000);
    } else {
      alert("Failed to update Combos & Offer page hero settings.");
    }
  };

  const openNewComboOfferModal = () => {
    setEditingComboOffer(null);
    setComboOfferForm({
      title: "",
      badge: "SPECIAL COMBO OFFER",
      savings_text: "SAVE ₹100",
      pack_tag: "",
      description: "",
      featuresText: "Free Express Shipping Pan-India\n100% Natural Ingredients",
      image_url: "",
      preset_key: "",
      original_price: 599,
      offer_price: 499,
      cta_text: "Order Combo",
      cta_link: "/shop",
      display_order: comboOffers.length + 1,
      is_active: true,
    });
    setIsComboOfferModalOpen(true);
  };

  const openEditComboOfferModal = (combo: ComboOffer) => {
    setEditingComboOffer(combo);
    setComboOfferForm({
      title: combo.title || "",
      badge: combo.badge || "COMBO OFFER",
      savings_text: combo.savings_text || "",
      pack_tag: combo.pack_tag || "",
      description: combo.description || "",
      featuresText: Array.isArray(combo.features) ? combo.features.join("\n") : "",
      image_url: combo.image_url || "",
      preset_key: combo.preset_key || "",
      original_price: Number(combo.original_price) || 0,
      offer_price: Number(combo.offer_price) || 0,
      cta_text: combo.cta_text || "Order Combo",
      cta_link: combo.cta_link || "/shop",
      display_order: combo.display_order ?? 1,
      is_active: combo.is_active === undefined ? true : Boolean(combo.is_active),
    });
    setIsComboOfferModalOpen(true);
  };

  const handleUploadComboOfferImg = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingComboOfferImg(true);
    const uploadedUrl = await uploadImageFile(file);
    setIsUploadingComboOfferImg(false);
    if (uploadedUrl) {
      setComboOfferForm((prev) => ({ ...prev, image_url: uploadedUrl }));
    }
    e.target.value = "";
  };

  const handleSaveComboOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comboOfferForm.title.trim()) {
      alert("Please enter a combo / offer title.");
      return;
    }

    setIsSavingComboOffer(true);
    try {
      const payload = {
        title: comboOfferForm.title.trim(),
        badge: comboOfferForm.badge.trim() || "COMBO OFFER",
        savings_text: comboOfferForm.savings_text.trim(),
        pack_tag: comboOfferForm.pack_tag.trim(),
        description: comboOfferForm.description.trim(),
        features: comboOfferForm.featuresText
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean),
        image_url: comboOfferForm.image_url.trim(),
        preset_key: comboOfferForm.preset_key,
        original_price: Number(comboOfferForm.original_price) || 0,
        offer_price: Number(comboOfferForm.offer_price) || 0,
        cta_text: comboOfferForm.cta_text.trim() || "Order Combo",
        cta_link: comboOfferForm.cta_link.trim() || "/shop",
        display_order: Number(comboOfferForm.display_order) || 1,
        is_active: comboOfferForm.is_active,
      };

      if (editingComboOffer) {
        const ok = await updateComboOffer(editingComboOffer.id, payload);
        if (ok) {
          setIsComboOfferModalOpen(false);
        } else {
          alert("Failed to update combo offer.");
        }
      } else {
        const ok = await createComboOffer(payload);
        if (ok) {
          setIsComboOfferModalOpen(false);
        } else {
          alert("Failed to create combo offer.");
        }
      }
    } finally {
      setIsSavingComboOffer(false);
    }
  };

  const handleDeleteComboOffer = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this combo / offer card?")) {
      await deleteComboOffer(id);
    }
  };

  // Coupons & Offers Modal & CRUD Handlers
  const openNewCouponModal = () => {
    setEditingCoupon(null);
    setCouponForm({
      code: "",
      discountType: "percentage",
      discountValue: 15,
      minOrderAmount: 499,
      maxDiscount: "",
      expiryDate: "2026-12-31",
      description: "15% OFF on orders over ₹499",
      isActive: true,
    });
    setIsCouponModalOpen(true);
  };

  const openEditCouponModal = (cpn: Coupon) => {
    setEditingCoupon(cpn);
    setCouponForm({
      code: cpn.code,
      discountType: cpn.discountType,
      discountValue: cpn.discountValue,
      minOrderAmount: cpn.minOrderAmount || 0,
      maxDiscount: cpn.maxDiscount ?? cpn.maxDiscountAmount ?? "",
      expiryDate: (cpn.expiryDate ? cpn.expiryDate.split("T")[0] : "") || "",
      description: cpn.description || "",
      isActive: cpn.isActive,
    });
    setIsCouponModalOpen(true);
  };

  const handleSaveCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = couponForm.code.trim().toUpperCase();
    if (!cleanCode) {
      alert("Please enter a valid coupon code (e.g. SUMMER20)");
      return;
    }
    const val = Number(couponForm.discountValue);
    if (isNaN(val) || val <= 0) {
      alert("Please enter a valid discount value greater than 0");
      return;
    }
    setIsSavingCoupon(true);
    try {
      const maxDisc =
        couponForm.maxDiscount !== "" && !isNaN(Number(couponForm.maxDiscount))
          ? Number(couponForm.maxDiscount)
          : null;

      const payload = {
        originalCode: editingCoupon ? editingCoupon.code : undefined,
        code: cleanCode,
        discountType: couponForm.discountType,
        discountValue: val,
        minOrderAmount: Number(couponForm.minOrderAmount) || 0,
        maxDiscountAmount: maxDisc,
        maxDiscount: maxDisc,
        expiryDate: couponForm.expiryDate || "",
        description: couponForm.description.trim(),
        isActive: couponForm.isActive,
      };

      if (editingCoupon) {
        const ok = await updateCoupon(editingCoupon.id, payload);
        if (ok) {
          setIsCouponModalOpen(false);
          setEditingCoupon(null);
        } else {
          alert("Failed to update coupon. Please check connection.");
        }
      } else {
        const res = await addCoupon(payload);
        if (res) {
          setIsCouponModalOpen(false);
        } else {
          alert("Failed to create coupon. A coupon with this code might already exist.");
        }
      }
    } finally {
      setIsSavingCoupon(false);
    }
  };

  const handleDeleteCoupon = async (cpn: Coupon) => {
    if (window.confirm(`Are you sure you want to permanently delete coupon "${cpn.code}"?`)) {
      await deleteCoupon(cpn.id);
    }
  };

  const handleGalleryImagesUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setIsUploadingGallery(true);
    const uploadedUrls: string[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file) {
        const url = await uploadImageFile(file);
        if (url) uploadedUrls.push(url);
      }
    }
    setIsUploadingGallery(false);
    if (uploadedUrls.length > 0) {
      setNewProductGalleryUrls((prev) => {
        const existing = prev.trim();
        return existing ? `${existing}\n${uploadedUrls.join("\n")}` : uploadedUrls.join("\n");
      });
    }
    e.target.value = "";
  };

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setProductModalTab("basic");
    setNewProductName("");
    setNewProductCategory("heritage-wellness");
    setNewProductPrice(299);
    setNewProductOriginalPrice(349);
    setNewProductWeight("200g");
    setNewProductServings("Makes 20 Servings");
    setNewProductStock(150);
    setNewProductSubtitle("");
    setNewProductPitch("");
    setNewProductImageUrl("");
    setNewProductGalleryUrls("");
    setNewProductBadges("100% NATURAL, SPRAY-DRIED, ZERO CHEMICALS");
    setNewProductAccent("rose");
    setNewProductDescription("");
    setNewProductClaims("100% Pure & Natural, Zero Added Sugar, Fast Absorption");
    setNewProductIngredients("");
    setNewProductAllergen("Contains no common allergens. 100% vegetarian.");
    setNewProductStorage("Store in a cool dry place away from direct sunlight.");
    setNewProductNutritionServing("Per 100g");
    setNewProductNutritionNote("Approximate values based on 2000 kcal diet");
    setNewProductNutritionRows([
      ["Energy", "45 kcal", "19%"],
      ["Protein", "1.2g", "24%"],
      ["Carbohydrates", "9.4g", "22%"],
      ["Dietary Fiber", "1.8g", "28%"],
      ["Total Fat", "0.2g", "6%"],
    ]);
    setNewProductRitualLabel("Preparation Ritual");
    setNewProductStep1Title("Pour & Measure");
    setNewProductStep1Detail("Empty 1 sachet or 1 teaspoon into a glass or bowl.");
    setNewProductStep2Title("Blend Smoothly");
    setNewProductStep2Detail("Add 60–100ml chilled water or milk and stir for 5 seconds.");
    setNewProductStep3Title("Savor Natural Nutrition");
    setNewProductStep3Detail("Enjoy immediate digestive refreshment and natural energy.");
    setNewProductHeritageTitle("Indian Heritage Wisdom");
    setNewProductHeritageQuote("Inspired by time-tested Indian wellness traditions.");
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (prod: Product) => {
    setEditingProduct(prod);
    setProductModalTab("basic");
    setNewProductName(prod.name || "");
    setNewProductCategory(prod.category || "heritage-wellness");
    setNewProductPrice(prod.price || 0);
    setNewProductOriginalPrice(prod.originalPrice || 0);
    setNewProductWeight(prod.netWeight || "200g");
    setNewProductServings(prod.unitDisplay || "");
    setNewProductStock(prod.stock || 100);
    const initialSubtitle = prod.subtitle || prod.pitch || "";
    setNewProductSubtitle(initialSubtitle);
    setNewProductPitch(initialSubtitle);
    setNewProductImageUrl(prod.images?.[0]?.src || prod.storyImage || "");
    setNewProductGalleryUrls(
      prod.images && prod.images.length > 1
        ? prod.images.slice(1).map((i) => i.src).join("\n")
        : ""
    );
    setNewProductBadges(Array.isArray(prod.badges) ? prod.badges.join(", ") : "");
    setNewProductAccent(prod.accent || "rose");
    setNewProductDescription(
      Array.isArray(prod.description) ? prod.description.join("\n\n") : (prod.description || "")
    );
    setNewProductClaims(Array.isArray(prod.claims) ? prod.claims.join(", ") : "");
    setNewProductIngredients(prod.ingredients || "");
    setNewProductAllergen(prod.allergen || "");
    setNewProductStorage(prod.storage || "");
    setNewProductNutritionServing(prod.nutrition?.serving || "Per 100g");
    setNewProductNutritionNote(prod.nutrition?.note || "");

    const rows = prod.nutrition?.rows || [];
    setNewProductNutritionRows(
      rows.length > 0
        ? rows.map((r) => [r[0] || "", r[1] || "", r[2] || "—"])
        : [
            ["Energy", "45 kcal", "19%"],
            ["Protein", "1.2g", "24%"],
            ["Carbohydrates", "9.4g", "22%"],
            ["Dietary Fiber", "1.8g", "28%"],
            ["Total Fat", "0.2g", "6%"],
          ]
    );

    setNewProductRitualLabel(prod.ritualLabel || "Preparation Ritual");
    setNewProductStep1Title(prod.ritual?.[0]?.title || "Pour & Measure");
    setNewProductStep1Detail(prod.ritual?.[0]?.detail || "");
    setNewProductStep2Title(prod.ritual?.[1]?.title || "Blend Smoothly");
    setNewProductStep2Detail(prod.ritual?.[1]?.detail || "");
    setNewProductStep3Title(prod.ritual?.[2]?.title || "Savor Natural Nutrition");
    setNewProductStep3Detail(prod.ritual?.[2]?.detail || "");
    setNewProductHeritageTitle(prod.heritageTitle || "Indian Heritage Wisdom");
    setNewProductHeritageQuote(prod.heritageQuote || "");
    setIsAddModalOpen(true);
  };

  // Actions
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName.trim()) {
      alert("Please enter a product title.");
      return;
    }

    const slug = newProductName
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const categoryLabels: Record<string, string> = {
      ...categories.reduce((acc, c) => ({ ...acc, [c.slug]: c.name }), {}),
      "wholesome-millets": "Wholesome Laddoo Premix",
      "heritage-wellness": "Heritage Wellness",
      "pure-fruit-powders": "Pure Fruit Powders",
      "pure-nut-powders": "Pure Nut Powders",
      "herbal-haircare": "Herbal Haircare",
    };

    // Parse gallery URLs
    const galleryList = newProductGalleryUrls
      .split(/[\n,]+/)
      .map((u) => u.trim())
      .filter((u) => u.length > 0)
      .map((u) => ({ src: u, alt: newProductName }));

    const mainImg = newProductImageUrl.trim() || "/logo.png";
    // Ensure main image isn't duplicated inside galleryList
    const dedupedGallery = galleryList.filter((g) => g.src !== mainImg);
    const allImages = [{ src: mainImg, alt: newProductName }, ...dedupedGallery];

    // Parse Badges
    const badgesArray = newProductBadges
      .split(",")
      .map((b) => b.trim())
      .filter((b) => b.length > 0);

    // Parse Claims
    const claimsArray = newProductClaims
      .split(",")
      .map((c) => c.trim())
      .filter((c) => c.length > 0);

    // Parse Description paragraphs
    const descriptionParagraphs = newProductDescription
      .split("\n\n")
      .map((p) => p.trim())
      .filter((p) => p.length > 0);

    const cleanSubtitle = newProductSubtitle.trim() || newProductPitch.trim() || newProductServings;

    const newProd: Product = {
      id: `prod-${Date.now()}`,
      slug,
      name: newProductName.trim(),
      shortName: newProductName.trim(),
      subtitle: cleanSubtitle,
      pitch: cleanSubtitle || "100% Pure Natural Indian Formulation.",
      category: newProductCategory,
      categoryLabel: categoryLabels[newProductCategory] || "Heritage Wellness",
      price: Number(newProductPrice),
      priceDisplay: `₹${newProductPrice}`,
      unitDisplay: newProductServings,
      netWeight: newProductWeight,
      badges: badgesArray.length > 0 ? badgesArray : ["100% NATURAL"],
      description:
        descriptionParagraphs.length > 0
          ? descriptionParagraphs
          : [newProductDescription.trim() || "Handcrafted pure natural wellness formulation."],
      ingredients: newProductIngredients.trim() || "100% Pure Natural Ingredients",
      storage: newProductStorage.trim() || "Store in a cool dry place away from direct sunlight.",
      nutrition: {
        serving: newProductNutritionServing.trim() || "Per 100g",
        note: newProductNutritionNote.trim(),
        rows: newProductNutritionRows
          .filter((r) => r[0].trim() || r[1].trim())
          .map((r) => [r[0].trim(), r[1].trim(), r[2].trim() || "—"]),
      },
      claims: claimsArray.length > 0 ? claimsArray : ["100% Natural", "Zero Preservatives", "Pure Heritage"],
      ritual: [
        { title: newProductStep1Title, detail: newProductStep1Detail },
        { title: newProductStep2Title, detail: newProductStep2Detail },
        { title: newProductStep3Title, detail: newProductStep3Detail },
      ],
      ritualLabel: newProductRitualLabel || "Preparation & Usage Ritual",
      heritageTitle: newProductHeritageTitle || "Traditional Indian Wellness",
      heritageQuote: newProductHeritageQuote || "Inspired by time-tested Indian wellness recipes.",
      images: allImages,
      storyImage: mainImg,
      imagesCustomized: true,
      accent: newProductAccent,
      stock: Number(newProductStock) || 100,
      sku: `DUST-${slug.toUpperCase()}`,
      fssai: "FSSAI Lic. No. 11522036000722",
      featured: true,
      newArrival: true,
      bestSeller: false,
      ...(newProductOriginalPrice
        ? {
            originalPrice: Number(newProductOriginalPrice),
            originalPriceDisplay: `₹${newProductOriginalPrice}`,
          }
        : {}),
      ...(newProductAllergen.trim()
        ? { allergen: newProductAllergen.trim() }
        : {}),
    };

    if (editingProduct) {
      const remainingUrls = new Set(allImages.map((img) => img.src));
      const updatedProd: Product = {
        ...editingProduct,
        ...newProd,
        id: editingProduct.id,
        slug: editingProduct.slug,
        imagesCustomized: true,
        posterImage:
          editingProduct.posterImage && remainingUrls.has(editingProduct.posterImage)
            ? editingProduct.posterImage
            : undefined,
        infographicImage:
          editingProduct.infographicImage && remainingUrls.has(editingProduct.infographicImage)
            ? editingProduct.infographicImage
            : undefined,
      };
      const ok = await updateProduct(updatedProd);
      if (ok) {
        setIsAddModalOpen(false);
        setEditingProduct(null);
        alert(`✅ Product "${newProductName}" updated successfully!\n\nAll changes are now live across the storefront and database.`);
      } else {
        alert(`❌ Failed to update product in database. Please try again.`);
      }
      return;
    }

    await addProduct(newProd);
    setIsAddModalOpen(false);
    setNewProductName("");
    setNewProductImageUrl("");
    setNewProductDescription("");
    alert(`✅ Product "${newProductName}" created successfully!\n\nLive Details Page is now available at /product/${slug}`);
  };

  const handleDeleteProduct = async (product: Product) => {
    if (confirm(`Are you sure you want to delete "${product.name}"? This will permanently remove it from the store and database.`)) {
      await deleteProduct(product.id, product.slug, product.name);
    }
  };

  const handleUpdatePrice = async (id: string, newPrice: number) => {
    await updateProductPrice(id, newPrice);
  };

  const [isShippingVelocity, setIsShippingVelocity] = useState<string | null>(null);

  const handleShipWithVelocity = async (orderRef: string) => {
    setIsShippingVelocity(orderRef);
    markOrderAsRead(orderRef);
    try {
      const res = await fetch(`${API_BASE}/orders/${orderRef}/ship-velocity`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      if (data.success) {
        alert(
          `✅ Order ${orderRef} dispatched with Velocity!\nAWB: ${data.awb}\nCourier: ${data.courier || "Assigned"}`
        );
        fetchLiveDatabaseData();
      } else {
        alert(`❌ Velocity Shipping Error: ${data.message || "Failed to dispatch"}`);
      }
    } catch (err: any) {
      alert(`Network error dispatching order: ${err.message}`);
    } finally {
      setIsShippingVelocity(null);
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus, isRead: true } : o))
    );
    try {
      await fetch(`${API_BASE}/orders/${orderId}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
    } catch (err) {
      console.warn("Could not sync order status with backend DB:", err);
    }
  };

  const handleDeleteOrder = async (orderId: string) => {
    if (!window.confirm(`Are you sure you want to permanently delete order ${orderId}? This cannot be undone.`)) {
      return;
    }
    // Optimistic removal from UI
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
    try {
      const res = await fetch(`${API_BASE}/orders/${orderId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        alert("Failed to delete order: " + (data.error || "Unknown error"));
        fetchLiveDatabaseData();
      }
    } catch (err: any) {
      alert("Error deleting order: " + err.message);
      fetchLiveDatabaseData();
    }
  };

  // Dynamic metrics computed from live database orders
  const grossRevenue = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
  const totalOrdersCount = orders.length;
  const avgOrderValue = totalOrdersCount > 0 ? grossRevenue / totalOrdersCount : 0;

  // Compute Top Selling SKU dynamically from live order items
  const skuCounts: Record<string, number> = {};
  orders.forEach((o) => {
    if (o.items) {
      const parts = String(o.items).split(",");
      parts.forEach((p) => {
        const trimmed = p.trim();
        const match = trimmed.match(/^(\d+)x\s*(.*)$/);
        if (match && match[1] && match[2]) {
          const qty = parseInt(match[1], 10) || 1;
          const skuName = match[2].trim();
          skuCounts[skuName] = (skuCounts[skuName] || 0) + qty;
        } else if (trimmed) {
          skuCounts[trimmed] = (skuCounts[trimmed] || 0) + 1;
        }
      });
    }
  });

  let topSellingSku = "No orders yet";
  let topSellingSubtext = "Awaiting customer orders";
  const sortedSkus = Object.entries(skuCounts).sort((a, b) => b[1] - a[1]);
  const topSkuItem = sortedSkus[0];
  if (topSkuItem) {
    topSellingSku = topSkuItem[0];
    const totalUnits = Object.values(skuCounts).reduce((a, b) => a + b, 0);
    const pct = totalUnits > 0 ? Math.round((topSkuItem[1] / totalUnits) * 100) : 100;
    topSellingSubtext = `${topSkuItem[1]} unit${topSkuItem[1] === 1 ? "" : "s"} sold (${pct}% of volume)`;
  }

  return (
    <div className="pt-32 pb-24 px-4 sm:px-8 md:px-12 lg:px-16 w-full min-h-screen bg-[#F6F5F0] text-[#0E382E]">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Enterprise Admin Header */}
        <div className="bg-[#0E382E] text-white p-8 sm:p-10 rounded-3xl border border-[#74B487]/40 shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#E67E22] font-extrabold flex items-center gap-2">
              <Building2 className="w-4 h-4" /> CENTRAL ADMIN OPERATIONS SUITE
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              DUST Operations Management
            </h1>
            <p className="text-xs text-[#E8F1E9] mt-1 font-semibold">
              Parented by <strong>{companyInfo.name}</strong> • CIN: {companyInfo.cin}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <button
              onClick={fetchLiveDatabaseData}
              disabled={isLoadingLive}
              className="bg-[#1F684B] hover:bg-[#165039] text-white px-4 py-2.5 rounded-2xl text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors shadow-md disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#E67E22] ${isLoadingLive ? "animate-spin" : ""}`} />
              {isLoadingLive ? "Refreshing..." : "Refresh Live Data"}
            </button>
            <div className="bg-[#1F684B] px-4 py-2 rounded-2xl text-right text-xs">
              <span className="text-[#E67E22] font-bold block uppercase">Admin Authenticated</span>
              <span className="text-white font-extrabold">{adminUser?.name || "Master Admin"}</span>
            </div>
            <button
              onClick={() => {
                adminLogout();
                navigate("/admin-login");
              }}
              className="bg-[#E67E22] hover:bg-[#d67018] text-white px-4 py-2.5 rounded-2xl text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors shadow-md"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>

        {/* 10 Control Tabs Fulfilling All 16 Client Requirements */}
        <div className="flex flex-wrap gap-2.5 border-b border-[#74B487]/30 pb-4">
          <button
            onClick={() => setActiveTab("reports")}
            className={`px-5 py-2.5 rounded-full font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all ${activeTab === "reports"
              ? "bg-[#0E382E] text-white shadow-md"
              : "bg-white text-[#0E382E] hover:bg-[#E8F1E9]"
              }`}
          >
            <TrendingUp className="w-4 h-4 text-[#E67E22]" /> Sales Reports
          </button>

          <button
            onClick={() => setActiveTab("products")}
            className={`px-5 py-2.5 rounded-full font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all ${activeTab === "products"
              ? "bg-[#0E382E] text-white shadow-md"
              : "bg-white text-[#0E382E] hover:bg-[#E8F1E9]"
              }`}
          >
            <Package className="w-4 h-4 text-[#E67E22]" /> Products & Images
          </button>

          <button
            onClick={() => setActiveTab("categories")}
            className={`px-5 py-2.5 rounded-full font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all ${activeTab === "categories"
              ? "bg-[#0E382E] text-white shadow-md"
              : "bg-white text-[#0E382E] hover:bg-[#E8F1E9]"
              }`}
          >
            <Building2 className="w-4 h-4 text-[#E67E22]" /> Categories & Variants
          </button>

          <button
            onClick={() => setActiveTab("inventory")}
            className={`px-5 py-2.5 rounded-full font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all ${activeTab === "inventory"
              ? "bg-[#0E382E] text-white shadow-md"
              : "bg-white text-[#0E382E] hover:bg-[#E8F1E9]"
              }`}
          >
            <DollarSign className="w-4 h-4 text-[#E67E22]" /> Price & Stock Control
          </button>

          <button
            onClick={() => setActiveTab("orders")}
            className={`px-5 py-2.5 rounded-full font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all ${activeTab === "orders"
              ? "bg-[#0E382E] text-white shadow-md"
              : "bg-white text-[#0E382E] hover:bg-[#E8F1E9]"
              }`}
          >
            <ShoppingBag className="w-4 h-4 text-[#E67E22]" /> Order Fulfillment
            {unreadOrdersCount > 0 && (
              <span className="ml-1 px-2 py-0.5 text-[10px] font-black rounded-full bg-[#E67E22] text-white animate-pulse">
                {unreadOrdersCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("customers")}
            className={`px-5 py-2.5 rounded-full font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all ${activeTab === "customers"
              ? "bg-[#0E382E] text-white shadow-md"
              : "bg-white text-[#0E382E] hover:bg-[#E8F1E9]"
              }`}
          >
            <Users className="w-4 h-4 text-[#E67E22]" /> Customer Directory
          </button>

          <button
            onClick={() => setActiveTab("coupons")}
            className={`px-5 py-2.5 rounded-full font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all ${activeTab === "coupons"
              ? "bg-[#0E382E] text-white shadow-md"
              : "bg-white text-[#0E382E] hover:bg-[#E8F1E9]"
              }`}
          >
            <Ticket className="w-4 h-4 text-[#E67E22]" /> Coupons & Offers
            {unreadCouponsCount > 0 && (
              <span className="ml-1 px-2 py-0.5 text-[10px] font-black rounded-full bg-[#E67E22] text-white animate-pulse">
                {unreadCouponsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("banners")}
            className={`px-5 py-2.5 rounded-full font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all ${activeTab === "banners"
              ? "bg-[#0E382E] text-white shadow-md"
              : "bg-white text-[#0E382E] hover:bg-[#E8F1E9]"
              }`}
          >
            <ImageIcon className="w-4 h-4 text-[#E67E22]" /> Homepage Banners
          </button>

          <button
            onClick={() => setActiveTab("combos")}
            className={`px-5 py-2.5 rounded-full font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all ${activeTab === "combos"
              ? "bg-[#0E382E] text-white shadow-md"
              : "bg-white text-[#0E382E] hover:bg-[#E8F1E9]"
              }`}
          >
            <Package className="w-4 h-4 text-[#E67E22]" /> Combos & Offer Images
          </button>

          <button
            onClick={() => setActiveTab("upcoming-banners")}
            className={`px-5 py-2.5 rounded-full font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all ${activeTab === "upcoming-banners"
              ? "bg-[#0E382E] text-white shadow-md"
              : "bg-white text-[#0E382E] hover:bg-[#E8F1E9]"
              }`}
          >
            <Sparkles className="w-4 h-4 text-[#E67E22]" /> Upcoming Banners
            {unreadBannersCount > 0 && (
              <span className="ml-1 px-2 py-0.5 text-[10px] font-black rounded-full bg-[#E67E22] text-white animate-pulse">
                {unreadBannersCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("ugc-videos")}
            className={`px-5 py-2.5 rounded-full font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all ${activeTab === "ugc-videos"
              ? "bg-[#0E382E] text-white shadow-md"
              : "bg-white text-[#0E382E] hover:bg-[#E8F1E9]"
              }`}
          >
            <Video className="w-4 h-4 text-[#E67E22]" /> UGC Videos ({ugcVideos.length})
          </button>

          <button
            onClick={() => setActiveTab("reviews")}
            className={`px-5 py-2.5 rounded-full font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all ${activeTab === "reviews"
              ? "bg-[#0E382E] text-white shadow-md"
              : "bg-white text-[#0E382E] hover:bg-[#E8F1E9]"
              }`}
          >
            <MessageSquare className="w-4 h-4 text-[#E67E22]" /> Customer Reviews
            {unreadReviewsCount > 0 && (
              <span className="ml-1 px-2.5 py-0.5 text-[10px] font-black rounded-full bg-[#E67E22] text-white animate-pulse flex items-center gap-1 shadow-sm">
                <span>{unreadReviewsCount}</span>
                <span className="text-[9px]">NEW</span>
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("content")}
            className={`px-5 py-2.5 rounded-full font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all ${activeTab === "content"
              ? "bg-[#0E382E] text-white shadow-md"
              : "bg-white text-[#0E382E] hover:bg-[#E8F1E9]"
              }`}
          >
            <BookOpen className="w-4 h-4 text-[#E67E22]" /> Reviews, Blogs & Recipes
          </button>

          <button
            onClick={() => setActiveTab("leads")}
            className={`px-5 py-2.5 rounded-full font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all ${activeTab === "leads"
              ? "bg-[#0E382E] text-white shadow-md"
              : "bg-white text-[#0E382E] hover:bg-[#E8F1E9]"
              }`}
          >
            <MessageSquare className="w-4 h-4 text-[#E67E22]" /> Inquiries & B2B Leads
            {unreadLeadsCount > 0 && (
              <span className="ml-1 px-2 py-0.5 text-[10px] font-black rounded-full bg-[#E67E22] text-white animate-pulse">
                {unreadLeadsCount}
              </span>
            )}
          </button>
        </div>

        {/* Tab 1: Sales Reports & Analytics (#16) */}
        {activeTab === "reports" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-[#74B487]/40 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-stone-400">
                  <span className="text-xs uppercase font-extrabold tracking-wider">Gross Revenue</span>
                  <DollarSign className="w-5 h-5 text-[#E67E22]" />
                </div>
                <div className="text-3xl font-extrabold text-[#0E382E]">
                  ₹{grossRevenue.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <p className={`text-[11px] font-bold ${totalOrdersCount > 0 ? "text-[#25D366]" : "text-stone-400"}`}>
                  {totalOrdersCount > 0 ? "↑ Live synced from orders" : "Real-time from live checkout"}
                </p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-[#74B487]/40 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-stone-400">
                  <span className="text-xs uppercase font-extrabold tracking-wider">Total Orders</span>
                  <ShoppingBag className="w-5 h-5 text-[#E67E22]" />
                </div>
                <div className="text-3xl font-extrabold text-[#0E382E]">
                  {totalOrdersCount} {totalOrdersCount === 1 ? "Order" : "Orders"}
                </div>
                <p className="text-[11px] text-[#74B487] font-bold">
                  {totalOrdersCount > 0 ? "Pan-India Dispatched / Active" : "No orders placed yet"}
                </p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-[#74B487]/40 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-stone-400">
                  <span className="text-xs uppercase font-extrabold tracking-wider">Avg Order Value</span>
                  <TrendingUp className="w-5 h-5 text-[#E67E22]" />
                </div>
                <div className="text-3xl font-extrabold text-[#0E382E]">
                  ₹{avgOrderValue.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <p className="text-[11px] text-[#74B487] font-bold">
                  {totalOrdersCount > 0 ? `Based on ${totalOrdersCount} live order${totalOrdersCount === 1 ? "" : "s"}` : "Calculated per placed order"}
                </p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-[#74B487]/40 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-stone-400">
                  <span className="text-xs uppercase font-extrabold tracking-wider">Top Selling SKU</span>
                  <Package className="w-5 h-5 text-[#E67E22]" />
                </div>
                <div className="text-xl font-extrabold text-[#0E382E] truncate">
                  {topSellingSku}
                </div>
                <p className="text-[11px] text-[#E67E22] font-bold">
                  {topSellingSubtext}
                </p>
              </div>
            </div>

            {totalOrdersCount === 0 && (
              <div className="bg-white p-8 rounded-3xl border border-[#74B487]/30 text-center space-y-3">
                <div className="w-12 h-12 bg-[#E8F1E9] text-[#0E382E] rounded-2xl mx-auto flex items-center justify-center font-bold text-xl">
                  🛒
                </div>
                <h4 className="text-base font-extrabold text-[#0E382E]">Awaiting Your First Order</h4>
                <p className="text-xs text-[#1F684B] max-w-md mx-auto">
                  All dummy revenue and fake order metrics have been removed. As soon as a customer places an order on your store, real-time revenue, order totals, and top-selling SKUs will automatically update here from your live MySQL database.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Products & Image Management (#1, #11) */}
        {activeTab === "products" && (
          <div className="bg-white p-8 rounded-3xl border border-[#74B487]/40 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="text-xl font-extrabold text-[#0E382E]">Product Catalog & Images</h3>
                <p className="text-xs text-[#1F684B]">Create new products, edit pricing, and update image URLs.</p>
              </div>

              <button
                onClick={handleOpenAddModal}
                className="btn-dust-orange px-5 py-2.5 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl inline-flex items-center gap-2 shadow-md"
              >
                <Plus className="w-4 h-4" /> Add New Product SKU
              </button>
            </div>

            <div className="border border-[#74B487]/30 rounded-2xl overflow-x-auto text-xs">
              <table className="w-full text-left">
                <thead className="bg-[#E8F1E9] text-[#0E382E] font-extrabold">
                  <tr>
                    <th className="p-4">Image & SKU Name</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Weight / Servings</th>
                    <th className="p-4">Stock Qty</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#74B487]/20 text-[#1F684B]">
                  {productsList.map((product) => (
                    <tr key={product.id} className="hover:bg-[#F6F5F0]">
                      <td className="p-4 font-bold text-[#0E382E] flex items-center gap-3">
                        <img
                          src={product.images[0]?.src || ""}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded-lg border border-[#74B487]/40"
                        />
                        <div>
                          <p className="font-extrabold text-[#0E382E]">{product.name}</p>
                          <span className="text-[10px] text-[#74B487] font-mono">{product.id}</span>
                        </div>
                      </td>
                      <td className="p-4 uppercase font-bold text-[10px] text-[#0E382E]">
                        {product.categoryLabel}
                      </td>
                      <td className="p-4 font-extrabold text-[#0E382E]">
                        ₹{product.price}{" "}
                        <span className="line-through text-stone-400 text-[10px]">₹{product.originalPrice}</span>
                      </td>
                      <td className="p-4 font-medium">
                        {product.netWeight} ({product.unitDisplay})
                      </td>
                      <td className="p-4 font-extrabold text-[#0E382E]">{product.stock} units</td>
                      <td className="p-4 text-right space-x-2 whitespace-nowrap">
                        <Link
                          to={`/product/${product.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1.5 bg-[#E8F1E9] text-[#0E382E] border border-[#74B487]/50 rounded-lg text-[10px] font-bold hover:bg-[#74B487]/30 inline-flex items-center gap-1 transition-colors"
                        >
                          View Live <ArrowUpRight className="w-3 h-3 text-[#E67E22]" />
                        </Link>

                        <button
                          onClick={() => handleOpenEditModal(product)}
                          className="px-3 py-1.5 bg-[#0E382E] text-white rounded-lg text-[10px] font-bold hover:bg-[#E67E22] inline-flex items-center gap-1 transition-colors"
                        >
                          <Edit3 className="w-3 h-3" /> Edit Product
                        </button>

                        <button
                          onClick={() => handleDeleteProduct(product)}
                          className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-[10px] font-bold hover:bg-red-700"
                        >
                          Delete SKU
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Categories & Variants (#2, #3) */}
        {activeTab === "categories" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#74B487]/40 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0E382E]">
                  Product Categories & Package Variants
                </h3>
                <p className="text-xs text-[#1F684B]">
                  Organize product classifications, storefront filters, and package variant sizes across your catalog.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    fetchCategories(true);
                    fetchVariants();
                  }}
                  disabled={isCategoriesLoading}
                  className="px-3 py-2 bg-[#F6F5F0] hover:bg-[#74B487]/20 border border-[#74B487]/40 text-[#0E382E] text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors"
                  title="Reload from Database"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isCategoriesLoading ? "animate-spin" : ""}`} />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={openNewCategoryModal}
                  className="px-4 py-2 bg-[#0E382E] hover:bg-[#E67E22] text-white text-xs font-extrabold rounded-xl flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  + Add Category
                </button>
                <button
                  type="button"
                  onClick={openNewVariantModal}
                  className="px-4 py-2 bg-[#E67E22] hover:bg-[#D35400] text-white text-xs font-extrabold rounded-xl flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  + Add Variant
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Active Categories Column */}
              <div className="border border-[#74B487]/30 p-5 sm:p-6 rounded-2xl bg-[#F6F5F0] space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#0E382E]" />
                    <h4 className="font-extrabold text-[#0E382E] text-sm">
                      Active Categories ({categories.length})
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={openNewCategoryModal}
                    className="text-[11px] font-bold text-[#E67E22] hover:underline flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" /> Add New
                  </button>
                </div>

                {categories.length === 0 ? (
                  <div className="p-8 text-center text-xs text-stone-500 bg-white rounded-xl border border-dashed border-[#74B487]/40">
                    No categories configured yet. Click "+ Add Category" above.
                  </div>
                ) : (
                  <ul className="space-y-2.5 text-xs">
                    {categories.map((cat) => (
                      <li
                        key={cat.id}
                        className="bg-white p-3.5 rounded-xl border border-[#74B487]/30 hover:border-[#74B487] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs transition-all"
                      >
                        <div className="space-y-1 min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="font-extrabold text-[#0E382E] text-sm leading-tight">
                              {cat.name}
                            </p>
                            {cat.isActive === false ? (
                              <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-stone-200 text-stone-600">
                                Hidden
                              </span>
                            ) : (
                              <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#E8F1E9] text-[#1F684B]">
                                Active
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 flex-wrap text-[11px] text-[#74B487]">
                            <span className="font-mono bg-stone-100 px-1.5 py-0.5 rounded border border-stone-200 text-[#0E382E] text-[10px]">
                              slug: {cat.slug}
                            </span>
                            {(cat.desc || cat.description) && (
                              <span className="text-stone-500 text-[11px] truncate max-w-xs">
                                {cat.desc || cat.description}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                          <span className="bg-[#0E382E] text-[#E67E22] font-extrabold px-2.5 py-1 rounded-full text-[10px]">
                            {cat.count ?? 0} SKUs
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              openEditCategoryModal(cat);
                            }}
                            className="px-2.5 py-1.5 rounded-lg text-stone-700 hover:text-[#0E382E] hover:bg-[#E8F1E9] border border-stone-200 hover:border-[#74B487] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                            title="Edit Category"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-[#E67E22]" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleDeleteCategory(cat);
                            }}
                            className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                            title="Delete Category"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Standard Package Variants Column */}
              <div className="border border-[#74B487]/30 p-5 sm:p-6 rounded-2xl bg-[#F6F5F0] space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-[#0E382E]" />
                    <h4 className="font-extrabold text-[#0E382E] text-sm">
                      Standard Package Variants ({variants.length})
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={openNewVariantModal}
                    className="text-[11px] font-bold text-[#E67E22] hover:underline flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" /> Add New
                  </button>
                </div>

                {variants.length === 0 ? (
                  <div className="p-8 text-center text-xs text-stone-500 bg-white rounded-xl border border-dashed border-[#74B487]/40">
                    No variants configured yet. Click "+ Add Variant" above.
                  </div>
                ) : (
                  <ul className="space-y-2.5 text-xs">
                    {variants.map((v) => (
                      <li
                        key={v.id}
                        className="bg-white p-3.5 rounded-xl border border-[#74B487]/30 hover:border-[#74B487] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs transition-all"
                      >
                        <div className="space-y-0.5 min-w-0 flex-1">
                          <p className="font-extrabold text-[#0E382E] text-sm leading-tight">
                            {v.name}
                          </p>
                          {v.subtitle && (
                            <span className="text-[11px] text-[#1F684B] block">
                              {v.subtitle}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2.5 self-end sm:self-center shrink-0">
                          {v.price !== null && v.price !== undefined && (
                            <span className="text-xs font-extrabold text-[#0E382E] bg-[#E8F1E9] px-2.5 py-1 rounded-full">
                              ₹{v.price}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              openEditVariantModal(v);
                            }}
                            className="px-2.5 py-1.5 rounded-lg text-stone-700 hover:text-[#0E382E] hover:bg-[#E8F1E9] border border-stone-200 hover:border-[#74B487] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                            title="Edit Variant"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-[#E67E22]" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleDeleteVariant(v);
                            }}
                            className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                            title="Delete Variant"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Price & Stock Control (#4, #5) */}
        {activeTab === "inventory" && (
          <div className="bg-white p-8 rounded-3xl border border-[#74B487]/40 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-xl font-extrabold text-[#0E382E]">Price & Inventory Control</h3>
                <p className="text-xs text-[#1F684B]">
                  Directly adjust stock counts and reflect real-time availability on the website instantly.
                </p>
              </div>
              <button
                onClick={() => fetchStoreProducts()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#74B487]/40 text-xs font-bold text-[#0E382E] hover:bg-[#E8F1E9] transition-colors self-start sm:self-auto cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Refresh Inventory
              </button>
            </div>

            <div className="border border-[#74B487]/30 rounded-2xl overflow-x-auto text-xs">
              <table className="w-full text-left">
                <thead className="bg-[#E8F1E9] text-[#0E382E] font-extrabold">
                  <tr>
                    <th className="p-4">SKU Product</th>
                    <th className="p-4">Current Price</th>
                    <th className="p-4">Stock Quantity</th>
                    <th className="p-4">Inventory Status</th>
                    <th className="p-4 text-right">Stock Controls & Quick Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#74B487]/20 text-[#1F684B]">
                  {productsList.map((prod) => {
                    const currentInput: number =
                      typeof stockInputs[prod.id] === "number"
                        ? (stockInputs[prod.id] as number)
                        : Number(prod.stock ?? 100);
                    const isSaving = savingStockId === prod.id;
                    const isSaved = savedStockId === prod.id;
                    const isOutOfStock = (prod.stock ?? 0) <= 0;
                    const isLowStock = (prod.stock ?? 0) > 0 && (prod.stock ?? 0) <= 15;

                    return (
                      <tr
                        key={prod.id}
                        className="hover:bg-[#F6F5F0]/60 transition-colors"
                      >
                        <td className="p-4 font-extrabold text-[#0E382E]">
                          <p className="text-sm font-black">{prod.name}</p>
                          <span className="text-[10px] font-bold text-stone-500 uppercase">
                            {prod.categoryLabel || prod.category} • {prod.sku || `SKU-${prod.slug}`}
                          </span>
                        </td>
                        <td className="p-4 font-bold text-[#0E382E]">
                          <span className="text-sm font-extrabold">
                            ₹{prod.price}
                          </span>
                          {prod.originalPrice && (
                            <span className="text-[11px] text-stone-400 line-through ml-1.5 font-medium">
                              ₹{prod.originalPrice}
                            </span>
                          )}
                        </td>
                        <td className="p-4 font-bold text-[#0E382E]">
                          <div className="flex items-center gap-2">
                            <input
                              type="number"
                              min="0"
                              value={currentInput}
                              onChange={(e) => {
                                const val = Math.max(
                                  0,
                                  parseInt(e.target.value) || 0
                                );
                                setStockInputs((prev) => ({
                                  ...prev,
                                  [prod.id]: val,
                                }));
                              }}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                  handleStockUpdate(prod.id, currentInput);
                                }
                              }}
                              className="w-20 px-3 py-1.5 bg-[#F6F5F0] border border-[#74B487]/50 rounded-xl text-center font-black text-sm text-[#0E382E] outline-none focus:border-[#E67E22] focus:ring-1 focus:ring-[#E67E22]"
                            />
                            <span className="text-[11px] font-bold text-stone-500">
                              units
                            </span>
                          </div>
                        </td>
                        <td className="p-4">
                          {isOutOfStock ? (
                            <span className="bg-red-100 text-red-700 border border-red-200 px-3 py-1 rounded-full text-[10px] font-black uppercase inline-flex items-center gap-1.5 shadow-xs">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />{" "}
                              Out of Stock
                            </span>
                          ) : isLowStock ? (
                            <span className="bg-[#E67E22]/15 text-[#E67E22] border border-[#E67E22]/30 px-3 py-1 rounded-full text-[10px] font-black uppercase inline-flex items-center gap-1.5 shadow-xs">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]" />{" "}
                              Low Stock ({prod.stock})
                            </span>
                          ) : (
                            <span className="bg-[#25D366]/20 text-[#0E382E] border border-[#25D366]/30 px-3 py-1 rounded-full text-[10px] font-black uppercase inline-flex items-center gap-1.5 shadow-xs">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />{" "}
                              In Stock ({prod.stock})
                            </span>
                          )}
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2 flex-wrap">
                            <button
                              onClick={() =>
                                handleStockUpdate(prod.id, currentInput)
                              }
                              disabled={isSaving}
                              className={`px-3 py-1.5 rounded-xl text-[11px] font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5 transition-all shadow-xs cursor-pointer ${
                                isSaved
                                  ? "bg-[#25D366] text-white"
                                  : "bg-[#0E382E] text-white hover:bg-[#1F684B]"
                              }`}
                            >
                              {isSaving ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : isSaved ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5" /> Saved
                                </>
                              ) : (
                                <>
                                  <Save className="w-3.5 h-3.5" /> Update
                                </>
                              )}
                            </button>

                            <button
                              onClick={() => {
                                setStockInputs((prev) => ({
                                  ...prev,
                                  [prod.id]: 0,
                                }));
                                handleStockUpdate(prod.id, 0);
                              }}
                              className="px-2.5 py-1.5 bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 rounded-xl text-[10px] font-extrabold uppercase transition-colors cursor-pointer"
                              title="Set Stock to 0 (Mark Out of Stock)"
                            >
                              Set 0 (Out)
                            </button>

                            <button
                              onClick={() => {
                                const nextVal = (prod.stock || 0) + 25;
                                setStockInputs((prev) => ({
                                  ...prev,
                                  [prod.id]: nextVal,
                                }));
                                handleStockUpdate(prod.id, nextVal);
                              }}
                              className="px-2.5 py-1.5 bg-[#E8F1E9] text-[#0E382E] hover:bg-[#74B487]/30 border border-[#74B487]/40 rounded-xl text-[10px] font-extrabold transition-colors cursor-pointer"
                            >
                              +25
                            </button>

                            <button
                              onClick={() => {
                                const nextVal = (prod.stock || 0) + 50;
                                setStockInputs((prev) => ({
                                  ...prev,
                                  [prod.id]: nextVal,
                                }));
                                handleStockUpdate(prod.id, nextVal);
                              }}
                              className="px-2.5 py-1.5 bg-[#E8F1E9] text-[#0E382E] hover:bg-[#74B487]/30 border border-[#74B487]/40 rounded-xl text-[10px] font-extrabold transition-colors cursor-pointer"
                            >
                              +50
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 5: Order Fulfillment Hub (#6) */}
        {activeTab === "orders" && (
          <div className="bg-white p-4 sm:p-6 rounded-3xl border border-[#74B487]/40 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-extrabold text-[#0E382E]">Order Fulfillment Hub</h3>
                  {unreadOrdersCount > 0 && (
                    <span className="px-2.5 py-0.5 text-[11px] font-black rounded-full bg-[#E67E22] text-white animate-pulse">
                      {unreadOrdersCount} NEW
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#1F684B]">Track order delivery stages, print tax invoices, and mark new orders as read.</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {unreadOrdersCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllOrdersAsRead}
                    className="px-4 py-2 bg-[#E67E22]/10 hover:bg-[#E67E22]/20 text-[#E67E22] text-xs font-bold rounded-xl border border-[#E67E22]/30 transition-all inline-flex items-center gap-1.5 cursor-pointer"
                    title="Mark all new orders as seen and clear notification badge"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#E67E22]" />
                    <span>Mark All Read ({unreadOrdersCount})</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={fetchOrdersOnly}
                  className="px-3.5 py-2 border border-[#74B487]/40 text-[#0E382E] hover:bg-[#E8F1E9] text-xs font-bold rounded-xl transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Refresh Orders
                </button>
              </div>
            </div>

            <div className="border border-[#74B487]/30 rounded-2xl overflow-x-auto text-xs">
              <table className="w-full text-left">
                <thead className="bg-[#E8F1E9] text-[#0E382E] font-extrabold">
                  <tr>
                    <th className="p-3">Order Ref</th>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Total</th>
                    <th className="p-3">Payment</th>
                    <th className="p-3">Order Stage</th>
                    <th className="p-3">Tracking AWB</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#74B487]/20 text-[#1F684B]">
                  {orders.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-stone-500 font-medium italic">
                        No orders in the database yet. When customers complete checkout, their orders will appear here automatically.
                      </td>
                    </tr>
                  ) : (
                    orders.map((order) => (
                      <tr
                        key={order.id}
                        className={!order.isRead ? "bg-[#FFF8EB]/80 transition-colors" : "transition-colors"}
                      >
                        <td className="p-3 font-mono font-bold text-[#0E382E] whitespace-nowrap">
                          <div className="flex items-center gap-1.5">
                            <span>{order.id}</span>
                            {!order.isRead && (
                              <span className="px-1.5 py-0.5 text-[9px] font-black uppercase rounded bg-[#E67E22] text-white">
                                NEW
                              </span>
                            )}
                          </div>
                          <span className="block text-[10px] text-stone-500 font-sans font-normal">{order.date}</span>
                        </td>
                        <td className="p-3 max-w-[220px]">
                          <p className="font-extrabold text-[#0E382E]">{order.customer}</p>
                          <p className="text-[11px] text-[#1F684B] font-mono">{order.phone}</p>
                          <p className="text-[10px] text-[#74B487] break-all">{order.email}</p>
                          {order.items && (
                            <p className="text-[10px] text-[#E67E22] font-semibold mt-1">🛒 {order.items}</p>
                          )}
                        </td>
                        <td className="p-3 font-extrabold text-[#0E382E] whitespace-nowrap">₹{order.total}</td>
                        <td className="p-3 font-bold text-[#25D366]">{order.payment}</td>
                        <td className="p-3">
                          <span className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider ${
                            order.status === "Delivered"
                              ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                              : order.status === "Shipped" || order.status === "Handed to Courier" || order.status === "Out for Delivery"
                              ? "bg-purple-100 text-purple-800 border border-purple-300"
                              : order.status === "Processing" || order.status === "Packed"
                              ? "bg-blue-100 text-blue-800 border border-blue-300"
                              : order.status === "Cancelled"
                              ? "bg-rose-100 text-rose-800 border border-rose-300"
                              : "bg-amber-100 text-amber-800 border border-amber-300"
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="p-3">
                          {order.awb && order.awb !== "Pending Dispatch" ? (
                            <div className="space-y-1">
                              <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#0E382E]">
                                <Truck className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
                                <span>{order.awb}</span>
                              </div>
                              {order.courier && (
                                <span className="block text-[10px] text-[#1F684B] font-bold">
                                  {order.courier}
                                </span>
                              )}
                              {order.labelUrl && (
                                <a
                                  href={order.labelUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-700 hover:bg-emerald-800 text-white text-[10px] font-black tracking-wider transition-colors shadow-2xs"
                                  title="Download / Print Courier Label"
                                >
                                  🖨️ Label
                                </a>
                              )}
                            </div>
                          ) : (
                            <div className="space-y-1">
                              <span className="text-[10px] text-stone-400 font-mono italic block">
                                Not Dispatched
                              </span>
                              <button
                                type="button"
                                disabled={isShippingVelocity === order.id}
                                onClick={() => handleShipWithVelocity(order.id)}
                                className="px-2 py-1 bg-[#E67E22] hover:bg-[#d67018] text-white rounded text-[10px] font-extrabold inline-flex items-center gap-1 transition-all shadow-2xs cursor-pointer disabled:opacity-50 whitespace-nowrap"
                              >
                                <Truck className="w-3 h-3" />
                                {isShippingVelocity === order.id ? "Shipping..." : "Ship via Velocity"}
                              </button>
                              {order.velocityStatus && order.velocityStatus.startsWith("Failed") && (
                                <span
                                  className="block text-[9px] text-rose-600 font-medium truncate max-w-[130px]"
                                  title={order.velocityStatus}
                                >
                                  {order.velocityStatus}
                                </span>
                              )}
                            </div>
                          )}
                        </td>
                        <td className="p-3 text-right">
                          <div className="flex flex-wrap items-center justify-end gap-1.5">
                            <select
                              value={order.status}
                              onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                              className="bg-[#F6F5F0] border border-[#74B487]/40 rounded-lg p-1.5 text-[11px] font-extrabold text-[#0E382E] shadow-2xs"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Processing">Processing</option>
                              <option value="Shipped">Shipped</option>
                              <option value="Delivered">Delivered</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>

                            {!order.isRead && (
                              <button
                                type="button"
                                onClick={() => markOrderAsRead(order.id)}
                                title="Mark Order as Read"
                                className="px-2 py-1.5 bg-[#E67E22] hover:bg-[#d67018] text-white rounded-lg text-[10px] font-bold inline-flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer"
                              >
                                <CheckCircle2 className="w-3 h-3" />
                                Mark Read
                              </button>
                            )}

                            <Link
                              to={`/order-confirmation?id=${order.id}`}
                              onClick={() => {
                                if (!order.isRead) markOrderAsRead(order.id);
                              }}
                              className="px-2.5 py-1.5 bg-[#0E382E] text-white rounded-lg text-[10px] font-bold hover:bg-[#E67E22] transition-colors whitespace-nowrap"
                            >
                              Invoice
                            </Link>

                            <button
                              onClick={() => handleDeleteOrder(order.id)}
                              title="Delete Order"
                              className="px-2 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[10px] font-bold inline-flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 6: Customer Directory (#7) */}
        {activeTab === "customers" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#74B487]/40 shadow-sm space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-extrabold text-[#0E382E]">Registered Customer Directory</h3>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#E8F1E9] text-[#0E382E] border border-[#74B487]/30">
                    {customers.length} Customers
                  </span>
                </div>
                <p className="text-xs text-[#1F684B] mt-1">
                  Search customer profiles, track lifetime spending, and export records for WhatsApp/Email marketing.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Search Input */}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    placeholder="Search name, email, phone..."
                    value={customerSearchQuery}
                    onChange={(e) => setCustomerSearchQuery(e.target.value)}
                    className="bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl pl-8 pr-8 py-2 text-xs text-[#0E382E] font-medium focus:outline-none focus:border-[#0E382E] w-56 sm:w-64"
                  />
                  {customerSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setCustomerSearchQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>

                {/* Export Button */}
                <button
                  type="button"
                  onClick={exportCustomersToCSV}
                  disabled={customers.length === 0}
                  className="px-4 py-2 bg-[#0E382E] hover:bg-[#E67E22] text-white text-xs font-extrabold rounded-xl flex items-center gap-2 shadow-sm transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  title="Export all customers to Excel / CSV spreadsheet"
                >
                  <FileSpreadsheet className="w-4 h-4 text-[#E67E22]" />
                  <span>Export to Excel / CSV</span>
                  <Download className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="border border-[#74B487]/30 rounded-2xl overflow-x-auto text-xs">
              <table className="w-full text-left">
                <thead className="bg-[#E8F1E9] text-[#0E382E] font-extrabold">
                  <tr>
                    <th className="p-4">Customer Name</th>
                    <th className="p-4">Email Address</th>
                    <th className="p-4">Mobile Number</th>
                    <th className="p-4">Orders Placed</th>
                    <th className="p-4">Total Spent</th>
                    <th className="p-4">Registered Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#74B487]/20 text-[#1F684B]">
                  {filteredCustomers.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-stone-500 font-medium italic">
                        {customerSearchQuery
                          ? `No customers matching "${customerSearchQuery}".`
                          : "No registered customers found in the database. When new users register, they will appear here automatically."}
                      </td>
                    </tr>
                  ) : (
                    filteredCustomers.map((cust) => (
                      <tr key={cust.id} className="hover:bg-[#F6F5F0]/60 transition-colors">
                        <td className="p-4 font-extrabold text-[#0E382E]">{cust.name}</td>
                        <td className="p-4">{cust.email}</td>
                        <td className="p-4 font-mono">{cust.phone}</td>
                        <td className="p-4 font-bold text-[#0E382E]">{cust.orders} Orders</td>
                        <td className="p-4 font-extrabold text-[#0E382E]">{cust.totalSpent}</td>
                        <td className="p-4 font-medium text-stone-500">{cust.date}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 7: Coupons & Offers (#8, #9) */}
        {activeTab === "coupons" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#74B487]/40 shadow-sm space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-extrabold text-[#0E382E]">Coupons & Promotional Offers</h3>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#E8F1E9] text-[#0E382E] border border-[#74B487]/30">
                    {coupons.length} Total • {coupons.filter(c => c.isActive).length} Active
                  </span>
                </div>
                <p className="text-xs text-[#1F684B] mt-1">
                  Create discount codes, configure % or flat ₹ discounts, set minimum orders, and control live visibility.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {unreadCouponsCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllCouponsAsRead}
                    className="px-3.5 py-2.5 bg-[#E67E22]/10 hover:bg-[#E67E22]/20 text-[#E67E22] text-xs font-bold rounded-xl border border-[#E67E22]/30 transition-all inline-flex items-center gap-1.5"
                    title="Mark all coupons as seen and clear notification badge"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#E67E22]" />
                    <span>Mark All Read ({unreadCouponsCount})</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => fetchCoupons(true)}
                  className="px-3.5 py-2.5 border border-[#74B487]/40 text-[#0E382E] hover:bg-[#E8F1E9] text-xs font-bold rounded-xl transition-colors inline-flex items-center gap-1.5"
                  title="Reload coupons from database"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isCouponsLoading ? "animate-spin" : ""}`} />
                  Refresh
                </button>

                <button
                  type="button"
                  onClick={openNewCouponModal}
                  className="btn-dust-orange px-5 py-2.5 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl inline-flex items-center gap-2 shadow-sm"
                >
                  <Plus className="w-4 h-4" /> Create Coupon Code
                </button>
              </div>
            </div>

            {/* Explanatory Banner: Where will it be visible? */}
            <div className="p-4 rounded-2xl bg-[#E8F1E9]/60 border border-[#74B487]/40 text-xs text-[#0E382E] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <Ticket className="w-5 h-5 text-[#E67E22] shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold text-[#0E382E]">
                    Where are these coupons visible on the store?
                  </p>
                  <p className="text-stone-600 mt-0.5">
                    All <strong className="text-[#0E382E]">Active</strong> coupons appear directly on the <strong>Checkout Page</strong> in an &ldquo;Available Offers&rdquo; drawer where customers can tap <span className="text-[#E67E22] font-bold">[Apply]</span> with one click. They also validate automatically when typed into the promo input at checkout.
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-[11px] font-bold px-3 py-1 bg-white rounded-lg border border-[#74B487]/30 text-[#0E382E]">
                ✓ Live Sync Enabled
              </span>
            </div>

            {/* Coupons Table */}
            <div className="border border-[#74B487]/30 rounded-2xl overflow-x-auto text-xs">
              <table className="w-full text-left">
                <thead className="bg-[#E8F1E9] text-[#0E382E] font-extrabold">
                  <tr>
                    <th className="p-4">Coupon Code</th>
                    <th className="p-4">Discount Value</th>
                    <th className="p-4">Min Order</th>
                    <th className="p-4">Max Discount</th>
                    <th className="p-4">Expiry Date</th>
                    <th className="p-4">Offer Description</th>
                    <th className="p-4 text-center">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#74B487]/20 text-[#1F684B]">
                  {coupons.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="p-8 text-center text-stone-500">
                        No coupon codes created yet. Click <strong>Create Coupon Code</strong> above to launch your first promotional offer!
                      </td>
                    </tr>
                  ) : (
                    coupons.map((cpn) => {
                      const isExpired = cpn.expiryDate ? new Date(cpn.expiryDate).getTime() < Date.now() : false;
                      const formattedExpiry = cpn.expiryDate
                        ? new Date(cpn.expiryDate).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })
                        : "No Expiry";

                      const isUnreadCoupon = !seenCouponIds.includes(String(cpn.id));

                      return (
                        <tr key={cpn.id} className={`hover:bg-[#F6F5F0]/60 transition-colors ${isUnreadCoupon ? "bg-[#E67E22]/[0.03]" : ""}`}>
                          {/* Code */}
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-stone-100 border border-stone-200 font-mono font-black text-sm text-[#0E382E]">
                                <Ticket className="w-3.5 h-3.5 text-[#E67E22]" />
                                {cpn.code}
                              </div>
                              {isUnreadCoupon && (
                                <span className="px-2 py-0.5 text-[9px] font-black uppercase bg-[#E67E22] text-white rounded-full">
                                  NEW
                                </span>
                              )}
                            </div>
                          </td>

                          {/* Discount Value */}
                          <td className="p-4 font-bold text-[#E67E22]">
                            <span className="text-sm font-black">
                              {cpn.discountType === "percentage"
                                ? `${cpn.discountValue}% OFF`
                                : `₹${cpn.discountValue} FLAT OFF`}
                            </span>
                          </td>

                          {/* Min Order */}
                          <td className="p-4 font-medium text-[#0E382E]">
                            {cpn.minOrderAmount && cpn.minOrderAmount > 0
                              ? `₹${cpn.minOrderAmount}`
                              : "No Minimum"}
                          </td>

                          {/* Max Discount */}
                          <td className="p-4 font-medium text-stone-500">
                            {cpn.maxDiscount && cpn.maxDiscount > 0
                              ? `Up to ₹${cpn.maxDiscount}`
                              : "—"}
                          </td>

                          {/* Expiry Date */}
                          <td className="p-4">
                            <span className={isExpired ? "text-red-500 font-bold" : "text-[#0E382E]"}>
                              {formattedExpiry}
                            </span>
                            {isExpired && (
                              <span className="block text-[10px] text-red-500 font-bold">Expired</span>
                            )}
                          </td>

                          {/* Description */}
                          <td className="p-4 max-w-xs text-stone-600 font-medium truncate" title={cpn.description}>
                            {cpn.description || "—"}
                          </td>

                          {/* Status Toggle */}
                          <td className="p-4 text-center">
                            <button
                              type="button"
                              onClick={() => toggleCouponActive(cpn.id)}
                              className={`px-3 py-1 rounded-full text-[11px] font-extrabold uppercase transition-all cursor-pointer ${
                                cpn.isActive
                                  ? "bg-[#25D366]/20 text-[#0E382E] hover:bg-[#25D366]/30 border border-[#25D366]/40"
                                  : "bg-stone-200 text-stone-500 hover:bg-stone-300 border border-stone-300"
                              }`}
                              title="Click to toggle Active / Inactive"
                            >
                              {cpn.isActive ? "● Active" : "○ Inactive"}
                            </button>
                          </td>

                          {/* Actions */}
                          <td className="p-4 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              {isUnreadCoupon && (
                                <button
                                  type="button"
                                  onClick={() => markCouponAsRead(cpn.id)}
                                  className="px-2 py-1 rounded-lg border border-[#E67E22]/40 bg-[#E67E22]/10 hover:bg-[#E67E22]/20 text-[#E67E22] text-[10px] font-extrabold transition-colors"
                                  title="Mark as Read"
                                >
                                  ✓ Mark Read
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => {
                                  markCouponAsRead(cpn.id);
                                  openEditCouponModal(cpn);
                                }}
                                className="p-1.5 rounded-lg border border-[#74B487]/30 hover:bg-[#E8F1E9] text-[#0E382E] transition-colors"
                                title="Edit Coupon"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteCoupon(cpn)}
                                className="p-1.5 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition-colors"
                                title="Delete Coupon"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 8: Homepage Banner Management (#10) */}
        {activeTab === "banners" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#74B487]/40 shadow-sm space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#74B487]/20 pb-5">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-xl font-extrabold text-[#0E382E]">Homepage Hero Slides & Banner Control</h3>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#E8F1E9] text-[#0E382E] border border-[#74B487]/30">
                    {heroBanners.length} Slides
                  </span>
                </div>
                <p className="text-xs text-[#1F684B]">
                  Replace or add the rotating Home page hero banner images (supports desktop 3:2 & optional mobile 3:4 images).
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => fetchHeroBanners(true)}
                  className="px-3.5 py-2.5 border border-[#74B487]/40 text-[#0E382E] hover:bg-[#E8F1E9] text-xs font-bold rounded-xl transition-colors inline-flex items-center gap-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoadingHeroBanners ? "animate-spin" : ""}`} /> Refresh
                </button>
                <button
                  type="button"
                  onClick={openNewHeroBannerModal}
                  className="px-4 py-2.5 bg-[#0E382E] hover:bg-[#E67E22] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-md inline-flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Add Hero Slide
                </button>
              </div>
            </div>

            {isLoadingHeroBanners && heroBanners.length === 0 ? (
              <div className="py-10 text-center text-[#1F684B] flex flex-col items-center gap-2">
                <Loader2 className="w-7 h-7 animate-spin text-[#E67E22]" />
                <span className="text-xs font-semibold">Loading homepage hero slides...</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {heroBanners.map((ban, idx) => {
                  const desktopPreview = resolveHeroBannerImage(ban.image_url);
                  const mobilePreview = resolveHeroBannerImage(ban.mobile_image_url);
                  const isActive = ban.is_active === undefined ? true : Boolean(ban.is_active);
                  return (
                    <div
                      key={ban.id}
                      className="bg-[#F6F5F0] rounded-2xl border border-[#74B487]/30 overflow-hidden flex flex-col justify-between shadow-2xs"
                    >
                      <div className="relative w-full aspect-[3/2] bg-stone-900 overflow-hidden">
                        {desktopPreview ? (
                          <img
                            src={desktopPreview}
                            alt={ban.alt_text || ban.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-stone-400 text-xs">
                            No Image
                          </div>
                        )}
                        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                          <span className="bg-[#0E382E]/90 text-[#E67E22] text-[10px] font-black px-2.5 py-1 rounded-full uppercase backdrop-blur-xs">
                            Slide #{idx + 1} (Order: {ban.display_order ?? idx + 1})
                          </span>
                          <span
                            className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase ${
                              isActive
                                ? "bg-emerald-600/90 text-white"
                                : "bg-stone-600/90 text-white"
                            }`}
                          >
                            {isActive ? "Active" : "Hidden"}
                          </span>
                        </div>
                        {mobilePreview && (
                          <div className="absolute bottom-3 right-3 w-12 h-16 rounded-lg overflow-hidden border-2 border-white shadow-lg bg-black" title="Mobile Banner Preview">
                            <img src={mobilePreview} alt="Mobile preview" className="w-full h-full object-cover" />
                          </div>
                        )}
                      </div>

                      <div className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div className="space-y-1 min-w-0">
                          <h4 className="text-base font-extrabold text-[#0E382E] truncate">{ban.title}</h4>
                          <p className="text-xs text-[#1F684B] truncate">{ban.subtitle || "Homepage hero carousel image"}</p>
                          <p className="text-[10px] text-stone-500">
                            {Boolean(ban.hide_overlay) ? "Overlay Text: Hidden" : "Overlay Text: Visible"} •{" "}
                            {mobilePreview ? "Separate Mobile Image Set" : "Uses Desktop Image on Mobile"}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => openEditHeroBannerModal(ban)}
                            className="px-4 py-2 bg-[#0E382E] text-white text-xs font-extrabold rounded-xl hover:bg-[#E67E22] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" /> Replace / Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteHeroBanner(ban.id)}
                            className="px-3 py-2 bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-200 text-xs font-extrabold rounded-xl transition-colors cursor-pointer"
                            title="Delete Hero Slide"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Multicolor Marquee Ticker Bar Section */}
            <div className="pt-8 border-t border-[#74B487]/30 space-y-5">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E67E22]/15 text-[#E67E22] text-[11px] font-black uppercase tracking-wider mb-1">
                    <Sparkles className="w-3.5 h-3.5" /> Multicolor Scrolling Strip
                  </span>
                  <h4 className="text-lg font-black text-[#0E382E]">
                    Homepage Multicolor Announcement Ticker
                  </h4>
                  <p className="text-xs text-[#1F684B]">
                    Controls the scrolling banner with your 5 custom gradient colors (#cee4b7, #f1d990, #fab683, #bc6660, #bee9c8) directly below the Hero section.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setTickerInput(DEFAULT_TICKER_ITEMS.join("\n"))}
                  className="px-3 py-1.5 border border-[#74B487]/40 text-[#0E382E] hover:bg-[#E8F1E9] text-xs font-bold rounded-xl transition-colors"
                >
                  Load Default Phrases
                </button>
              </div>

              {/* Live Preview Box */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">
                  Live Banner Gradient Preview:
                </span>
                <div
                  style={{
                    background:
                      "linear-gradient(90deg, #cee4b7 0%, #f1d990 25%, #fab683 50%, #bc6660 75%, #bee9c8 100%)",
                  }}
                  className="p-3.5 rounded-xl border border-[#bc6660]/40 overflow-hidden shadow-xs"
                >
                  <div className="flex items-center gap-4 text-xs font-black uppercase tracking-wider text-[#0E382E] whitespace-nowrap overflow-x-auto py-0.5">
                    {(tickerInput ? tickerInput.split("\n").filter(Boolean) : DEFAULT_TICKER_ITEMS).map((item, idx) => (
                      <span key={idx} className="inline-flex items-center gap-2 shrink-0">
                        <span>{item}</span>
                        <span className="text-[#0E382E]/40">•</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSaveTicker} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#0E382E] uppercase mb-1.5">
                    Announcement Phrases (Enter 1 phrase per line):
                  </label>
                  <textarea
                    rows={6}
                    value={tickerInput}
                    onChange={(e) => setTickerInput(e.target.value)}
                    placeholder="DUST — CHOICE OF MOTHERLAND&#10;NOT MADE FOR EVERYONE • MADE FOR THOSE WHO CHOOSE BETTER&#10;WHOLESOME LADDOO PREMIX & DRY FRUITS&#10;PAAN DIGESTIVE SHOTS&#10;ZERO ADDED SUGAR&#10;100% NATURAL NUTRITION"
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-2xl p-4 text-[#0E382E] font-semibold text-xs leading-relaxed focus:outline-none focus:border-[#0E382E]"
                  />
                  <p className="text-[11px] text-stone-500 mt-1">
                    Tip: Separate each phrase with a new line. You can include promotional offers, seasonal discounts (e.g. Diwali Sale / Free Shipping), or product benefits.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSavingTicker}
                    className="px-6 py-3 bg-[#0E382E] hover:bg-[#E67E22] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-md inline-flex items-center gap-2 disabled:opacity-50"
                  >
                    {isSavingTicker ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" /> Save Ticker Bar Changes
                      </>
                    )}
                  </button>

                  {tickerSaveSuccess && (
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Saved successfully to website!
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Tab 8.05: Combos & Offer Page Hero Banner + Combo Card Images */}
        {activeTab === "combos" && (
          <div className="space-y-8">
            {/* Section 1: Combos Page Hero Header & Promotional Offer Banner */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#74B487]/40 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#74B487]/20 pb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E67E22]/15 text-[#E67E22] text-[11px] font-black uppercase tracking-wider mb-1">
                    <ImageIcon className="w-3.5 h-3.5" /> /combos Page Hero & Offer Banner
                  </span>
                  <h3 className="text-xl font-extrabold text-[#0E382E]">
                    Combos Page Hero Image & Promotional Offer Banner
                  </h3>
                  <p className="text-xs text-[#1F684B] mt-0.5">
                    Attach or replace the top Hero background image and the full-width Offer Advertisement banner on the Combos page.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSaveCombosHero} className="space-y-6 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left: Hero Header Image + Texts */}
                  <div className="space-y-4 p-5 bg-[#F6F5F0] rounded-2xl border border-[#74B487]/30">
                    <h4 className="text-sm font-extrabold text-[#0E382E] uppercase tracking-wider">
                      1. Top Hero Header & Background Image
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-[#0E382E] uppercase mb-1">Badge Text</label>
                        <input
                          type="text"
                          value={combosHeroForm.badge}
                          onChange={(e) => setCombosHeroForm({ ...combosHeroForm, badge: e.target.value })}
                          className="w-full bg-white border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-[#0E382E] uppercase mb-1">Hero Heading</label>
                        <input
                          type="text"
                          value={combosHeroForm.title}
                          onChange={(e) => setCombosHeroForm({ ...combosHeroForm, title: e.target.value })}
                          className="w-full bg-white border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-semibold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-[#0E382E] uppercase mb-1">Hero Description</label>
                      <textarea
                        rows={2}
                        value={combosHeroForm.subtitle}
                        onChange={(e) => setCombosHeroForm({ ...combosHeroForm, subtitle: e.target.value })}
                        className="w-full bg-white border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-semibold"
                      />
                    </div>

                    <div className="space-y-2 pt-1">
                      <label className="block font-bold text-[#0E382E] uppercase">
                        Hero Header Background Image (Optional)
                      </label>
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="cursor-pointer bg-white border border-[#74B487]/60 hover:bg-[#E8F1E9] text-[#0E382E] px-4 py-2.5 rounded-xl font-bold inline-flex items-center gap-2 transition-all shadow-2xs">
                          <Upload className="w-4 h-4 text-[#E67E22]" />
                          <span>{isUploadingCombosHeroBg ? "Uploading..." : "Upload Hero Image"}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleUploadCombosHeroBgImage}
                            disabled={isUploadingCombosHeroBg}
                            className="hidden"
                          />
                        </label>
                        {combosHeroForm.hero_image_url && (
                          <button
                            type="button"
                            onClick={() => setCombosHeroForm({ ...combosHeroForm, hero_image_url: "" })}
                            className="px-3 py-2.5 bg-white border border-rose-200 text-rose-700 hover:bg-rose-50 rounded-xl font-bold"
                          >
                            Remove Image
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        placeholder="Optional URL (leave blank for solid forest green hero)"
                        value={combosHeroForm.hero_image_url}
                        onChange={(e) => setCombosHeroForm({ ...combosHeroForm, hero_image_url: e.target.value })}
                        className="w-full bg-white border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-mono text-[11px]"
                      />
                      {combosHeroForm.hero_image_url && (
                        <div className="rounded-xl overflow-hidden border border-[#74B487]/40 aspect-[16/5] bg-[#0E382E]">
                          <img
                            src={resolveComboImage(combosHeroForm.hero_image_url)}
                            alt="Combos Hero Background Preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right: Featured Promotional Offer Advertisement Banner */}
                  <div className="space-y-4 p-5 bg-[#E8F1E9]/40 rounded-2xl border border-[#74B487]/40">
                    <h4 className="text-sm font-extrabold text-[#0E382E] uppercase tracking-wider">
                      2. Featured Offer & Combo Advertisement Banner
                    </h4>

                    <div className="space-y-2">
                      <label className="block font-bold text-[#0E382E] uppercase">
                        Offer Banner Image *
                      </label>
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="cursor-pointer bg-white border border-[#74B487]/60 hover:bg-[#E8F1E9] text-[#0E382E] px-4 py-2.5 rounded-xl font-bold inline-flex items-center gap-2 transition-all shadow-2xs">
                          <Upload className="w-4 h-4 text-[#E67E22]" />
                          <span>{isUploadingCombosAdBanner ? "Uploading Banner..." : "Upload / Replace Offer Banner"}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleUploadCombosAdBannerImage}
                            disabled={isUploadingCombosAdBanner}
                            className="hidden"
                          />
                        </label>
                        {combosHeroForm.ad_banner_image_url && (
                          <button
                            type="button"
                            onClick={() => setCombosHeroForm({ ...combosHeroForm, ad_banner_image_url: "" })}
                            className="px-3 py-2.5 bg-white border border-rose-200 text-rose-700 hover:bg-rose-50 rounded-xl font-bold"
                          >
                            Hide Banner
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        placeholder="/uploads/combo-offer-banner.webp (or preset:combo-ad)"
                        value={combosHeroForm.ad_banner_image_url}
                        onChange={(e) => setCombosHeroForm({ ...combosHeroForm, ad_banner_image_url: e.target.value })}
                        className="w-full bg-white border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-mono text-[11px]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-[#0E382E] uppercase mb-1">Banner Alt Text</label>
                        <input
                          type="text"
                          value={combosHeroForm.ad_banner_alt}
                          onChange={(e) => setCombosHeroForm({ ...combosHeroForm, ad_banner_alt: e.target.value })}
                          className="w-full bg-white border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-[#0E382E] uppercase mb-1">Click Link (Optional)</label>
                        <input
                          type="text"
                          placeholder="e.g. /shop or /product/..."
                          value={combosHeroForm.ad_banner_link}
                          onChange={(e) => setCombosHeroForm({ ...combosHeroForm, ad_banner_link: e.target.value })}
                          className="w-full bg-white border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-mono"
                        />
                      </div>
                    </div>

                    {combosHeroForm.ad_banner_image_url && (
                      <div className="rounded-xl overflow-hidden border border-[#74B487]/40 bg-[#0E382E]">
                        <img
                          src={resolveComboImage(combosHeroForm.ad_banner_image_url)}
                          alt={combosHeroForm.ad_banner_alt || "Offer Banner Preview"}
                          className="w-full max-h-48 object-contain mx-auto"
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSavingCombosHero || isUploadingCombosHeroBg || isUploadingCombosAdBanner}
                    className="px-6 py-3 bg-[#0E382E] hover:bg-[#E67E22] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-md inline-flex items-center gap-2 disabled:opacity-50"
                  >
                    {isSavingCombosHero ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" /> Save Combos Hero & Offer Banner
                      </>
                    )}
                  </button>
                  {combosHeroSaveSuccess && (
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Updated on /combos page!
                    </span>
                  )}
                </div>
              </form>
            </div>

            {/* Section 2: Combo & Offer Cards */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#74B487]/40 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#74B487]/20 pb-5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-extrabold text-[#0E382E]">Combo & Offer Deal Cards</h3>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#E8F1E9] text-[#0E382E] border border-[#74B487]/30">
                      {comboOffers.length} Offers
                    </span>
                  </div>
                  <p className="text-xs text-[#1F684B]">
                    Attach custom combo/offer images, update prices, savings badges, or create new combo bundles for the Combos page.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fetchComboOffers(true)}
                    className="px-3.5 py-2.5 border border-[#74B487]/40 text-[#0E382E] hover:bg-[#E8F1E9] text-xs font-bold rounded-xl transition-colors inline-flex items-center gap-1.5"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isLoadingComboOffers ? "animate-spin" : ""}`} /> Refresh
                  </button>
                  <button
                    type="button"
                    onClick={openNewComboOfferModal}
                    className="px-4 py-2.5 bg-[#0E382E] hover:bg-[#E67E22] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-md inline-flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> Add Combo / Offer
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {comboOffers.map((combo) => {
                  const customImg = resolveComboImage(combo.image_url);
                  const isActive = combo.is_active === undefined ? true : Boolean(combo.is_active);
                  return (
                    <div
                      key={combo.id}
                      className="bg-[#F6F5F0] rounded-2xl border border-[#74B487]/30 overflow-hidden flex flex-col justify-between shadow-2xs"
                    >
                      <div>
                        <div className="relative h-44 bg-gradient-to-br from-[#E8F1E9] to-white border-b border-[#74B487]/20 flex items-center justify-center p-3 overflow-hidden">
                          {customImg ? (
                            <img src={customImg} alt={combo.title} className="w-full h-full object-contain rounded-lg" />
                          ) : (
                            <div className="text-center space-y-1">
                              <ImageIcon className="w-8 h-8 text-[#74B487] mx-auto" />
                              <span className="block text-[10px] font-bold text-[#1F684B]">
                                {combo.preset_key ? `Default Preset Visual (${combo.preset_key})` : "No Image Attached"}
                              </span>
                            </div>
                          )}
                          <span
                            className={`absolute top-2.5 right-2.5 text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${
                              isActive ? "bg-emerald-600 text-white" : "bg-stone-500 text-white"
                            }`}
                          >
                            {isActive ? "Active" : "Hidden"}
                          </span>
                          {combo.savings_text && (
                            <span className="absolute top-2.5 left-2.5 bg-white text-[#E67E22] border border-[#E67E22]/30 text-[10px] font-black px-2 py-0.5 rounded-full">
                              {combo.savings_text}
                            </span>
                          )}
                        </div>

                        <div className="p-4 space-y-1.5">
                          <span className="text-[10px] font-black uppercase tracking-wider text-[#E67E22]">
                            {combo.badge || "COMBO OFFER"}
                          </span>
                          <h4 className="text-sm font-extrabold text-[#0E382E] leading-snug">{combo.title}</h4>
                          <p className="text-xs font-extrabold text-[#0E382E]">
                            ₹{combo.offer_price}{" "}
                            {combo.original_price > 0 && (
                              <span className="text-stone-400 line-through font-normal ml-1">₹{combo.original_price}</span>
                            )}
                          </p>
                          <p className="text-[11px] text-[#1F684B] line-clamp-2">{combo.description}</p>
                        </div>
                      </div>

                      <div className="p-4 pt-0 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditComboOfferModal(combo)}
                          className="flex-1 px-3 py-2 bg-[#0E382E] hover:bg-[#E67E22] text-white text-xs font-extrabold rounded-xl transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Edit / Attach Image
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteComboOffer(combo.id)}
                          className="px-3 py-2 bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-200 text-xs font-extrabold rounded-xl transition-colors cursor-pointer"
                          title="Delete Combo"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Tab 8.1: Upcoming Product Launches & Banners Management */}
        {activeTab === "upcoming-banners" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#74B487]/40 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#74B487]/20 pb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E67E22]/15 text-[#E67E22] text-[11px] font-black uppercase tracking-wider mb-2">
                  <Sparkles className="w-3.5 h-3.5" /> Homepage Pipeline Showcase
                </span>
                <h3 className="text-xl font-extrabold text-[#0E382E]">
                  Upcoming Product Launches & Banners
                </h3>
                <p className="text-xs text-[#1F684B] mt-0.5">
                  These banners are displayed in a rich wide banner carousel on the Home page, directly above the "Featured Product Stories" section.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {unreadBannersCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllBannersAsRead}
                    className="px-3.5 py-2.5 bg-[#E67E22]/10 hover:bg-[#E67E22]/20 text-[#E67E22] text-xs font-bold rounded-xl border border-[#E67E22]/30 transition-all inline-flex items-center gap-1.5"
                    title="Mark all upcoming banners as seen and clear notification badge"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#E67E22]" />
                    <span>Mark All Read ({unreadBannersCount})</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => fetchUpcomingBanners(true)}
                  className="px-3.5 py-2.5 border border-[#74B487]/40 text-[#0E382E] hover:bg-[#E8F1E9] text-xs font-bold rounded-xl transition-colors inline-flex items-center gap-1.5"
                  title="Reload banners from database"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[#1F684B]" /> Refresh
                </button>
                <button
                  type="button"
                  onClick={openNewUpcomingBannerModal}
                  className="px-5 py-2.5 bg-[#0E382E] hover:bg-[#E67E22] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-md inline-flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Add Upcoming Banner
                </button>
              </div>
            </div>

            {isLoadingUpcomingBanners ? (
              <div className="py-16 text-center text-[#1F684B] flex flex-col items-center justify-center gap-2">
                <Loader2 className="w-6 h-6 animate-spin text-[#E67E22]" />
                <span className="text-xs font-semibold">Loading upcoming banners from server...</span>
              </div>
            ) : upcomingBanners.length === 0 ? (
              <div className="p-12 text-center bg-[#F6F5F0] rounded-2xl border-2 border-dashed border-[#74B487]/40 space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#E8F1E9] flex items-center justify-center mx-auto text-[#0E382E]">
                  <Sparkles className="w-7 h-7 text-[#E67E22]" />
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-[#0E382E]">No Upcoming Product Banners</h4>
                  <p className="text-xs text-[#1F684B] max-w-md mx-auto mt-1">
                    Add upcoming banners with teasers, photos, and launch dates to create hype for products currently in your pipeline.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openNewUpcomingBannerModal}
                  className="px-5 py-2.5 bg-[#0E382E] hover:bg-[#E67E22] text-white text-xs font-extrabold rounded-xl transition-all inline-flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Create First Banner
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5">
                {upcomingBanners.map((banner, idx) => (
                  <div
                    key={banner.id}
                    className="p-5 sm:p-6 bg-[#F6F5F0] rounded-2xl border border-[#74B487]/30 hover:border-[#74B487] transition-all flex flex-col lg:flex-row gap-5 items-start lg:items-center justify-between shadow-xs"
                  >
                    {/* Thumbnail Image / Video */}
                    <div className="relative w-full lg:w-56 h-36 rounded-xl overflow-hidden bg-stone-900 shrink-0 border border-[#74B487]/30 shadow-xs">
                      {banner.image_url ? (
                        /\.(mp4|webm|ogg|mov)($|\?)/i.test(banner.image_url) || banner.image_url.startsWith("data:video") ? (
                          <video
                            src={banner.image_url}
                            muted
                            playsInline
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <img
                            src={banner.image_url}
                            alt={banner.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).src = "/banners/dragon-berry-blast-upcoming.jpg";
                            }}
                          />
                        )
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs text-stone-400 font-bold">
                          No Creative
                        </div>
                      )}
                      <span className="absolute top-2 left-2 bg-[#0E382E]/90 text-[#F6F5F0] text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider backdrop-blur-xs">
                        Slide #{idx + 1}
                      </span>
                    </div>

                    {/* Banner Content Details */}
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="bg-[#E67E22] text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                          {banner.tagline || "COMING SOON"}
                        </span>
                        {banner.launch_date && (
                          <span className="bg-[#0E382E] text-[#74B487] text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                            {banner.launch_date}
                          </span>
                        )}
                        <span className="text-[11px] text-stone-500 font-medium">
                          Order: {banner.display_order ?? idx + 1}
                        </span>
                      </div>

                      <h4 className="text-base sm:text-lg font-black text-[#0E382E] leading-snug">
                        {banner.title}
                      </h4>

                      {banner.subtitle && (
                        <p className="text-xs font-semibold text-[#1F684B] leading-relaxed">
                          {banner.subtitle}
                        </p>
                      )}

                      {banner.description && (
                        <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                          {banner.description}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px]">
                        <span className="font-bold text-[#0E382E]">
                          CTA: <span className="text-[#E67E22] underline">{banner.cta_text || "Pre-Order Inquiry"}</span>
                        </span>
                        <span className="text-stone-400">•</span>
                        <span className="text-stone-500 font-medium">
                          Link: <code className="bg-white px-1.5 py-0.5 rounded text-[10px]">{banner.cta_link || "/combos"}</code>
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto justify-end shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-[#74B487]/20">
                      {!seenBannerIds.includes(String(banner.id)) && (
                        <button
                          type="button"
                          onClick={() => markBannerAsRead(banner.id)}
                          className="px-3.5 py-2 bg-[#E67E22]/10 hover:bg-[#E67E22]/20 text-[#E67E22] text-xs font-extrabold rounded-xl transition-colors inline-flex items-center gap-1.5 border border-[#E67E22]/30"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Mark as Read
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          markBannerAsRead(banner.id);
                          openEditUpcomingBannerModal(banner);
                        }}
                        className="px-4 py-2 bg-[#0E382E] hover:bg-[#1F684B] text-white text-xs font-extrabold rounded-xl transition-colors inline-flex items-center gap-1.5 shadow-xs"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteUpcomingBanner(banner.id)}
                        className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-extrabold rounded-xl transition-colors inline-flex items-center gap-1.5 border border-rose-200"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 8.4: UGC Videos Showcase (Product Use Cases, Recipes & Benefits) */}
        {activeTab === "ugc-videos" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#74B487]/40 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#74B487]/20 pb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E67E22]/15 text-[#E67E22] text-[11px] font-black uppercase tracking-wider mb-1">
                  <Film className="w-3.5 h-3.5" /> Product Use Cases & Benefits Section
                </span>
                <h3 className="text-xl font-extrabold text-[#0E382E] flex items-center gap-2">
                  UGC Videos Hub ({ugcVideos.length})
                </h3>
                <p className="text-xs text-[#1F684B] mt-0.5">
                  Upload UGC videos explaining use cases, recipes, and product benefits. All videos play directly inline on the Homepage and Product pages.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => fetchUgcVideos(true)}
                  className="px-3.5 py-2.5 border border-[#74B487]/40 text-[#0E382E] hover:bg-[#E8F1E9] text-xs font-bold rounded-xl transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoadingUgcVideos ? "animate-spin" : ""}`} /> Refresh
                </button>
                <button
                  type="button"
                  onClick={openNewUgcVideoModal}
                  className="px-5 py-2.5 bg-[#0E382E] hover:bg-[#E67E22] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-md inline-flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Upload UGC Video
                </button>
              </div>
            </div>

            {isLoadingUgcVideos && ugcVideos.length === 0 ? (
              <div className="py-12 text-center text-[#1F684B] flex flex-col items-center gap-2">
                <Loader2 className="w-7 h-7 animate-spin text-[#E67E22]" />
                <span className="text-xs font-semibold">Loading UGC videos from database...</span>
              </div>
            ) : ugcVideos.length === 0 ? (
              <div className="p-12 text-center bg-[#F6F5F0] rounded-2xl border-2 border-dashed border-[#74B487]/40 space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#E8F1E9] flex items-center justify-center mx-auto text-[#0E382E]">
                  <Video className="w-7 h-7 text-[#E67E22]" />
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-[#0E382E]">No UGC Videos Uploaded Yet</h4>
                  <p className="text-xs text-[#1F684B] max-w-md mx-auto mt-1">
                    Upload your product benefit videos, how-to-use clips, or customer reels here — they will play directly on your storefront without any popup barriers.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openNewUgcVideoModal}
                  className="px-5 py-2.5 bg-[#0E382E] hover:bg-[#E67E22] text-white text-xs font-extrabold rounded-xl transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Upload First UGC Video
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {ugcVideos.map((vid) => {
                  const ytEmbed = getYouTubeEmbedUrl(vid.video_url);
                  const isActive = vid.is_active === undefined ? true : Boolean(vid.is_active);
                  return (
                    <div
                      key={vid.id}
                      className="bg-[#F6F5F0] rounded-2xl border border-[#74B487]/30 overflow-hidden flex flex-col justify-between shadow-2xs"
                    >
                      <div>
                        <div className="relative aspect-video bg-black overflow-hidden">
                          {ytEmbed ? (
                            <iframe
                              src={ytEmbed}
                              title={vid.title}
                              className="w-full h-full"
                              allowFullScreen
                            />
                          ) : (
                            <video
                              src={vid.video_url}
                              poster={vid.poster_url || undefined}
                              controls
                              playsInline
                              preload="metadata"
                              className="w-full h-full object-contain"
                            />
                          )}
                          <span
                            className={`absolute top-2.5 right-2.5 text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${
                              isActive ? "bg-emerald-600 text-white" : "bg-stone-600 text-white"
                            }`}
                          >
                            {isActive ? "Live on Site" : "Hidden"}
                          </span>
                        </div>

                        <div className="p-4 space-y-1.5">
                          <div className="flex items-center justify-between gap-2 text-[10px] font-black uppercase tracking-wider">
                            <span className="text-[#E67E22]">{vid.category_tag || "Use Case & Benefits"}</span>
                            <span className="text-stone-500">Order: {vid.display_order ?? 1}</span>
                          </div>
                          <h4 className="text-sm font-extrabold text-[#0E382E] leading-snug">{vid.title}</h4>
                          {vid.description && (
                            <p className="text-xs text-[#1F684B] line-clamp-2">{vid.description}</p>
                          )}
                          <p className="text-[11px] font-bold text-[#0E382E] pt-1">
                            Product: {vid.product_name || "All DUST Products"}
                          </p>
                        </div>
                      </div>

                      <div className="p-4 pt-0 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditUgcVideoModal(vid)}
                          className="flex-1 px-3 py-2 bg-[#0E382E] hover:bg-[#E67E22] text-white text-xs font-extrabold rounded-xl transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Edit Video
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteUgcVideo(vid.id)}
                          className="px-3 py-2 bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-200 text-xs font-extrabold rounded-xl transition-colors cursor-pointer"
                          title="Delete UGC Video"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Tab 8.5: Customer Written & Photo Reviews Management */}
        {activeTab === "reviews" && (
          <div className="bg-white p-8 rounded-3xl border border-[#74B487]/40 shadow-sm space-y-8">
            {/* Header & Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="text-xl font-extrabold text-[#0E382E] flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#E67E22]" /> Customer Reviews Hub (Written & Photo Messages)
                </h3>
                <p className="text-xs text-[#1F684B]">
                  Manage written customer messages and photo reviews. (Upload product showcase & benefit videos under the UGC Videos tab.)
                </p>
              </div>

              <div className="flex items-center gap-3">
                {unreadReviewsCount > 0 && (
                  <button
                    onClick={() => markAllAsRead()}
                    className="px-3.5 py-2 bg-[#E67E22]/10 hover:bg-[#E67E22]/20 text-[#E67E22] text-xs font-bold rounded-xl border border-[#E67E22]/30 transition-all flex items-center gap-1.5"
                    title="Mark all unread reviews as seen"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#E67E22]" />
                    <span>Mark All Read ({unreadReviewsCount})</span>
                  </button>
                )}
                <button
                  onClick={resetToDefaults}
                  className="px-4 py-2 border border-[#74B487]/40 text-[#0E382E] hover:bg-[#E8F1E9] text-xs font-bold rounded-xl transition-colors"
                  title="Restore initial seed reviews"
                >
                  Reset Defaults
                </button>
                <button
                  onClick={openNewReviewModal}
                  className="btn-dust-orange px-5 py-2.5 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl inline-flex items-center gap-2 shadow-sm hover:shadow-md"
                >
                  <Plus className="w-4 h-4" /> Add Customer Review
                </button>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 bg-[#F6F5F0] rounded-2xl border border-[#74B487]/30 text-center space-y-1">
                <span className="text-[10px] uppercase font-bold text-stone-500">Total Reviews</span>
                <p className="text-2xl font-black text-[#0E382E]">{writtenTestimonials.length}</p>
              </div>
              <div className="p-4 bg-[#E8F1E9] rounded-2xl border border-[#74B487]/40 text-center space-y-1">
                <span className="text-[10px] uppercase font-bold text-[#1F684B]">New Unread</span>
                <p className="text-2xl font-black text-[#E67E22] flex items-center justify-center gap-1.5">
                  {unreadReviewsCount}
                  {unreadReviewsCount > 0 && (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E67E22] animate-ping" />
                  )}
                </p>
              </div>
              <div className="p-4 bg-[#F6F5F0] rounded-2xl border border-[#74B487]/30 text-center space-y-1">
                <span className="text-[10px] uppercase font-bold text-stone-500">Live on Site</span>
                <p className="text-2xl font-black text-[#25D366]">
                  {writtenTestimonials.filter((t) => t.isApproved).length}
                </p>
              </div>
              <div className="p-4 bg-[#F6F5F0] rounded-2xl border border-[#74B487]/30 text-center space-y-1">
                <span className="text-[10px] uppercase font-bold text-stone-500">Photo Reviews</span>
                <p className="text-2xl font-black text-[#0E382E]">
                  {writtenTestimonials.filter((t) => t.mediaType === "image").length}
                </p>
              </div>
            </div>

            {/* Filters Bar */}
            <div className="flex flex-col sm:flex-row gap-3 text-xs">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search by customer name, city, or message..."
                  value={reviewSearch}
                  onChange={(e) => setReviewSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl text-[#0E382E] focus:outline-none focus:border-[#E67E22]"
                />
              </div>

              <select
                value={reviewTypeFilter}
                onChange={(e) => setReviewTypeFilter(e.target.value as any)}
                className="p-2 bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl font-bold text-[#0E382E]"
              >
                <option value="all">All Messages</option>
                <option value="text">Text Only</option>
                <option value="image">With Customer Photo</option>
              </select>

              <select
                value={reviewProductFilter}
                onChange={(e) => setReviewProductFilter(e.target.value)}
                className="p-2 bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl font-bold text-[#0E382E]"
              >
                <option value="all">All Products</option>
                {initialProducts.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Testimonials List */}
            <div className="space-y-4">
              {writtenTestimonials
                .filter((t) => {
                  if (reviewTypeFilter === "image" && t.mediaType !== "image") return false;
                  if (reviewTypeFilter === "text" && t.mediaType !== "text") return false;
                  if (reviewProductFilter !== "all" && t.productSlug !== reviewProductFilter) return false;
                  if (reviewSearch) {
                    const q = reviewSearch.toLowerCase();
                    return (
                      t.customerName.toLowerCase().includes(q) ||
                      t.location.toLowerCase().includes(q) ||
                      t.title.toLowerCase().includes(q) ||
                      t.comment.toLowerCase().includes(q)
                    );
                  }
                  return true;
                })
                .map((t) => (
                  <div
                    key={t.id}
                    className="p-5 bg-[#F6F5F0] rounded-2xl border border-[#74B487]/40 flex flex-col md:flex-row gap-5 justify-between items-start md:items-center hover:border-[#E67E22] transition-colors"
                  >
                    {/* Left: Thumbnail & Details */}
                    <div className="flex gap-4 items-start">
                      {t.mediaType === "image" && t.videoPoster ? (
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-white shrink-0 border border-[#74B487]/40 shadow-xs">
                          <img
                            src={t.videoPoster}
                            alt={`Review by ${t.customerName}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-16 h-16 rounded-xl bg-[#E8F1E9] text-[#0E382E] flex items-center justify-center shrink-0 border border-[#74B487]/40">
                          <MessageSquare className="w-7 h-7 text-[#E67E22]" />
                        </div>
                      )}

                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-extrabold text-[#0E382E] text-sm">
                            {t.customerName}
                          </span>
                          <span className="text-[11px] text-stone-500">({t.location})</span>
                          {t.isRead === false && (
                            <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase text-white bg-[#E67E22] px-2.5 py-0.5 rounded-full shadow-xs animate-pulse">
                              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                              NEW REVIEW
                            </span>
                          )}
                          {t.verifiedBuyer && (
                            <span className="inline-flex items-center gap-0.5 text-[9px] font-black uppercase text-[#1F684B] bg-[#E8F1E9] px-2 py-0.5 rounded-full border border-[#74B487]/30">
                              <CheckCircle2 className="w-3 h-3 text-[#25D366]" /> Verified Buyer
                            </span>
                          )}
                          <span className="text-[10px] font-bold text-[#E67E22] bg-white px-2 py-0.5 rounded-full border border-[#E67E22]/30">
                            {t.mediaType === "image" ? "📷 Photo Review" : "📝 Written Review"}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="flex text-[#E67E22]">
                            {[...Array(t.rating)].map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-current stroke-none" />
                            ))}
                          </div>
                          <span className="text-xs font-bold text-[#0E382E]">"{t.title}"</span>
                        </div>

                        <p className="text-xs text-stone-600 line-clamp-2 max-w-xl">
                          {t.comment}
                        </p>

                        <div className="flex items-center gap-3 pt-1 text-[11px] text-stone-500">
                          <span className="font-bold text-[#0E382E]">Product: {t.productName}</span>
                          <span>•</span>
                          <span>{t.date}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1 text-[#E67E22] font-bold">
                            <ThumbsUp className="w-3 h-3" /> {t.helpfulCount} helpful
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex flex-wrap md:flex-col items-end gap-2 shrink-0">
                      <div className="flex items-center gap-2">
                        {t.isRead === false && (
                          <button
                            onClick={() => markAsRead(t.id)}
                            className="px-2.5 py-1.5 bg-[#E67E22] hover:bg-[#d67018] text-white rounded-lg text-[11px] font-extrabold transition-colors shadow-xs flex items-center gap-1"
                            title="Mark review as read"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Mark Read</span>
                          </button>
                        )}

                        {/* Live Toggle */}
                        <button
                          onClick={() => toggleApproval(t.id)}
                          className={`px-3 py-1.5 rounded-lg text-[11px] font-extrabold transition-colors ${
                            t.isApproved
                              ? "bg-[#25D366]/20 text-[#0E382E] hover:bg-[#25D366]/30"
                              : "bg-stone-200 text-stone-600 hover:bg-stone-300"
                          }`}
                        >
                          {t.isApproved ? "✓ Live on Site" : "✕ Hidden"}
                        </button>

                        {/* Featured Toggle */}
                        <button
                          onClick={() => toggleFeatured(t.id)}
                          className={`px-3 py-1.5 rounded-lg text-[11px] font-extrabold transition-colors ${
                            t.isFeatured
                              ? "bg-[#E67E22] text-white"
                              : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                          }`}
                        >
                          ★ Featured
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        {t.mediaType === "video" && t.videoUrl && (
                          <button
                            onClick={() => setPreviewVideoUrl(t.videoUrl!)}
                            className="p-1.5 bg-white border border-[#74B487]/40 rounded-lg text-[#0E382E] hover:bg-[#E8F1E9]"
                            title="Preview Video"
                          >
                            <Play className="w-3.5 h-3.5 text-[#E67E22]" />
                          </button>
                        )}
                        <button
                          onClick={() => openEditReviewModal(t)}
                          className="p-1.5 bg-white border border-[#74B487]/40 rounded-lg text-[#0E382E] hover:bg-[#E8F1E9]"
                          title="Edit"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete review from "${t.customerName}"?`)) {
                              deleteTestimonial(t.id);
                            }
                          }}
                          className="p-1.5 bg-white border border-red-200 rounded-lg text-red-600 hover:bg-red-50"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Tab 9: Reviews, Blogs & Recipes (#12, #13, #14) */}
        {activeTab === "content" && (
          <div className="bg-white p-8 rounded-3xl border border-[#74B487]/40 shadow-sm space-y-8">
            {/* Section 1: Customer Reviews Moderation */}
            <div className="space-y-4">
              <h3 className="text-xl font-extrabold text-[#0E382E]">Customer Reviews Moderation</h3>
              <div className="space-y-3">
                {reviews.map((rev) => (
                  <div key={rev.id} className="p-4 bg-[#F6F5F0] rounded-2xl border border-[#74B487]/30 flex justify-between items-center text-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-[#0E382E]">{rev.author} ({rev.location})</span>
                        <span className="text-[#E67E22] font-bold">5 ★★★★★</span>
                      </div>
                      <p className="text-[#1F684B] italic my-1">"{rev.comment}"</p>
                      <span className="text-[10px] text-[#74B487] font-bold">Product: {rev.product}</span>
                    </div>
                    <span className="bg-[#25D366]/20 text-[#0E382E] text-[10px] font-extrabold px-3 py-1 rounded-full">
                      {rev.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 2: Blog Articles & Recipes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#74B487]/30">
              <div className="space-y-3">
                <h4 className="font-extrabold text-[#0E382E]">Wellness Blogs</h4>
                {blogs.map((b) => (
                  <div key={b.id} className="p-3.5 bg-[#F6F5F0] rounded-xl border border-[#74B487]/30 text-xs flex justify-between items-center">
                    <p className="font-bold text-[#0E382E]">{b.title}</p>
                    <span className="text-[10px] text-[#74B487]">{b.date}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <h4 className="font-extrabold text-[#0E382E]">Product Recipes</h4>
                {recipes.map((r) => (
                  <div key={r.id} className="p-3.5 bg-[#F6F5F0] rounded-xl border border-[#74B487]/30 text-xs flex justify-between items-center">
                    <div>
                      <p className="font-bold text-[#0E382E]">{r.title}</p>
                      <span className="text-[10px] text-[#74B487]">{r.product}</span>
                    </div>
                    <span className="bg-[#E67E22] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{r.prep}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 10: Inquiries & B2B Leads (#15) */}
        {activeTab === "leads" && (
          <div className="bg-white p-8 rounded-3xl border border-[#74B487]/40 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-extrabold text-[#0E382E]">B2B Distributor & Contact Inquiries</h3>
                  {unreadLeadsCount > 0 && (
                    <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-[#E67E22] text-white">
                      {unreadLeadsCount} New
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#1F684B]">Review regional wholesale applications and support messages. Click any message or &ldquo;Mark as Read&rdquo; to clear notification.</p>
              </div>

              {unreadLeadsCount > 0 && (
                <button
                  type="button"
                  onClick={markAllLeadsAsRead}
                  className="px-4 py-2.5 bg-[#E67E22]/10 hover:bg-[#E67E22]/20 text-[#E67E22] text-xs font-bold rounded-xl border border-[#E67E22]/30 transition-all inline-flex items-center gap-1.5 self-start sm:self-center shrink-0"
                  title="Mark all inquiries as read and clear notification badge"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#E67E22]" />
                  <span>Mark All Read ({unreadLeadsCount})</span>
                </button>
              )}
            </div>

            <div className="border border-[#74B487]/30 rounded-2xl overflow-x-auto text-xs">
              <table className="w-full text-left">
                <thead className="bg-[#E8F1E9] text-[#0E382E] font-extrabold">
                  <tr>
                    <th className="p-4">Contact & Company</th>
                    <th className="p-4">Contact Info</th>
                    <th className="p-4">Target Location</th>
                    <th className="p-4">Channel</th>
                    <th className="p-4">Investment / Type</th>
                    <th className="p-4">Message / Notes</th>
                    <th className="p-4">Status & Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#74B487]/20 text-[#1F684B]">
                  {distributorLeads.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-stone-500 font-medium italic">
                        No distributor inquiries received yet. When B2B leads submit the partnership form, they will appear here.
                      </td>
                    </tr>
                  ) : (
                    distributorLeads.map((lead) => (
                      <tr
                        key={lead.id}
                        onClick={() => {
                          if (!lead.isRead) markLeadAsRead(lead.id);
                        }}
                        className={`hover:bg-[#F6F5F0]/60 transition-colors cursor-pointer ${
                          !lead.isRead ? "bg-[#E67E22]/[0.04]" : ""
                        }`}
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-1.5">
                            {!lead.isRead && (
                              <span className="w-2 h-2 rounded-full bg-[#E67E22] animate-pulse shrink-0" title="Unread inquiry" />
                            )}
                            <p className="font-extrabold text-[#0E382E]">{lead.name}</p>
                          </div>
                          <p className="text-[11px] font-bold text-[#E67E22]">{lead.company}</p>
                        </td>
                        <td className="p-4">
                          <p className="font-medium text-[#0E382E]">{lead.email}</p>
                          <p className="font-bold text-[#0E382E]">{lead.phone}</p>
                        </td>
                        <td className="p-4 font-bold text-[#0E382E]">{lead.location}</td>
                        <td className="p-4 font-semibold">{lead.channel}</td>
                        <td className="p-4 font-extrabold text-[#0E382E]">{lead.investment}</td>
                        <td className="p-4 max-w-xs">
                          {lead.message ? (
                            <div className="bg-[#F6F5F0] border border-[#74B487]/30 p-2.5 rounded-xl text-[11px] text-[#0E382E] font-medium whitespace-pre-wrap max-h-24 overflow-y-auto">
                              {lead.message}
                            </div>
                          ) : (
                            <span className="text-stone-400 italic">None</span>
                          )}
                        </td>
                        <td className="p-4 whitespace-nowrap space-y-1.5">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                                !lead.isRead
                                  ? "bg-[#E67E22] text-white"
                                  : "bg-[#25D366]/20 text-[#0E382E] border border-[#25D366]/40"
                              }`}
                            >
                              {!lead.isRead ? "New" : "✓ Read"}
                            </span>
                            {!lead.isRead && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  markLeadAsRead(lead.id);
                                }}
                                className="px-2 py-1 rounded-lg bg-white hover:bg-[#E8F1E9] text-[#0E382E] border border-[#74B487]/40 text-[10px] font-extrabold transition-colors"
                              >
                                Mark as Read
                              </button>
                            )}
                          </div>
                          <p className="text-[10px] text-stone-400 font-medium">{lead.date}</p>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Add New Product Modal with Full Details Page Sync */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 space-y-5 border border-[#74B487]/50 shadow-2xl max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#74B487]/30 pb-4">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#E67E22] font-black">
                  DYNAMIC PRODUCT CMS
                </span>
                <h3 className="text-2xl font-extrabold text-[#0E382E]">
                  {editingProduct ? "Edit Product Details" : "Create New Product SKU & Live Page"}
                </h3>
                <p className="text-xs text-[#1F684B]">
                  {editingProduct
                    ? `Update pricing, stock, media, and description for "${editingProduct.name}".`
                    : "Fills out all sections of your dedicated /product/:slug page."}
                </p>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Sub-Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-[#F6F5F0] p-1.5 rounded-2xl border border-[#74B487]/30 text-xs">
              <button
                type="button"
                onClick={() => setProductModalTab("basic")}
                className={`py-2 px-3 rounded-xl font-bold transition-all ${
                  productModalTab === "basic"
                    ? "bg-[#0E382E] text-white shadow-xs"
                    : "text-[#0E382E] hover:bg-[#E8F1E9]"
                }`}
              >
                1. Basic & Pricing
              </button>
              <button
                type="button"
                onClick={() => setProductModalTab("media")}
                className={`py-2 px-3 rounded-xl font-bold transition-all ${
                  productModalTab === "media"
                    ? "bg-[#0E382E] text-white shadow-xs"
                    : "text-[#0E382E] hover:bg-[#E8F1E9]"
                }`}
              >
                2. Visuals & Media
              </button>
              <button
                type="button"
                onClick={() => setProductModalTab("nutrition")}
                className={`py-2 px-3 rounded-xl font-bold transition-all ${
                  productModalTab === "nutrition"
                    ? "bg-[#0E382E] text-white shadow-xs"
                    : "text-[#0E382E] hover:bg-[#E8F1E9]"
                }`}
              >
                3. Ingredients & Nutrition
              </button>
              <button
                type="button"
                onClick={() => setProductModalTab("ritual")}
                className={`py-2 px-3 rounded-xl font-bold transition-all ${
                  productModalTab === "ritual"
                    ? "bg-[#0E382E] text-white shadow-xs"
                    : "text-[#0E382E] hover:bg-[#E8F1E9]"
                }`}
              >
                4. Ritual & Story
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-4 text-xs">
              {/* TAB 1: Basic & Pricing */}
              {productModalTab === "basic" && (
                <div className="space-y-4">
                  <div>
                    <label className="block font-bold text-[#0E382E] uppercase mb-1">
                      Product Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={newProductName}
                      onChange={(e) => setNewProductName(e.target.value)}
                      placeholder="e.g. Royal Paan Digestive Shots"
                      className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-[#0E382E] uppercase mb-1">
                        Category *
                      </label>
                      <select
                        value={newProductCategory}
                        onChange={(e) => setNewProductCategory(e.target.value)}
                        className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                      >
                        {categories.map((c) => (
                          <option key={c.id} value={c.slug}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-[#0E382E] uppercase mb-1">
                        Stock Quantity (Units) *
                      </label>
                      <input
                        type="number"
                        required
                        value={newProductStock}
                        onChange={(e) => setNewProductStock(Number(e.target.value))}
                        className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-[#0E382E] uppercase mb-1">
                        Selling Price (₹) *
                      </label>
                      <input
                        type="number"
                        required
                        value={newProductPrice}
                        onChange={(e) => setNewProductPrice(Number(e.target.value))}
                        className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-[#0E382E] uppercase mb-1">
                        Compare Price / MRP (₹)
                      </label>
                      <input
                        type="number"
                        value={newProductOriginalPrice}
                        onChange={(e) => setNewProductOriginalPrice(Number(e.target.value))}
                        className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-[#0E382E] uppercase mb-1">
                        Net Weight *
                      </label>
                      <input
                        type="text"
                        required
                        value={newProductWeight}
                        onChange={(e) => setNewProductWeight(e.target.value)}
                        placeholder="e.g. 200g or Box of 10 Sachets"
                        className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-[#0E382E] uppercase mb-1">
                        Servings / Pack Info *
                      </label>
                      <input
                        type="text"
                        required
                        value={newProductServings}
                        onChange={(e) => setNewProductServings(e.target.value)}
                        placeholder="e.g. Makes 20 Shots / Yields 12 Laddoos"
                        className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-[#0E382E] uppercase mb-1">
                      Header Subtitle
                    </label>
                    <input
                      type="text"
                      value={newProductSubtitle}
                      onChange={(e) => {
                        setNewProductSubtitle(e.target.value);
                        setNewProductPitch(e.target.value);
                      }}
                      placeholder="e.g. Royal Betel Leaf & Gulkand After-Meal Digestive"
                      className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                    />
                  </div>
                </div>
              )}

              {/* TAB 2: Visuals & Media */}
              {productModalTab === "media" && (
                <div className="space-y-5">
                  {/* Main Product Image */}
                  <div className="bg-[#F6F5F0] border border-[#74B487]/40 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="block font-bold text-[#0E382E] uppercase text-xs">
                        Main Product Image *
                      </label>
                      <span className="text-[11px] text-stone-500 font-medium">Device upload or URL</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <label className={`cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm ${
                        isUploadingMainImg
                          ? "bg-stone-300 text-stone-600 cursor-not-allowed"
                          : "bg-[#0E382E] text-white hover:bg-[#164d40]"
                      }`}>
                        {isUploadingMainImg ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-[#E67E22]" />
                            <span>Uploading Photo...</span>
                          </>
                        ) : (
                          <>
                            <Upload className="w-4 h-4 text-[#E67E22]" />
                            <span>Upload from Computer / Phone</span>
                          </>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          disabled={isUploadingMainImg}
                          onChange={handleMainImageUpload}
                          className="hidden"
                        />
                      </label>
                      <span className="text-xs text-stone-400 font-semibold">or enter URL below</span>
                    </div>

                    <input
                      type="text"
                      required
                      value={newProductImageUrl}
                      onChange={(e) => setNewProductImageUrl(e.target.value)}
                      placeholder="/paan_image_2.jpeg or uploaded image link"
                      className="w-full bg-white border border-[#74B487]/30 rounded-xl p-3 text-[#0E382E] font-semibold text-xs"
                    />

                    {newProductImageUrl && (
                      <div className="flex items-center gap-3 p-2.5 bg-white rounded-xl border border-[#74B487]/30">
                        <img
                          src={newProductImageUrl}
                          alt="Main preview"
                          className="w-14 h-14 object-cover rounded-lg border border-stone-200 shadow-xs"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = "none";
                          }}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-[#0E382E] truncate">Main Image Selected</p>
                          <p className="text-[10px] text-stone-500 font-mono truncate">{newProductImageUrl}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setNewProductImageUrl("")}
                          className="px-2.5 py-1 text-[11px] font-bold text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          Clear
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Gallery Images */}
                  <div className="bg-[#F6F5F0] border border-[#74B487]/40 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="block font-bold text-[#0E382E] uppercase text-xs">
                        Additional Gallery Images
                      </label>
                      <span className="text-[11px] text-stone-500 font-medium">Multiple photos allowed</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <label className={`cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm ${
                        isUploadingGallery
                          ? "bg-stone-300 text-stone-600 cursor-not-allowed"
                          : "bg-[#0E382E] text-white hover:bg-[#164d40]"
                      }`}>
                        {isUploadingGallery ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-[#E67E22]" />
                            <span>Uploading Photos...</span>
                          </>
                        ) : (
                          <>
                            <Upload className="w-4 h-4 text-[#E67E22]" />
                            <span>Upload Multiple Photos from Device</span>
                          </>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          disabled={isUploadingGallery}
                          onChange={handleGalleryImagesUpload}
                          className="hidden"
                        />
                      </label>
                      <span className="text-xs text-stone-400 font-semibold">Select 1 or more files</span>
                    </div>

                    <textarea
                      value={newProductGalleryUrls}
                      onChange={(e) => setNewProductGalleryUrls(e.target.value)}
                      placeholder="/paan_image_1.jpeg&#10;/paan_image_3.jpeg&#10;or uploaded links"
                      className="w-full bg-white border border-[#74B487]/30 rounded-xl p-3 text-[#0E382E] font-semibold text-xs h-20"
                    />

                    {/* Gallery Thumbnails Preview */}
                    {newProductGalleryUrls.trim() && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {newProductGalleryUrls
                          .split(/[\n,]+/)
                          .map((u) => u.trim())
                          .filter((u) => u.length > 0)
                          .map((imgUrl, idx) => (
                            <div
                              key={idx}
                              className="relative group w-14 h-14 rounded-lg overflow-hidden border border-stone-300 bg-white shadow-xs flex items-center justify-center"
                            >
                              <span className="text-[8px] font-bold text-red-500 text-center px-1 leading-tight">
                                Missing
                              </span>
                              <img
                                src={imgUrl}
                                alt={`Gallery ${idx + 1}`}
                                className="absolute inset-0 w-full h-full object-cover bg-white"
                                onError={(e) => {
                                  (e.target as HTMLElement).style.display = "none";
                                }}
                              />
                              <button
                                type="button"
                                title="Remove photo"
                                onClick={() => {
                                  const list = newProductGalleryUrls
                                    .split(/[\n,]+/)
                                    .map((u) => u.trim())
                                    .filter((u) => u.length > 0 && u !== imgUrl);
                                  setNewProductGalleryUrls(list.join("\n"));
                                }}
                                className="absolute top-0.5 right-0.5 z-10 w-5 h-5 rounded-full bg-red-600/90 hover:bg-red-700 text-white flex items-center justify-center shadow-sm transition-transform hover:scale-110 text-[10px] font-bold"
                              >
                                ✕
                              </button>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>

                  {/* Badges and Theme Color */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-[#0E382E] uppercase mb-1">
                        Promotional Badges (Comma-separated)
                      </label>
                      <input
                        type="text"
                        value={newProductBadges}
                        onChange={(e) => setNewProductBadges(e.target.value)}
                        placeholder="100% NATURAL, SPRAY-DRIED, NO PRESERVATIVES"
                        className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-[#0E382E] uppercase mb-1">
                        Theme Accent Color
                      </label>
                      <select
                        value={newProductAccent}
                        onChange={(e) => setNewProductAccent(e.target.value as any)}
                        className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                      >
                        <option value="rose">Rose (Deep Green & Royal Amber)</option>
                        <option value="emerald">Emerald (Fresh Herbal Green)</option>
                        <option value="amber">Amber (Golden Grain Warmth)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: Ingredients & Nutrition */}
              {productModalTab === "nutrition" && (
                <div className="space-y-4">
                  <div>
                    <label className="block font-bold text-[#0E382E] uppercase mb-1">
                      Detailed Description (Double enter for multiple paragraphs)
                    </label>
                    <textarea
                      value={newProductDescription}
                      onChange={(e) => setNewProductDescription(e.target.value)}
                      placeholder="Crafted with authentic ingredients...&#10;&#10;Our spray-drying process retains 98% of natural micronutrients without artificial chemicals."
                      className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold h-24"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#0E382E] uppercase mb-1">
                      Key Health Claims / Benefits (Comma-separated)
                    </label>
                    <input
                      type="text"
                      value={newProductClaims}
                      onChange={(e) => setNewProductClaims(e.target.value)}
                      placeholder="Instant Digestive Relief, 98% Nutrient Retention, Zero Synthetic Chemicals"
                      className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#0E382E] uppercase mb-1">
                      Full Ingredients List *
                    </label>
                    <textarea
                      required
                      value={newProductIngredients}
                      onChange={(e) => setNewProductIngredients(e.target.value)}
                      placeholder="Real Betel Leaf Solids, Gulkand, Fennel, Cardamom, Inulin Fiber"
                      className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold h-16"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-[#0E382E] uppercase mb-1">
                        Allergen / Safety Info
                      </label>
                      <input
                        type="text"
                        value={newProductAllergen}
                        onChange={(e) => setNewProductAllergen(e.target.value)}
                        placeholder="Contains no common allergens. 100% vegetarian."
                        className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-[#0E382E] uppercase mb-1">
                        Storage Instructions
                      </label>
                      <input
                        type="text"
                        value={newProductStorage}
                        onChange={(e) => setNewProductStorage(e.target.value)}
                        placeholder="Store in a cool dry place away from direct sunlight."
                        className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                      />
                    </div>
                  </div>

                  {/* Nutrition Breakdown Sub-Grid */}
                  <div className="p-4 bg-[#F6F5F0] rounded-2xl border border-[#74B487]/40 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-extrabold text-[#0E382E] uppercase text-[11px]">
                        Nutritional Values & Serving Size
                      </h4>
                      <button
                        type="button"
                        onClick={() => setNewProductNutritionRows((prev) => [...prev, ["", "", "—"]])}
                        className="px-2.5 py-1 bg-[#0E382E] hover:bg-[#E67E22] text-white text-[10px] font-extrabold rounded-lg transition-colors inline-flex items-center gap-1"
                      >
                        <Plus className="w-3 h-3" /> Add Nutrient Row
                      </button>
                    </div>

                    {/* Editable Serving Size & Nutrition Note */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-[#0E382E] uppercase mb-1">
                          Serving Size (e.g. Per 100g / 1 Sachet 5g) *
                        </label>
                        <input
                          type="text"
                          value={newProductNutritionServing}
                          onChange={(e) => setNewProductNutritionServing(e.target.value)}
                          placeholder="e.g. Per 100g or Serving Size: 1 Sachet (5g)"
                          className="w-full bg-white border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-bold text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#0E382E] uppercase mb-1">
                          Nutrition Note / Pack Info
                        </label>
                        <input
                          type="text"
                          value={newProductNutritionNote}
                          onChange={(e) => setNewProductNutritionNote(e.target.value)}
                          placeholder="e.g. Pack Net Wt: 250g or 100% Natural"
                          className="w-full bg-white border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-semibold text-xs"
                        />
                      </div>
                    </div>

                    {/* Dynamic Nutrient Rows */}
                    <div className="space-y-2">
                      <div className="grid grid-cols-12 gap-2 text-[10px] font-extrabold text-stone-500 uppercase px-1">
                        <span className="col-span-5">Nutrient / Active</span>
                        <span className="col-span-4">Value (e.g. 14.6g)</span>
                        <span className="col-span-2">% RDA</span>
                        <span className="col-span-1 text-right">Del</span>
                      </div>

                      {newProductNutritionRows.map((row, idx) => (
                        <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                          <input
                            type="text"
                            value={row[0]}
                            onChange={(e) => {
                              const val = e.target.value;
                              setNewProductNutritionRows((prev) =>
                                prev.map((r, i) => (i === idx ? [val, r[1], r[2]] : r))
                              );
                            }}
                            placeholder="Nutrient (e.g. Energy)"
                            className="col-span-5 bg-white border border-[#74B487]/30 rounded-lg p-2 font-bold text-[#0E382E] text-xs"
                          />
                          <input
                            type="text"
                            value={row[1]}
                            onChange={(e) => {
                              const val = e.target.value;
                              setNewProductNutritionRows((prev) =>
                                prev.map((r, i) => (i === idx ? [r[0], val, r[2]] : r))
                              );
                            }}
                            placeholder="Value (e.g. 423 kcal)"
                            className="col-span-4 bg-white border border-[#74B487]/30 rounded-lg p-2 font-mono font-bold text-xs"
                          />
                          <input
                            type="text"
                            value={row[2]}
                            onChange={(e) => {
                              const val = e.target.value;
                              setNewProductNutritionRows((prev) =>
                                prev.map((r, i) => (i === idx ? [r[0], r[1], val] : r))
                              );
                            }}
                            placeholder="% (e.g. 19%)"
                            className="col-span-2 bg-white border border-[#74B487]/30 rounded-lg p-2 font-mono text-xs text-center"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setNewProductNutritionRows((prev) => prev.filter((_, i) => i !== idx))
                            }
                            className="col-span-1 p-1.5 text-red-500 hover:bg-red-50 rounded-lg flex items-center justify-center transition-colors"
                            title="Remove nutrient row"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: Ritual & Story */}
              {productModalTab === "ritual" && (
                <div className="space-y-4">
                  <div>
                    <label className="block font-bold text-[#0E382E] uppercase mb-1">
                      Ritual Section Heading
                    </label>
                    <input
                      type="text"
                      value={newProductRitualLabel}
                      onChange={(e) => setNewProductRitualLabel(e.target.value)}
                      placeholder="e.g. Preparation Ritual or How to Use"
                      className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                    />
                  </div>

                  <div className="space-y-3 p-4 bg-[#F6F5F0] rounded-2xl border border-[#74B487]/40">
                    <h4 className="font-extrabold text-[#0E382E] uppercase text-[11px]">
                      Step-by-Step Usage Instructions
                    </h4>

                    {/* Step 1 */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={newProductStep1Title}
                        onChange={(e) => setNewProductStep1Title(e.target.value)}
                        placeholder="Step 1 Title (e.g. Pour)"
                        className="bg-white border border-[#74B487]/30 rounded-lg p-2 font-bold text-[#0E382E]"
                      />
                      <input
                        type="text"
                        value={newProductStep1Detail}
                        onChange={(e) => setNewProductStep1Detail(e.target.value)}
                        placeholder="Step 1 Instruction detail"
                        className="sm:col-span-2 bg-white border border-[#74B487]/30 rounded-lg p-2 font-medium"
                      />
                    </div>

                    {/* Step 2 */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={newProductStep2Title}
                        onChange={(e) => setNewProductStep2Title(e.target.value)}
                        placeholder="Step 2 Title (e.g. Stir)"
                        className="bg-white border border-[#74B487]/30 rounded-lg p-2 font-bold text-[#0E382E]"
                      />
                      <input
                        type="text"
                        value={newProductStep2Detail}
                        onChange={(e) => setNewProductStep2Detail(e.target.value)}
                        placeholder="Step 2 Instruction detail"
                        className="sm:col-span-2 bg-white border border-[#74B487]/30 rounded-lg p-2 font-medium"
                      />
                    </div>

                    {/* Step 3 */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={newProductStep3Title}
                        onChange={(e) => setNewProductStep3Title(e.target.value)}
                        placeholder="Step 3 Title (e.g. Savor)"
                        className="bg-white border border-[#74B487]/30 rounded-lg p-2 font-bold text-[#0E382E]"
                      />
                      <input
                        type="text"
                        value={newProductStep3Detail}
                        onChange={(e) => setNewProductStep3Detail(e.target.value)}
                        placeholder="Step 3 Instruction detail"
                        className="sm:col-span-2 bg-white border border-[#74B487]/30 rounded-lg p-2 font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-[#0E382E] uppercase mb-1">
                        Heritage Story Title
                      </label>
                      <input
                        type="text"
                        value={newProductHeritageTitle}
                        onChange={(e) => setNewProductHeritageTitle(e.target.value)}
                        placeholder="e.g. Inspired by Banaras Traditions"
                        className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-[#0E382E] uppercase mb-1">
                        Heritage Quote / Sourcing Note
                      </label>
                      <input
                        type="text"
                        value={newProductHeritageQuote}
                        onChange={(e) => setNewProductHeritageQuote(e.target.value)}
                        placeholder="e.g. Handcrafted from farmers' surplus harvests."
                        className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Form Navigation & Submit Button */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#74B487]/30">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="sm:w-1/3 bg-stone-200 text-stone-700 py-3 rounded-xl font-bold uppercase transition-colors hover:bg-stone-300"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="sm:w-2/3 btn-dust-orange text-white py-3.5 rounded-xl font-extrabold uppercase shadow-md flex items-center justify-center gap-2 hover:scale-[1.01] transition-all"
                >
                  {editingProduct ? "Save & Update Product SKU 💾" : "Publish Product SKU & Live Page 🚀"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit UGC Video Modal */}
      {isUgcModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto animate-fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 border border-[#74B487]/40 shadow-2xl space-y-5 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-[#74B487]/20 pb-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#E67E22] bg-[#E67E22]/15 px-2.5 py-0.5 rounded-full">
                  {editingUgcVideo ? "Edit UGC Video" : "Upload New UGC Video"}
                </span>
                <h3 className="text-xl font-extrabold text-[#0E382E] mt-1">
                  {editingUgcVideo ? "Edit UGC Video (Use Cases & Benefits)" : "Upload UGC Video"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsUgcModalOpen(false)}
                className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveUgcVideo} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">Video Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. How to Make 5-Min Ragi Laddoos"
                    value={ugcForm.title}
                    onChange={(e) => setUgcForm({ ...ugcForm, title: e.target.value })}
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">Category Tag</label>
                  <select
                    value={ugcForm.category_tag}
                    onChange={(e) => setUgcForm({ ...ugcForm, category_tag: e.target.value })}
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-bold"
                  >
                    <option value="Use Case & Benefits">Use Case & Benefits</option>
                    <option value="Recipe & How to Use">Recipe & How to Use</option>
                    <option value="Product Benefits">Product Benefits</option>
                    <option value="Creator / UGC Reel">Creator / UGC Reel</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#0E382E] uppercase mb-1">Product Linked</label>
                <select
                  value={ugcForm.product_slug}
                  onChange={(e) => setUgcForm({ ...ugcForm, product_slug: e.target.value })}
                  className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-bold"
                >
                  <option value="all">All DUST Products (Shown Everywhere)</option>
                  {productsList.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.name} ({p.netWeight})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-[#0E382E] uppercase mb-1">
                  Short Description (Use Case / Key Benefits)
                </label>
                <textarea
                  rows={2}
                  placeholder="Explain what benefits or use-case this video demonstrates..."
                  value={ugcForm.description}
                  onChange={(e) => setUgcForm({ ...ugcForm, description: e.target.value })}
                  className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                />
              </div>

              {/* Video File Upload & Preview */}
              <div className="space-y-3 p-4 bg-[#E8F1E9]/50 rounded-2xl border border-[#74B487]/40">
                <label className="block font-bold text-[#0E382E] uppercase">
                  Upload Video File (MP4, WebM, MOV) or Paste Link (YouTube / Shorts / Direct URL) *
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <label
                    className={`cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm ${
                      isUploadingUgcVideo
                        ? "bg-stone-300 text-stone-600 cursor-not-allowed"
                        : "bg-[#0E382E] text-white hover:bg-[#164d40]"
                    }`}
                  >
                    {isUploadingUgcVideo ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#E67E22]" />
                        <span>Uploading Video...</span>
                      </>
                    ) : (
                      <>
                        <Video className="w-4 h-4 text-[#E67E22]" />
                        <span>Upload Video from Device (Max 50 MB)</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="video/mp4,video/webm,video/quicktime,video/*"
                      disabled={isUploadingUgcVideo}
                      onChange={handleUgcVideoUpload}
                      className="hidden"
                    />
                  </label>
                  {ugcForm.video_url && (
                    <button
                      type="button"
                      onClick={() => setUgcForm({ ...ugcForm, video_url: "" })}
                      className="px-3 py-2.5 bg-white border border-rose-200 text-rose-700 hover:bg-rose-50 rounded-xl font-bold"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <input
                  type="text"
                  required
                  placeholder="/uploads/video.mp4 or https://youtube.com/shorts/..."
                  value={ugcForm.video_url}
                  onChange={(e) => setUgcForm({ ...ugcForm, video_url: e.target.value })}
                  className="w-full bg-white border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-mono text-[11px]"
                />

                {ugcForm.video_url && (
                  <div className="rounded-xl overflow-hidden bg-black border border-[#74B487]/30 aspect-video flex items-center justify-center">
                    {getYouTubeEmbedUrl(ugcForm.video_url) ? (
                      <iframe
                        src={getYouTubeEmbedUrl(ugcForm.video_url)!}
                        title="UGC Video Preview"
                        className="w-full h-full"
                        allowFullScreen
                      />
                    ) : (
                      <video
                        src={ugcForm.video_url}
                        poster={ugcForm.poster_url || undefined}
                        controls
                        playsInline
                        className="w-full h-full object-contain"
                      />
                    )}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">Optional Poster Image</label>
                  <label className="cursor-pointer bg-[#F6F5F0] border border-[#74B487]/40 hover:bg-[#E8F1E9] text-[#0E382E] px-3 py-2.5 rounded-xl font-bold inline-flex items-center gap-1.5 w-full justify-center">
                    <Upload className="w-3.5 h-3.5 text-[#E67E22]" />
                    <span>{isUploadingUgcPoster ? "Uploading..." : "Upload Poster"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={isUploadingUgcPoster}
                      onChange={handleUgcPosterUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">Display Order</label>
                  <input
                    type="number"
                    min={1}
                    value={ugcForm.display_order}
                    onChange={(e) => setUgcForm({ ...ugcForm, display_order: Number(e.target.value) || 1 })}
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-bold"
                  />
                </div>
                <label className="flex items-center gap-2 cursor-pointer font-bold text-[#0E382E] pt-4">
                  <input
                    type="checkbox"
                    checked={ugcForm.is_active}
                    onChange={(e) => setUgcForm({ ...ugcForm, is_active: e.target.checked })}
                    className="w-4 h-4 accent-[#0E382E]"
                  />
                  <span>Live on Storefront</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#74B487]/20">
                <button
                  type="button"
                  onClick={() => setIsUgcModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-stone-300 text-stone-700 font-bold hover:bg-stone-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingUgcVideo || isUploadingUgcVideo || isUploadingUgcPoster}
                  className="px-6 py-2.5 rounded-xl bg-[#0E382E] hover:bg-[#E67E22] text-white font-black uppercase tracking-wider shadow-md inline-flex items-center gap-2 disabled:opacity-50"
                >
                  {isSavingUgcVideo ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" /> Save UGC Video
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit Customer Written Review Modal */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs">
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-8 space-y-5 border border-[#74B487]/50 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-extrabold text-[#0E382E]">
                {editingTestimonial ? "Edit Customer Review" : "Add Customer Review"}
              </h3>
              <button
                onClick={() => setIsReviewModalOpen(false)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveReview} className="space-y-4 text-xs">
              {/* Media Type Selection (Written Message or Photo Message) */}
              <div>
                <label className="block font-bold text-[#0E382E] uppercase mb-1">
                  Review Format *
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setTMediaType("text")}
                    className={`py-2.5 px-2 rounded-xl border text-center font-bold flex items-center justify-center gap-1.5 text-[11px] ${
                      tMediaType === "text"
                        ? "bg-[#0E382E] text-white border-[#0E382E]"
                        : "bg-[#F6F5F0] text-[#0E382E] border-[#74B487]/40"
                    }`}
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#E67E22] shrink-0" /> 📝 Text Message
                  </button>
                  <button
                    type="button"
                    onClick={() => setTMediaType("image")}
                    className={`py-2.5 px-2 rounded-xl border text-center font-bold flex items-center justify-center gap-1.5 text-[11px] ${
                      tMediaType === "image"
                        ? "bg-[#0E382E] text-white border-[#0E382E]"
                        : "bg-[#F6F5F0] text-[#0E382E] border-[#74B487]/40"
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-[#E67E22] shrink-0" /> 📷 Photo + Message
                  </button>
                </div>
              </div>

              {/* Customer Name & City */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">
                    Customer Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Sneha Kulkarni"
                    value={tName}
                    onChange={(e) => setTName(e.target.value)}
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">
                    Location / City *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Pune, Maharashtra"
                    value={tLocation}
                    onChange={(e) => setTLocation(e.target.value)}
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                  />
                </div>
              </div>

              {/* Product Selection */}
              <div>
                <label className="block font-bold text-[#0E382E] uppercase mb-1">
                  Product Reviewed *
                </label>
                <select
                  value={tProductSlug}
                  onChange={(e) => setTProductSlug(e.target.value)}
                  className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-bold"
                >
                  {initialProducts.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.name} ({p.netWeight})
                    </option>
                  ))}
                </select>
              </div>

              {/* Rating */}
              <div>
                <label className="block font-bold text-[#0E382E] uppercase mb-1">
                  Star Rating (1 - 5)
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setTRating(star)}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= tRating ? "fill-current text-[#E67E22]" : "text-stone-300"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Photo Review Upload (if image) */}
              {tMediaType === "image" && (
                <div className="space-y-3 p-4 bg-[#E8F1E9]/50 rounded-2xl border border-[#74B487]/40">
                  <label className="block font-bold text-[#0E382E] uppercase">
                    Customer Review Photo (JPG, PNG, WebP) *
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <label
                      className={`cursor-pointer inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm ${
                        isUploadingReviewPoster
                          ? "bg-stone-300 text-stone-600 cursor-not-allowed"
                          : "bg-[#0E382E] text-white hover:bg-[#164d40]"
                      }`}
                    >
                      {isUploadingReviewPoster ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-[#E67E22]" />
                          <span>Uploading Photo...</span>
                        </>
                      ) : (
                        <>
                          <Upload className="w-4 h-4 text-[#E67E22]" />
                          <span>Upload Photo from Device</span>
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        disabled={isUploadingReviewPoster}
                        onChange={handleReviewPosterUpload}
                        className="hidden"
                      />
                    </label>
                    <span className="text-[11px] text-stone-500 font-medium">or paste image link below</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      required
                      placeholder="Photo URL (or upload from device above)"
                      value={tVideoPoster}
                      onChange={(e) => setTVideoPoster(e.target.value)}
                      className="w-full bg-white border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-semibold text-xs"
                    />
                    {tVideoPoster && (
                      <button
                        type="button"
                        onClick={() => setTVideoPoster("")}
                        className="px-2.5 py-2 bg-stone-100 hover:bg-red-50 text-stone-600 hover:text-red-600 rounded-xl text-xs font-bold border border-stone-200 transition-colors flex items-center gap-1 shrink-0"
                        title="Remove photo"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Clear</span>
                      </button>
                    )}
                  </div>

                  {tVideoPoster && (
                    <div className="flex items-center gap-3 p-2 bg-white/80 rounded-xl border border-[#74B487]/30">
                      <img
                        src={tVideoPoster}
                        alt="Review photo preview"
                        className="w-14 h-14 object-cover rounded-lg border border-[#74B487]/40 shadow-sm"
                      />
                      <div className="text-xs text-[#0E382E] overflow-hidden">
                        <p className="font-bold text-[#0E382E]">Photo Preview</p>
                        <p className="text-[11px] text-stone-500 truncate max-w-xs">{tVideoPoster}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Review Headline & Comment */}
              <div>
                <label className="block font-bold text-[#0E382E] uppercase mb-1">
                  Headline / Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Authentic taste and zero sugar spike!"
                  value={tTitle}
                  onChange={(e) => setTTitle(e.target.value)}
                  className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-[#0E382E] uppercase mb-1">
                  Customer Review Comment *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Detailed customer experience and review..."
                  value={tComment}
                  onChange={(e) => setTComment(e.target.value)}
                  className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                />
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer font-bold text-[#0E382E]">
                  <input
                    type="checkbox"
                    checked={tVerified}
                    onChange={(e) => setTVerified(e.target.checked)}
                    className="rounded accent-[#E67E22] w-4 h-4"
                  />
                  <span>Verified Buyer</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer font-bold text-[#0E382E]">
                  <input
                    type="checkbox"
                    checked={tApproved}
                    onChange={(e) => setTApproved(e.target.checked)}
                    className="rounded accent-[#E67E22] w-4 h-4"
                  />
                  <span>Publish Live on Website</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer font-bold text-[#0E382E]">
                  <input
                    type="checkbox"
                    checked={tFeatured}
                    onChange={(e) => setTFeatured(e.target.checked)}
                    className="rounded accent-[#E67E22] w-4 h-4"
                  />
                  <span>Feature on Home</span>
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsReviewModalOpen(false)}
                  className="w-1/2 bg-stone-200 text-stone-700 py-3 rounded-xl font-bold uppercase"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="w-1/2 btn-dust-orange text-white py-3 rounded-xl font-bold uppercase shadow-md"
                >
                  {editingTestimonial ? "Save Changes" : "Publish Testimonial"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Video Preview Player Modal */}
      {previewVideoUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl bg-[#0E382E] rounded-3xl overflow-hidden border border-[#74B487]/50 shadow-2xl">
            <button
              onClick={() => setPreviewVideoUrl(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-[#E67E22] text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-video bg-black flex items-center justify-center">
              {previewVideoUrl.includes("youtube") || previewVideoUrl.includes("youtu.be") ? (
                <iframe
                  src={
                    previewVideoUrl.includes("watch?v=")
                      ? previewVideoUrl.replace("watch?v=", "embed/")
                      : previewVideoUrl
                  }
                  title="Video Preview"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video src={previewVideoUrl} controls autoPlay className="w-full h-full object-contain">
                  Your browser does not support the video tag.
                </video>
              )}
            </div>

            <div className="p-4 bg-[#0E382E] text-white flex items-center justify-between text-xs">
              <span className="font-bold text-[#E67E22]">Admin Video Playback Preview</span>
              <button
                onClick={() => setPreviewVideoUrl(null)}
                className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded-lg text-white"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Homepage Hero Banner Modal */}
      {isHeroBannerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto animate-fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 border border-[#74B487]/40 shadow-2xl space-y-6 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-[#74B487]/20 pb-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#E67E22] bg-[#E67E22]/15 px-2.5 py-0.5 rounded-full">
                  {editingHeroBanner ? "Replace / Edit Slide" : "New Homepage Slide"}
                </span>
                <h3 className="text-xl font-extrabold text-[#0E382E] mt-1">
                  {editingHeroBanner ? "Edit Homepage Hero Banner" : "Add Homepage Hero Banner"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsHeroBannerModalOpen(false)}
                className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveHeroBanner} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">
                    Slide Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. DUST Premium Cashew Powder"
                    value={heroBannerForm.title}
                    onChange={(e) => setHeroBannerForm({ ...heroBannerForm, title: e.target.value })}
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold focus:outline-none focus:border-[#0E382E]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">
                    Subtitle / Notes
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Pure Cashew Goodness | Everyday Nutrition"
                    value={heroBannerForm.subtitle}
                    onChange={(e) => setHeroBannerForm({ ...heroBannerForm, subtitle: e.target.value })}
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold focus:outline-none focus:border-[#0E382E]"
                  />
                </div>
              </div>

              {/* Desktop Banner Upload (Required) */}
              <div className="space-y-3 p-4 bg-[#E8F1E9]/40 rounded-2xl border border-[#74B487]/40">
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase">
                    Desktop Hero Banner Image (3:2 Widescreen) *
                  </label>
                  <p className="text-[10.5px] text-stone-500 font-medium mt-0.5">
                    Recommended: <strong>1800 × 1200 px (3:2 Landscape)</strong>. Stored permanently in MySQL.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <label className="flex-1 cursor-pointer bg-white border border-[#74B487]/60 hover:bg-[#E8F1E9] text-[#0E382E] px-4 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-2xs">
                    <Upload className="w-4 h-4 text-[#E67E22]" />
                    <span>
                      {isUploadingHeroDesktopImg ? "Uploading Desktop Image..." : "Upload Desktop Image from Device"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleHeroDesktopImageUpload}
                      disabled={isUploadingHeroDesktopImg}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-stone-500 uppercase mb-1">
                    Or Paste Image URL / Path
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="/uploads/hero-banner.webp"
                    value={heroBannerForm.image_url}
                    onChange={(e) => setHeroBannerForm({ ...heroBannerForm, image_url: e.target.value })}
                    className="w-full bg-white border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-mono text-[11px]"
                  />
                </div>

                {heroBannerForm.image_url && (
                  <div className="rounded-xl overflow-hidden border border-[#74B487]/40 aspect-[3/2] bg-black">
                    <img
                      src={resolveHeroBannerImage(heroBannerForm.image_url)}
                      alt="Desktop Banner Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Optional Mobile Banner Upload */}
              <div className="space-y-3 p-4 bg-[#F6F5F0] rounded-2xl border border-[#74B487]/30">
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase">
                    Mobile Hero Banner Image (Optional — Portrait 3:4)
                  </label>
                  <p className="text-[10.5px] text-stone-500 font-medium mt-0.5">
                    Leave blank to automatically use the Desktop image on mobile screens too.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <label className="flex-1 cursor-pointer bg-white border border-[#74B487]/60 hover:bg-[#E8F1E9] text-[#0E382E] px-4 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-2xs">
                    <Upload className="w-4 h-4 text-[#E67E22]" />
                    <span>
                      {isUploadingHeroMobileImg ? "Uploading Mobile Image..." : "Upload Mobile Image (Optional)"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleHeroMobileImageUpload}
                      disabled={isUploadingHeroMobileImg}
                      className="hidden"
                    />
                  </label>
                  {heroBannerForm.mobile_image_url && (
                    <button
                      type="button"
                      onClick={() => setHeroBannerForm({ ...heroBannerForm, mobile_image_url: "" })}
                      className="px-3 py-2.5 bg-white border border-rose-200 text-rose-700 hover:bg-rose-50 rounded-xl font-bold"
                    >
                      Clear Mobile Image
                    </button>
                  )}
                </div>

                <input
                  type="text"
                  placeholder="Optional mobile URL (leave empty to use desktop image)"
                  value={heroBannerForm.mobile_image_url}
                  onChange={(e) => setHeroBannerForm({ ...heroBannerForm, mobile_image_url: e.target.value })}
                  className="w-full bg-white border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-mono text-[11px]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center pt-1">
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">
                    Slide Order
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={heroBannerForm.display_order}
                    onChange={(e) =>
                      setHeroBannerForm({ ...heroBannerForm, display_order: Number(e.target.value) || 1 })
                    }
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-bold"
                  />
                </div>

                <label className="flex items-center gap-2 cursor-pointer font-bold text-[#0E382E] pt-4">
                  <input
                    type="checkbox"
                    checked={heroBannerForm.hide_overlay}
                    onChange={(e) => setHeroBannerForm({ ...heroBannerForm, hide_overlay: e.target.checked })}
                    className="w-4 h-4 accent-[#0E382E]"
                  />
                  <span>Hide Center Text Overlay</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer font-bold text-[#0E382E] pt-4">
                  <input
                    type="checkbox"
                    checked={heroBannerForm.is_active}
                    onChange={(e) => setHeroBannerForm({ ...heroBannerForm, is_active: e.target.checked })}
                    className="w-4 h-4 accent-[#0E382E]"
                  />
                  <span>Active on Homepage</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#74B487]/20">
                <button
                  type="button"
                  onClick={() => setIsHeroBannerModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-stone-300 text-stone-700 font-bold hover:bg-stone-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingHeroBanner || isUploadingHeroDesktopImg || isUploadingHeroMobileImg}
                  className="px-6 py-2.5 rounded-xl bg-[#0E382E] hover:bg-[#E67E22] text-white font-black uppercase tracking-wider shadow-md inline-flex items-center gap-2 disabled:opacity-50"
                >
                  {isSavingHeroBanner ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" /> Save Hero Banner
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit Combo Offer Modal */}
      {isComboOfferModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto animate-fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 border border-[#74B487]/40 shadow-2xl space-y-6 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-[#74B487]/20 pb-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#E67E22] bg-[#E67E22]/15 px-2.5 py-0.5 rounded-full">
                  {editingComboOffer ? "Edit Combo / Offer" : "New Combo / Offer"}
                </span>
                <h3 className="text-xl font-extrabold text-[#0E382E] mt-1">
                  {editingComboOffer ? "Edit Combo Deal & Attach Image" : "Create New Combo / Offer"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsComboOfferModalOpen(false)}
                className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveComboOffer} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">Combo / Offer Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Festive Superfood Gift Combo"
                    value={comboOfferForm.title}
                    onChange={(e) => setComboOfferForm({ ...comboOfferForm, title: e.target.value })}
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">Top Left Badge</label>
                  <input
                    type="text"
                    placeholder="e.g. BEST SELLER COMBO"
                    value={comboOfferForm.badge}
                    onChange={(e) => setComboOfferForm({ ...comboOfferForm, badge: e.target.value })}
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold"
                  />
                </div>
              </div>

              {/* Attach / Upload Combo Offer Image */}
              <div className="space-y-3 p-4 bg-[#E8F1E9]/40 rounded-2xl border border-[#74B487]/40">
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase">
                    Attach Combo / Offer Image
                  </label>
                  <p className="text-[10.5px] text-stone-500 font-medium mt-0.5">
                    Upload a custom photo/poster for this combo deal (stored permanently in MySQL). Leave blank to keep default preset layout if available.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="cursor-pointer bg-white border border-[#74B487]/60 hover:bg-[#E8F1E9] text-[#0E382E] px-4 py-2.5 rounded-xl font-bold inline-flex items-center gap-2 transition-all shadow-2xs">
                    <Upload className="w-4 h-4 text-[#E67E22]" />
                    <span>{isUploadingComboOfferImg ? "Uploading Image..." : "Upload Offer / Combo Image"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadComboOfferImg}
                      disabled={isUploadingComboOfferImg}
                      className="hidden"
                    />
                  </label>
                  {comboOfferForm.image_url && (
                    <button
                      type="button"
                      onClick={() => setComboOfferForm({ ...comboOfferForm, image_url: "" })}
                      className="px-3 py-2.5 bg-white border border-rose-200 text-rose-700 hover:bg-rose-50 rounded-xl font-bold"
                    >
                      Clear Image
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  placeholder="Or paste image URL (/uploads/...)"
                  value={comboOfferForm.image_url}
                  onChange={(e) => setComboOfferForm({ ...comboOfferForm, image_url: e.target.value })}
                  className="w-full bg-white border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-mono text-[11px]"
                />
                {comboOfferForm.image_url && (
                  <div className="rounded-xl overflow-hidden border border-[#74B487]/40 bg-white h-44 flex items-center justify-center p-2">
                    <img
                      src={resolveComboImage(comboOfferForm.image_url)}
                      alt="Combo Offer Preview"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">Savings Badge</label>
                  <input
                    type="text"
                    placeholder="e.g. SAVE ₹160"
                    value={comboOfferForm.savings_text}
                    onChange={(e) => setComboOfferForm({ ...comboOfferForm, savings_text: e.target.value })}
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">Original MRP (₹)</label>
                  <input
                    type="number"
                    min={0}
                    value={comboOfferForm.original_price}
                    onChange={(e) => setComboOfferForm({ ...comboOfferForm, original_price: Number(e.target.value) || 0 })}
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">Offer Price (₹) *</label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={comboOfferForm.offer_price}
                    onChange={(e) => setComboOfferForm({ ...comboOfferForm, offer_price: Number(e.target.value) || 0 })}
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">Bottom Pack Label</label>
                  <input
                    type="text"
                    placeholder="e.g. 500g Value Twin Pack"
                    value={comboOfferForm.pack_tag}
                    onChange={(e) => setComboOfferForm({ ...comboOfferForm, pack_tag: e.target.value })}
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-semibold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">Button Link</label>
                  <input
                    type="text"
                    placeholder="/product/..."
                    value={comboOfferForm.cta_link}
                    onChange={(e) => setComboOfferForm({ ...comboOfferForm, cta_link: e.target.value })}
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#0E382E] uppercase mb-1">Combo Description</label>
                <textarea
                  rows={2}
                  value={comboOfferForm.description}
                  onChange={(e) => setComboOfferForm({ ...comboOfferForm, description: e.target.value })}
                  className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-[#0E382E] uppercase mb-1">Bullet Highlights (1 per line)</label>
                <textarea
                  rows={3}
                  value={comboOfferForm.featuresText}
                  onChange={(e) => setComboOfferForm({ ...comboOfferForm, featuresText: e.target.value })}
                  className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-semibold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">Display Order</label>
                  <input
                    type="number"
                    min={1}
                    value={comboOfferForm.display_order}
                    onChange={(e) => setComboOfferForm({ ...comboOfferForm, display_order: Number(e.target.value) || 1 })}
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-bold"
                  />
                </div>
                <label className="flex items-center gap-2 cursor-pointer font-bold text-[#0E382E] pt-4">
                  <input
                    type="checkbox"
                    checked={comboOfferForm.is_active}
                    onChange={(e) => setComboOfferForm({ ...comboOfferForm, is_active: e.target.checked })}
                    className="w-4 h-4 accent-[#0E382E]"
                  />
                  <span>Active on /combos Page</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#74B487]/20">
                <button
                  type="button"
                  onClick={() => setIsComboOfferModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-stone-300 text-stone-700 font-bold hover:bg-stone-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingComboOffer || isUploadingComboOfferImg}
                  className="px-6 py-2.5 rounded-xl bg-[#0E382E] hover:bg-[#E67E22] text-white font-black uppercase tracking-wider shadow-md inline-flex items-center gap-2 disabled:opacity-50"
                >
                  {isSavingComboOffer ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" /> Save Combo / Offer
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit Upcoming Product Banner Modal */}
      {isUpcomingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto animate-fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 border border-[#74B487]/40 shadow-2xl space-y-6 my-8 max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex justify-between items-center border-b border-[#74B487]/20 pb-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#E67E22] bg-[#E67E22]/15 px-2.5 py-0.5 rounded-full">
                  {editingUpcomingBanner ? "Edit Existing Banner" : "Create New Banner"}
                </span>
                <h3 className="text-xl font-extrabold text-[#0E382E] mt-1">
                  {editingUpcomingBanner ? "Edit Upcoming Product Banner" : "Add Upcoming Product Banner"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsUpcomingModalOpen(false)}
                className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveUpcomingBanner} className="space-y-4 text-xs">
              {/* Title */}
              <div>
                <label className="block font-bold text-[#0E382E] uppercase mb-1">
                  Banner Title / Product Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dragon Berry Blast Fruit Drink Powder"
                  value={upcomingForm.title}
                  onChange={(e) => setUpcomingForm({ ...upcomingForm, title: e.target.value })}
                  className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold focus:outline-none focus:border-[#0E382E]"
                />
                <span className="text-[10px] text-stone-500">Used for banner identification and accessibility</span>
              </div>

              {/* Banner Creative Upload & URL (Supports Images and Videos) */}
              <div className="space-y-3 p-4 bg-[#E8F1E9]/40 rounded-2xl border border-[#74B487]/40">
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase">
                    Showcase Creative (Image or Video) *
                  </label>
                  <p className="text-[10.5px] text-stone-500 font-medium mt-0.5">
                    Recommended: <strong>1920 × 960 px (2:1 Widescreen Ratio)</strong>. Supports <strong>JPG, PNG, WebP, and MP4/WebM teaser videos</strong>. Fills the full container on the home page.
                  </p>
                </div>

                {/* Upload from device */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <label className="flex-1 cursor-pointer bg-white border border-[#74B487]/60 hover:bg-[#E8F1E9] text-[#0E382E] px-4 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-2xs">
                    <Upload className="w-4 h-4 text-[#E67E22]" />
                    <span>{isUploadingUpcomingImg ? "Uploading Creative..." : "Upload Photo or Video from Laptop / Mobile"}</span>
                    <input
                      type="file"
                      accept="image/*,video/mp4,video/webm,video/quicktime"
                      onChange={handleUpcomingImageUpload}
                      disabled={isUploadingUpcomingImg}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Fallback image / video URL input */}
                <div>
                  <label className="block text-[11px] font-bold text-[#1F684B] uppercase mb-1">
                    Or Enter Image / Video URL
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="/banners/dragon-berry-blast-upcoming.jpg or /uploads/video.mp4"
                    value={upcomingForm.image_url}
                    onChange={(e) => setUpcomingForm({ ...upcomingForm, image_url: e.target.value })}
                    className="w-full bg-white border border-[#74B487]/40 rounded-xl p-2.5 text-[#0E382E] font-semibold focus:outline-none focus:border-[#0E382E]"
                  />
                </div>

                {/* Preview Box (Supports Image & Video) */}
                {upcomingForm.image_url && (
                  <div className="pt-2">
                    <p className="text-[10px] font-bold text-[#1F684B] uppercase mb-1">
                      Full-Size Banner Preview (2:1 Aspect Ratio):
                    </p>
                    <div className="relative w-full aspect-[2/1] rounded-2xl overflow-hidden bg-stone-900 border border-[#74B487]/50 shadow-inner">
                      {/\.(mp4|webm|ogg|mov)($|\?)/i.test(upcomingForm.image_url) || upcomingForm.image_url.startsWith("data:video") ? (
                        <video
                          src={upcomingForm.image_url}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={upcomingForm.image_url}
                          alt="Upcoming Banner Preview"
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src = "/banners/dragon-berry-blast-upcoming.jpg";
                          }}
                        />
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Click Destination Link & Display Order in 2-column grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">
                    Banner Click Destination Link
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. /contact or WhatsApp link"
                    value={upcomingForm.cta_link}
                    onChange={(e) => setUpcomingForm({ ...upcomingForm, cta_link: e.target.value })}
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold focus:outline-none focus:border-[#0E382E]"
                  />
                  <span className="text-[10px] text-stone-500">Where customers go when they tap the banner</span>
                </div>

                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">
                    Display Order (Slide #)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={upcomingForm.display_order}
                    onChange={(e) => setUpcomingForm({ ...upcomingForm, display_order: parseInt(e.target.value) || 0 })}
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold focus:outline-none focus:border-[#0E382E]"
                  />
                  <span className="text-[10px] text-stone-500">Lower numbers appear first (e.g. 1, 2, 3)</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-[#74B487]/20">
                <button
                  type="button"
                  onClick={() => setIsUpcomingModalOpen(false)}
                  className="w-1/2 bg-stone-100 hover:bg-stone-200 text-stone-700 py-3 rounded-xl font-bold uppercase transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSavingUpcomingBanner}
                  className="w-1/2 bg-[#0E382E] hover:bg-[#E67E22] text-white py-3 rounded-xl font-bold uppercase transition-colors shadow-md inline-flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSavingUpcomingBanner ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                    </>
                  ) : editingUpcomingBanner ? (
                    "Save Changes"
                  ) : (
                    "Create Banner"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Coupon Modal Dialog */}
      {isCouponModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-xl bg-white rounded-3xl p-6 sm:p-8 border border-[#74B487]/40 shadow-2xl space-y-6 my-8 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex justify-between items-center border-b border-[#74B487]/20 pb-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#E67E22] bg-[#E67E22]/15 px-2.5 py-0.5 rounded-full">
                  {editingCoupon ? "Edit Existing Coupon" : "Create New Coupon"}
                </span>
                <h3 className="text-xl font-extrabold text-[#0E382E] mt-1">
                  {editingCoupon ? `Edit Coupon: ${editingCoupon.code}` : "Create Promotional Coupon"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCouponModalOpen(false)}
                className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCoupon} className="space-y-4 text-xs">
              {/* Coupon Code */}
              <div>
                <label className="block font-bold text-[#0E382E] uppercase mb-1">
                  Coupon Code * <span className="text-stone-400 font-normal lowercase">(customers will enter this)</span>
                </label>
                <div className="relative">
                  <Ticket className="w-4 h-4 text-[#E67E22] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. SUMMER25, FESTIVE50, DUSTFREE"
                    value={couponForm.code}
                    onChange={(e) =>
                      setCouponForm({
                        ...couponForm,
                        code: e.target.value.toUpperCase().replace(/\s+/g, ""),
                      })
                    }
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl py-3 pl-10 pr-3 text-[#0E382E] font-mono font-black text-sm uppercase tracking-wider focus:outline-none focus:border-[#0E382E]"
                  />
                </div>
              </div>

              {/* Discount Type & Value */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">
                    Discount Type *
                  </label>
                  <select
                    value={couponForm.discountType}
                    onChange={(e) =>
                      setCouponForm({
                        ...couponForm,
                        discountType: e.target.value as "percentage" | "fixed",
                      })
                    }
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-bold focus:outline-none focus:border-[#0E382E]"
                  >
                    <option value="percentage">Percentage Discount (% OFF)</option>
                    <option value="fixed">Flat Amount Discount (₹ OFF)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">
                    Discount Value * ({couponForm.discountType === "percentage" ? "%" : "₹"})
                  </label>
                  <input
                    type="number"
                    min="1"
                    max={couponForm.discountType === "percentage" ? 100 : 10000}
                    required
                    value={couponForm.discountValue}
                    onChange={(e) =>
                      setCouponForm({
                        ...couponForm,
                        discountValue: Math.max(1, parseInt(e.target.value) || 0),
                      })
                    }
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-extrabold focus:outline-none focus:border-[#0E382E]"
                  />
                </div>
              </div>

              {/* Min Order & Max Discount */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">
                    Minimum Order Amount (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    placeholder="0 for no minimum"
                    value={couponForm.minOrderAmount}
                    onChange={(e) =>
                      setCouponForm({
                        ...couponForm,
                        minOrderAmount: Math.max(0, parseInt(e.target.value) || 0),
                      })
                    }
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold focus:outline-none focus:border-[#0E382E]"
                  />
                  <span className="text-[10px] text-stone-500">Order must meet this subtotal</span>
                </div>

                <div>
                  <label className="block font-bold text-[#0E382E] uppercase mb-1">
                    Max Discount Cap (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Optional max cap (e.g. 200)"
                    value={couponForm.maxDiscount}
                    onChange={(e) =>
                      setCouponForm({
                        ...couponForm,
                        maxDiscount: e.target.value,
                      })
                    }
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold focus:outline-none focus:border-[#0E382E]"
                  />
                  <span className="text-[10px] text-stone-500">Cap max ₹ off on large orders</span>
                </div>
              </div>

              {/* Expiry Date */}
              <div>
                <label className="block font-bold text-[#0E382E] uppercase mb-1">
                  Expiry Date <span className="text-stone-400 font-normal lowercase">(optional)</span>
                </label>
                <input
                  type="date"
                  value={couponForm.expiryDate}
                  onChange={(e) =>
                    setCouponForm({
                      ...couponForm,
                      expiryDate: e.target.value,
                    })
                  }
                  className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold focus:outline-none focus:border-[#0E382E]"
                />
                <span className="text-[10px] text-stone-500">Leave blank if this coupon should never expire</span>
              </div>

              {/* Offer Description / Banner Note */}
              <div>
                <label className="block font-bold text-[#0E382E] uppercase mb-1">
                  Offer Description / Note
                </label>
                <input
                  type="text"
                  placeholder="e.g. 15% OFF across all wellness blends & laddoos"
                  value={couponForm.description}
                  onChange={(e) =>
                    setCouponForm({
                      ...couponForm,
                      description: e.target.value,
                    })
                  }
                  className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-semibold focus:outline-none focus:border-[#0E382E]"
                />
                <span className="text-[10px] text-stone-500">Visible to customer in checkout offers drawer</span>
              </div>

              {/* Active Toggle */}
              <label className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F6F5F0] border border-[#74B487]/30 cursor-pointer hover:bg-[#E8F1E9]/50 transition-colors">
                <input
                  type="checkbox"
                  checked={couponForm.isActive}
                  onChange={(e) =>
                    setCouponForm({
                      ...couponForm,
                      isActive: e.target.checked,
                    })
                  }
                  className="w-4 h-4 accent-[#0E382E] rounded cursor-pointer"
                />
                <div>
                  <p className="font-extrabold text-[#0E382E]">Activate coupon code immediately</p>
                  <p className="text-[10px] text-stone-500">
                    When active, customers will see this offer at Checkout and can apply it directly.
                  </p>
                </div>
              </label>

              {/* Live Preview Card */}
              <div className="p-3.5 rounded-2xl bg-[#E8F1E9] border border-[#74B487]/40">
                <span className="text-[10px] font-black uppercase text-[#1F684B] tracking-wider block mb-1">
                  Preview in Checkout Available Offers:
                </span>
                <div className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-[#74B487]/30">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-stone-100 font-mono font-black text-xs text-[#0E382E] border border-stone-200">
                      {couponForm.code || "YOURCODE"}
                    </span>
                    <span className="font-extrabold text-[#E67E22] text-xs">
                      {couponForm.discountType === "percentage"
                        ? `${couponForm.discountValue}% OFF`
                        : `₹${couponForm.discountValue} FLAT OFF`}
                    </span>
                    {couponForm.minOrderAmount > 0 && (
                      <span className="text-[10px] text-stone-500 font-medium">
                        (Orders over ₹{couponForm.minOrderAmount})
                      </span>
                    )}
                  </div>
                  <span className="px-2.5 py-1 bg-[#0E382E] text-white text-[10px] font-bold rounded-lg uppercase">
                    Apply
                  </span>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex gap-3 pt-4 border-t border-[#74B487]/20">
                <button
                  type="button"
                  onClick={() => setIsCouponModalOpen(false)}
                  className="w-1/2 bg-stone-100 hover:bg-stone-200 text-stone-700 py-3 rounded-xl font-bold uppercase transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSavingCoupon}
                  className="w-1/2 bg-[#0E382E] hover:bg-[#E67E22] text-white py-3 rounded-xl font-bold uppercase transition-colors shadow-md inline-flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSavingCoupon ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                    </>
                  ) : editingCoupon ? (
                    "Save Changes"
                  ) : (
                    "Create Coupon"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Category Creation / Edit Modal */}
      {isCategoryModalOpen && (
        <div 
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsCategoryModalOpen(false);
          }}
        >
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-[#74B487]/50 shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setIsCategoryModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-stone-100 text-stone-400 hover:text-stone-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <span className="text-[10px] font-extrabold tracking-widest text-[#E67E22] uppercase">
                {editingCategory ? "EDIT CATEGORY" : "NEW CATEGORY"}
              </span>
              <h3 className="text-2xl font-black text-[#0E382E]">
                {editingCategory ? "Update Product Category" : "Add Product Category"}
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Categories group products on the website and provide storefront filtering.
              </p>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0E382E] uppercase mb-1">
                  Category Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Pure Fruit Powders"
                  value={categoryForm.name}
                  onChange={(e) => {
                    const name = e.target.value;
                    const autoSlug = name
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/(^-|-$)/g, "");
                    setCategoryForm({
                      ...categoryForm,
                      name,
                      slug: editingCategory ? categoryForm.slug : autoSlug,
                    });
                  }}
                  className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-bold focus:outline-none focus:border-[#0E382E]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0E382E] uppercase mb-1">
                  URL Slug Identifier *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. pure-fruit-powders"
                  value={categoryForm.slug}
                  onChange={(e) =>
                    setCategoryForm({
                      ...categoryForm,
                      slug: e.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9-]/g, ""),
                    })
                  }
                  className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-mono text-xs focus:outline-none focus:border-[#0E382E]"
                />
                <p className="text-[10px] text-stone-400 mt-1">
                  Used in URL filters and internally. Lowercase letters, numbers, and hyphens only.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0E382E] uppercase mb-1">
                  Description / Subtitle (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Short note describing products in this category..."
                  value={categoryForm.desc}
                  onChange={(e) =>
                    setCategoryForm({ ...categoryForm, desc: e.target.value })
                  }
                  className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] text-xs font-medium focus:outline-none focus:border-[#0E382E]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0E382E] uppercase mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={categoryForm.displayOrder}
                    onChange={(e) =>
                      setCategoryForm({
                        ...categoryForm,
                        displayOrder: parseInt(e.target.value) || 1,
                      })
                    }
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-bold focus:outline-none focus:border-[#0E382E]"
                  />
                </div>

                <div className="flex items-center pt-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={categoryForm.isActive}
                      onChange={(e) =>
                        setCategoryForm({
                          ...categoryForm,
                          isActive: e.target.checked,
                        })
                      }
                      className="w-4 h-4 accent-[#0E382E] rounded"
                    />
                    <span className="text-xs font-bold text-[#0E382E]">
                      Visible in Shop Filters
                    </span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-[#74B487]/20">
                <button
                  type="button"
                  onClick={() => setIsCategoryModalOpen(false)}
                  className="w-1/2 bg-stone-100 hover:bg-stone-200 text-stone-700 py-3 rounded-xl font-bold uppercase text-xs transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingCategory}
                  className="w-1/2 bg-[#0E382E] hover:bg-[#E67E22] text-white py-3 rounded-xl font-bold uppercase text-xs transition-colors shadow-md inline-flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSavingCategory ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                    </>
                  ) : editingCategory ? (
                    "Save Changes"
                  ) : (
                    "Create Category"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Package Variant Creation / Edit Modal */}
      {isVariantModalOpen && (
        <div 
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsVariantModalOpen(false);
          }}
        >
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-[#74B487]/50 shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setIsVariantModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-stone-100 text-stone-400 hover:text-stone-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <span className="text-[10px] font-extrabold tracking-widest text-[#E67E22] uppercase">
                {editingVariant ? "EDIT PACKAGE VARIANT" : "NEW PACKAGE VARIANT"}
              </span>
              <h3 className="text-2xl font-black text-[#0E382E]">
                {editingVariant ? "Update Package Variant" : "Add Package Variant"}
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Define standard packaging sizes and serving descriptions.
              </p>
            </div>

            <form onSubmit={handleSaveVariant} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0E382E] uppercase mb-1">
                  Variant Pack Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 200g Standard Pouch or 500g Value Pack"
                  value={variantForm.name}
                  onChange={(e) =>
                    setVariantForm({ ...variantForm, name: e.target.value })
                  }
                  className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-bold focus:outline-none focus:border-[#0E382E]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0E382E] uppercase mb-1">
                  Servings / Usage Subtitle (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Makes 20 Daily Servings or 10 Refreshment Drinks"
                  value={variantForm.subtitle}
                  onChange={(e) =>
                    setVariantForm({ ...variantForm, subtitle: e.target.value })
                  }
                  className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] text-xs font-medium focus:outline-none focus:border-[#0E382E]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0E382E] uppercase mb-1">
                    Standard Price (₹) (Optional)
                  </label>
                  <input
                    type="number"
                    min="0"
                    placeholder="e.g. 299"
                    value={variantForm.price}
                    onChange={(e) =>
                      setVariantForm({ ...variantForm, price: e.target.value })
                    }
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-bold focus:outline-none focus:border-[#0E382E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0E382E] uppercase mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={variantForm.displayOrder}
                    onChange={(e) =>
                      setVariantForm({
                        ...variantForm,
                        displayOrder: parseInt(e.target.value) || 1,
                      })
                    }
                    className="w-full bg-[#F6F5F0] border border-[#74B487]/40 rounded-xl p-3 text-[#0E382E] font-bold focus:outline-none focus:border-[#0E382E]"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-[#74B487]/20">
                <button
                  type="button"
                  onClick={() => setIsVariantModalOpen(false)}
                  className="w-1/2 bg-stone-100 hover:bg-stone-200 text-stone-700 py-3 rounded-xl font-bold uppercase text-xs transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingVariant}
                  className="w-1/2 bg-[#0E382E] hover:bg-[#E67E22] text-white py-3 rounded-xl font-bold uppercase text-xs transition-colors shadow-md inline-flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSavingVariant ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                    </>
                  ) : editingVariant ? (
                    "Save Changes"
                  ) : (
                    "Create Variant"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
