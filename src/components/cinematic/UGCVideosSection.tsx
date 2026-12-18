import React, { useEffect, useRef, useState } from "react";
import { Film, Volume2, VolumeX, Maximize2, X, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { useUgcVideosStore, UgcVideo, getYouTubeEmbedUrl } from "@/lib/ugc-videos-store";
import { useProductsStore } from "@/lib/products-store";

interface InlineVideoPlayerProps {
  src: string;
  poster?: string | undefined;
  isUnmuted: boolean;
  isSectionInView: boolean;
  hasEnteredView: boolean;
}

const InlineVideoPlayer: React.FC<InlineVideoPlayerProps> = ({
  src,
  poster,
  isUnmuted,
  isSectionInView,
  hasEnteredView,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (isSectionInView) {
      el.play().catch(() => {});
    } else if (!el.paused) {
      el.pause();
    }
  }, [isSectionInView]);

  return (
    <video
      ref={videoRef}
      src={hasEnteredView ? src : undefined}
      poster={poster || undefined}
      controls
      muted={!isUnmuted}
      loop
      playsInline
      preload={hasEnteredView ? "metadata" : "none"}
      className="w-full h-full object-cover"
    >
      Your browser does not support video playback.
    </video>
  );
};

interface UGCVideosSectionProps {
  currentProductSlug?: string;
  className?: string;
}

export const UGCVideosSection: React.FC<UGCVideosSectionProps> = ({
  currentProductSlug,
  className = "",
}) => {
  const { videos, fetchVideos } = useUgcVideosStore();
  const { products } = useProductsStore();
  const [activeProductFilter, setActiveProductFilter] = useState<string>(
    currentProductSlug ?? "all"
  );
  const [unmutedMap, setUnmutedMap] = useState<Record<number, boolean>>({});
  const [expandedVideo, setExpandedVideo] = useState<UgcVideo | null>(null);
  const [isSectionInView, setIsSectionInView] = useState(false);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const videoCarouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = sectionRef.current;
    if (!target || typeof IntersectionObserver === "undefined") {
      setIsSectionInView(true);
      setHasEnteredView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        setIsSectionInView(visible);
        if (visible) setHasEnteredView(true);
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [videos.length]);

  const scrollVideosNext = () => {
    if (!videoCarouselRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = videoCarouselRef.current;
    if (scrollLeft >= scrollWidth - clientWidth - 25) {
      videoCarouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      const card = videoCarouselRef.current.firstElementChild as HTMLElement;
      const scrollStep = card ? card.offsetWidth + 20 : clientWidth / 2;
      videoCarouselRef.current.scrollBy({ left: scrollStep, behavior: "smooth" });
    }
  };

  const scrollVideosPrev = () => {
    if (!videoCarouselRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = videoCarouselRef.current;
    if (scrollLeft <= 25) {
      videoCarouselRef.current.scrollTo({ left: scrollWidth, behavior: "smooth" });
    } else {
      const card = videoCarouselRef.current.firstElementChild as HTMLElement;
      const scrollStep = card ? card.offsetWidth + 20 : clientWidth / 2;
      videoCarouselRef.current.scrollBy({ left: -scrollStep, behavior: "smooth" });
    }
  };

  useEffect(() => {
    fetchVideos(false);
  }, [fetchVideos]);

  const filteredVideos = videos.filter((v) => {
    if (currentProductSlug) {
      return v.product_slug === "all" || v.product_slug === currentProductSlug || v.product_slug.includes(currentProductSlug);
    }
    if (activeProductFilter === "all") return true;
    return v.product_slug === activeProductFilter || v.product_slug.includes(activeProductFilter);
  });

  if (videos.length === 0) {
    return null;
  }

  const toggleMute = (id: number) => {
    setUnmutedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section ref={sectionRef} className={`py-16 px-4 sm:px-8 md:px-12 lg:px-16 w-full ${className}`}>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#74B487]/30">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8F1E9] border border-[#74B487]/40 text-[#0E382E] text-xs font-black uppercase tracking-wider">
              <Film className="w-3.5 h-3.5 text-[#E67E22]" />
              <span>UGC Videos • Use Cases & Product Benefits</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0E382E] tracking-tight">
              See DUST in Everyday Action
            </h2>
            <p className="text-sm text-[#1F684B] font-medium">
              Watch how to prepare, serve, and get the maximum daily health benefits from our pure clean-label range.
            </p>
          </div>

          {!currentProductSlug && videos.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <button
                type="button"
                onClick={() => setActiveProductFilter("all")}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all shrink-0 cursor-pointer ${
                  activeProductFilter === "all"
                    ? "bg-[#0E382E] text-white shadow-xs"
                    : "bg-white text-[#0E382E] hover:bg-[#E8F1E9] border border-[#74B487]/40"
                }`}
              >
                All Videos ({videos.length})
              </button>
              {products.map((prod) => {
                const count = videos.filter((v) => v.product_slug === prod.slug).length;
                if (count === 0) return null;
                return (
                  <button
                    key={prod.slug}
                    type="button"
                    onClick={() => setActiveProductFilter(prod.slug)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all shrink-0 cursor-pointer ${
                      activeProductFilter === prod.slug
                        ? "bg-[#0E382E] text-white shadow-xs"
                        : "bg-white text-[#0E382E] hover:bg-[#E8F1E9] border border-[#74B487]/40"
                    }`}
                  >
                    {prod.shortName || prod.name} ({count})
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Single-Row Horizontal Scrolling UGC Video Panel */}
        {filteredVideos.length === 0 ? (
          <div className="p-8 bg-white rounded-3xl border border-[#74B487]/30 text-center text-xs text-stone-500 font-medium">
            No UGC videos for this product filter yet.
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-stone-500 font-bold">
                Showing {filteredVideos.length} {filteredVideos.length === 1 ? "video" : "videos"} — Swipe or scroll horizontally
              </span>
              {filteredVideos.length > 1 && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={scrollVideosPrev}
                    className="w-9 h-9 rounded-full border border-[#74B487]/40 bg-white hover:bg-[#E8F1E9] text-[#0E382E] flex items-center justify-center transition-all cursor-pointer shadow-xs active:scale-95"
                    aria-label="Previous UGC videos"
                    title="Previous videos"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={scrollVideosNext}
                    className="w-9 h-9 rounded-full border border-[#74B487]/40 bg-white hover:bg-[#E8F1E9] text-[#0E382E] flex items-center justify-center transition-all cursor-pointer shadow-xs active:scale-95"
                    aria-label="Next UGC videos"
                    title="Next videos"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <div
              ref={videoCarouselRef}
              className="flex flex-nowrap items-stretch gap-4 sm:gap-5 overflow-x-auto scroll-smooth pb-3 px-1 -mx-1"
              style={{ scrollSnapType: "x mandatory" }}
            >
              {filteredVideos.map((vid) => {
                const ytEmbed = getYouTubeEmbedUrl(vid.video_url);
                const isUnmuted = Boolean(unmutedMap[vid.id]);

                return (
                  <div
                    key={vid.id}
                    style={{ scrollSnapAlign: "start" }}
                    className="w-[78vw] sm:w-[calc(50%-10px)] md:w-[calc(33.333%-14px)] lg:w-[calc(25%-15px)] shrink-0 bg-white rounded-3xl overflow-hidden border-2 border-[#74B487]/40 hover:border-[#E67E22] shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                  >
                  {/* Direct Inline Video Player */}
                  <div className="relative aspect-[4/5] bg-black overflow-hidden">
                    {ytEmbed ? (
                      hasEnteredView ? (
                        <iframe
                          src={`${ytEmbed}?autoplay=1&mute=1&loop=1`}
                          title={vid.title}
                          loading="lazy"
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <div className="w-full h-full bg-stone-900 flex items-center justify-center text-white/60 text-xs font-bold">
                          Loading Video...
                        </div>
                      )
                    ) : (
                      <InlineVideoPlayer
                        src={vid.video_url}
                        poster={vid.poster_url}
                        isUnmuted={isUnmuted}
                        isSectionInView={isSectionInView}
                        hasEnteredView={hasEnteredView}
                      />
                    )}

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="text-[10px] font-black uppercase tracking-wider text-white bg-[#E67E22] px-2.5 py-0.5 rounded-full shadow-xs truncate max-w-[160px]">
                        {vid.category_tag || "Use Case & Benefits"}
                      </span>

                      {!ytEmbed && (
                        <div className="flex items-center gap-1.5 pointer-events-auto">
                          <button
                            type="button"
                            onClick={() => toggleMute(vid.id)}
                            title={isUnmuted ? "Mute video" : "Unmute sound"}
                            className="w-8 h-8 rounded-full bg-black/60 hover:bg-[#E67E22] text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
                          >
                            {isUnmuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => setExpandedVideo(vid)}
                            title="Open large view"
                            className="w-8 h-8 rounded-full bg-black/60 hover:bg-[#0E382E] text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Clean Info Below Player (Never covers video controls) */}
                  <div className="p-4 space-y-2 bg-white flex-1 flex flex-col justify-between">
                    <div className="space-y-1">
                      <h3 className="text-sm font-extrabold text-[#0E382E] leading-snug line-clamp-2">
                        {vid.title}
                      </h3>
                      {vid.description && (
                        <p className="text-xs text-[#1F684B] line-clamp-2 leading-relaxed">
                          {vid.description}
                        </p>
                      )}
                    </div>

                    <div className="pt-2 border-t border-[#74B487]/20 flex items-center justify-between text-[10px] font-black uppercase tracking-wider text-[#E67E22]">
                      <span className="inline-flex items-center gap-1 truncate">
                        <Sparkles className="w-3 h-3 shrink-0" />
                        {vid.product_name || "DUST Superfoods"}
                      </span>
                      {vid.duration && <span className="text-stone-400">{vid.duration}</span>}
                    </div>
                  </div>
                </div>
              );
            })}
            </div>
          </div>
        )}
      </div>

      {/* Optional Large View Modal */}
      {expandedVideo && (
        <div
          onClick={() => setExpandedVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-[#0E382E] rounded-3xl overflow-hidden border border-[#74B487]/50 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setExpandedVideo(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-[#E67E22] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-video bg-black flex items-center justify-center">
              {getYouTubeEmbedUrl(expandedVideo.video_url) ? (
                <iframe
                  src={getYouTubeEmbedUrl(expandedVideo.video_url)!}
                  title={expandedVideo.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={expandedVideo.video_url}
                  poster={expandedVideo.poster_url || undefined}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain"
                >
                  Your browser does not support video playback.
                </video>
              )}
            </div>

            <div className="p-6 bg-[#0E382E] text-white space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-[#E67E22] bg-white/10 px-2.5 py-1 rounded-full">
                  {expandedVideo.category_tag || "Use Case & Benefits"}
                </span>
                <span className="text-xs text-[#74B487] font-bold">
                  {expandedVideo.product_name || "DUST Superfoods"}
                </span>
              </div>
              <h4 className="text-lg font-extrabold text-white">{expandedVideo.title}</h4>
              {expandedVideo.description && (
                <p className="text-xs text-stone-300 leading-relaxed">{expandedVideo.description}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
