import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, Eye, Heart, Search, ArrowUpRight, Zap } from "lucide-react";
import { Product } from "@/lib/data";
import { useCartStore } from "@/lib/cart-store";
import { useProductsStore } from "@/lib/products-store";
import { useCategoriesStore } from "@/lib/categories-store";

export const Shop: React.FC = () => {
  const navigate = useNavigate();
  const { products, fetchProducts } = useProductsStore();
  const { categories, fetchCategories } = useCategoriesStore();

  useEffect(() => {
    fetchProducts();
    fetchCategories(false);
  }, [fetchProducts, fetchCategories]);

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const { addToCart, toggleWishlist, isInWishlist } =
    useCartStore();

  const handleBuyNow = (product: Product) => {
    addToCart(product, 1);
    navigate("/checkout");
  };

  const filtered = products
    .filter((p) => {
      if (selectedCategory !== "all" && p.category !== selectedCategory) {
        return false;
      }
      if (
        searchQuery &&
        !p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !(p.subtitle || p.pitch || "").toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      return 0;
    });

  return (
    <div className="pt-32 pb-24 px-4 sm:px-8 md:px-12 lg:px-16 w-full min-h-screen bg-[#F6F5F0] text-[#0E382E]">
      {/* Header */}
      <div className="mb-10 space-y-3">
        <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#E67E22]">
          DUST CATALOGUE
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-[#0E382E]">
          Shop All Creations
        </h1>
        <p className="text-[#1F684B] text-sm max-w-xl font-normal">
          Explore our range of Wholesome Laddoo Premix, nutritious laddoo mixes, and heritage wellness creations — Choice of Motherland.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 bg-[#E8F1E9] p-4 rounded-2xl border border-[#74B487]/40 mb-10 shadow-xs">
        {/* Categories */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-colors ${
              selectedCategory === "all"
                ? "bg-[#E67E22] text-white shadow-xs"
                : "bg-white text-[#0E382E] hover:bg-[#74B487]/20 border border-[#74B487]/40"
            }`}
          >
            All Products ({products.length})
          </button>
          {categories
            .filter((c) => c.isActive !== false)
            .map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-colors ${
                  selectedCategory === cat.slug
                    ? "bg-[#E67E22] text-white shadow-xs"
                    : "bg-white text-[#0E382E] hover:bg-[#74B487]/20 border border-[#74B487]/40"
                }`}
              >
                {cat.name}
              </button>
            ))}
        </div>

        {/* Right Search & Sort */}
        <div className="flex items-center gap-3">
          {/* Search Box */}
          <div className="relative flex-1 md:w-56">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#E67E22]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="w-full bg-white text-xs text-[#0E382E] pl-9 pr-3 py-2 rounded-xl border border-[#74B487]/40 focus:border-[#E67E22] outline-none font-medium"
            />
          </div>

          {/* Sort Select */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white text-xs text-[#0E382E] px-3 py-2 rounded-xl border border-[#74B487]/40 outline-none focus:border-[#E67E22] font-bold"
          >
            <option value="featured">Featured Sort</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
        {filtered.map((product) => {
          const inWishlist = isInWishlist(product.id);
          const mainImg = product.images[0]?.src || product.storyImage;

          return (
            <div
              key={product.id}
              className="group bg-white rounded-2xl border border-[#74B487]/40 overflow-hidden hover:border-[#E67E22] transition-all flex flex-col justify-between shadow-xs hover:shadow-lg"
            >
              {/* Product Visual */}
              <div className="relative h-40 sm:h-48 lg:h-52 bg-white p-3 sm:p-4 flex items-center justify-center overflow-hidden border-b border-[#74B487]/25">
                <Link to={`/product/${product.slug}`} className="w-full h-full flex items-center justify-center">
                  <img
                    src={mainImg}
                    alt={product.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (product.storyImage && target.src !== product.storyImage) {
                        target.src = product.storyImage;
                      } else {
                        target.src = "/logo.png";
                      }
                    }}
                  />
                </Link>

                {product.stock !== undefined && product.stock <= 0 && (
                  <span className="absolute top-2 left-2 bg-red-600 text-white font-black text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                    Sold Out
                  </span>
                )}

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`absolute top-2 right-2 p-1.5 sm:p-2 rounded-full backdrop-blur border transition-colors shadow-xs ${
                    inWishlist
                      ? "bg-red-50 border-red-200 text-red-500"
                      : "bg-white/95 border-[#74B487]/40 text-[#0E382E] hover:text-[#E67E22]"
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className="w-3.5 h-3.5 fill-current" />
                </button>
              </div>

              {/* Details */}
              <div className="p-3 sm:p-4 flex flex-col justify-between flex-1 space-y-2.5">
                <div>
                  <span className="text-[9px] sm:text-[10px] uppercase font-extrabold tracking-wider text-[#E67E22] block truncate">
                    {product.categoryLabel}
                  </span>
                  <Link
                    to={`/product/${product.slug}`}
                    className="block hover:text-[#E67E22] transition-colors mt-0.5"
                  >
                    <h3 className="text-xs sm:text-sm md:text-base font-extrabold text-[#0E382E] leading-snug line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-[10px] sm:text-[11px] text-[#1F684B] italic mt-0.5 font-semibold line-clamp-1">
                    {product.subtitle || product.pitch}
                  </p>
                </div>

                <div className="flex justify-between items-baseline pt-1">
                  <span className="text-[10px] sm:text-xs text-stone-500 font-medium">
                    {product.netWeight}
                  </span>
                  <span className="text-sm sm:text-lg font-extrabold text-[#0E382E]">
                    {product.priceDisplay}
                  </span>
                </div>

                {product.stock !== undefined && product.stock <= 0 ? (
                  <div className="pt-1 flex items-center gap-1.5">
                    <button
                      disabled
                      className="flex-1 py-2 bg-stone-200 text-stone-500 font-extrabold text-[10px] sm:text-[11px] uppercase tracking-wider rounded-lg flex items-center justify-center gap-1 cursor-not-allowed border border-stone-300"
                    >
                      Out of Stock
                    </button>
                    <Link
                      to={`/product/${product.slug}`}
                      className="hidden sm:inline-flex p-2 bg-[#F6F5F0] border border-[#74B487]/40 text-[#0E382E] hover:text-[#E67E22] hover:border-[#E67E22] rounded-lg transition-colors"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ) : (
                  <div className="pt-1 flex items-center gap-1.5">
                    <button
                      onClick={() => addToCart(product)}
                      className="flex-1 py-2 btn-dust-orange text-white font-extrabold text-[10px] sm:text-[11px] uppercase tracking-wider rounded-lg flex items-center justify-center gap-1 shadow-xs cursor-pointer"
                    >
                      <ShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Add
                    </button>
                    <button
                      onClick={() => handleBuyNow(product)}
                      data-cursor="BUY"
                      className="flex-1 py-2 bg-[#0E382E] hover:bg-[#1F684B] text-white font-extrabold text-[10px] sm:text-[11px] uppercase tracking-wider rounded-lg transition-colors shadow-xs flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Zap className="w-3 h-3 text-[#E67E22]" /> Buy
                    </button>
                    <Link
                      to={`/product/${product.slug}`}
                      className="hidden sm:inline-flex p-2 bg-[#F6F5F0] border border-[#74B487]/40 text-[#0E382E] hover:text-[#E67E22] hover:border-[#E67E22] rounded-lg transition-colors"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
