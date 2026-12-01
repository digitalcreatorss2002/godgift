import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles, ArrowRight } from 'lucide-react';
import { fetchProducts, getImageSrc } from '../../services/api';
import { MOCK_PRODUCTS } from '../../data/mockProducts';
import { LotusJaaliPatternBackground } from '../common/BackgroundIllustrations';

export default function HomeProductSlider({ onSelectProduct }) {
  const [slides, setSlides] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    fetchProducts().then((res) => {
      const source = Array.isArray(res) && res.length > 0 ? res : MOCK_PRODUCTS;
      // Prioritize explicitly flagged Homepage Slider products (is_slider === 1)
      const sliderSelected = source.filter((p) => Number(p.is_slider) === 1);
      if (sliderSelected.length > 0) {
        setSlides(sliderSelected);
        return;
      }
      // Fallback only if no product is checked for slider yet
      const heroSlides = source.filter(
        (p) => Number(p.is_hero) === 1 || Number(p.is_bestseller) === 1
      );
      setSlides(heroSlides.length >= 2 ? heroSlides.slice(0, 6) : source.slice(0, 6));
    });
  }, []);

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length, isPaused]);

  if (slides.length === 0) return null;

  const activeSlide = slides[currentIdx] || slides[0];

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="relative bg-[#F5EDE2] rounded-3xl border border-[#EADBCA] shadow-sm overflow-hidden">
        <LotusJaaliPatternBackground className="text-amber-900/6" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[360px] sm:min-h-[430px]">
          
          {/* Left: Soft Framed Product Image Area matching warm background */}
          <div className="lg:col-span-7 relative p-4 sm:p-6 flex items-center justify-center group">
            <div className="relative w-full h-[260px] sm:h-[360px] lg:h-[400px] rounded-2xl overflow-hidden bg-[#FAF6F0] border border-[#EADBCA]/80 shadow-xs">
              <img
                key={activeSlide.id}
                src={getImageSrc(activeSlide.image, activeSlide.name)}
                alt={activeSlide.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103 animate-fadeIn"
              />

              {activeSlide.badge && (
                <span className="absolute top-3 left-3 px-3 py-1 bg-[#FAF6F0]/95 backdrop-blur-xs text-amber-950 text-[10px] font-bold uppercase tracking-widest rounded-full shadow-xs border border-[#EADBCA]">
                  {activeSlide.badge}
                </span>
              )}

              {/* Side Prev / Next Arrows */}
              {slides.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    aria-label="Previous featured product"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#FAF6F0]/90 hover:bg-white text-stone-900 flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer border border-[#EADBCA]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    aria-label="Next featured product"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#FAF6F0]/90 hover:bg-white text-stone-900 flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer border border-[#EADBCA]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Right: Matching Heritage Cream Editorial Panel */}
          <div className="lg:col-span-5 px-6 pb-8 pt-2 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div className="space-y-4 my-auto">
              {/* Subtle Category Eyebrow */}
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-amber-900 bg-amber-900/10 px-3 py-1 rounded-full border border-amber-900/15">
                <Sparkles className="w-3 h-3 text-amber-800" />
                <span>{activeSlide.subcategory || activeSlide.category || 'Signature Creation'}</span>
              </div>

              {/* Serif Headline matching brand font */}
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight leading-tight">
                {activeSlide.name}
              </h2>

              {/* Description */}
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed line-clamp-4 font-sans">
                {activeSlide.description || 'Handcrafted with meticulous attention to detail and traditional artistry for your home temple and festive spaces.'}
              </p>

              {/* Price display */}
              <div className="flex items-baseline gap-2.5 pt-1">
                <span className="text-xl font-mono font-bold text-amber-900">
                  ₹{Number(activeSlide.price || 0).toLocaleString('en-IN')}
                </span>
                {activeSlide.original_price && Number(activeSlide.original_price) > Number(activeSlide.price) && (
                  <span className="text-xs font-mono text-stone-400 line-through">
                    ₹{Number(activeSlide.original_price).toLocaleString('en-IN')}
                  </span>
                )}
              </div>

              {/* Brand Matched CTA Button */}
              <div className="pt-2">
                <button
                  onClick={() => onSelectProduct && onSelectProduct(activeSlide)}
                  className="inline-flex items-center gap-2 px-7 py-3 bg-amber-900 hover:bg-stone-950 text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-md transition-all transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Bottom Controls: Pagination Dots + Vertical Divider + Pause/Play Toggle */}
            {slides.length > 1 && (
              <div className="pt-6 flex items-center gap-3 text-stone-600">
                <div className="flex items-center gap-2">
                  {slides.map((_, idx) => {
                    const isActive = idx === currentIdx;
                    return (
                      <button
                        key={idx}
                        onClick={() => setCurrentIdx(idx)}
                        aria-label={`View slide ${idx + 1}`}
                        className={`rounded-full transition-all cursor-pointer ${
                          isActive
                            ? 'w-6 h-2 bg-amber-900'
                            : 'w-2 h-2 bg-amber-900/25 hover:bg-amber-900/60'
                        }`}
                      />
                    );
                  })}
                </div>

                <span className="h-4 w-px bg-[#D8C7B3] mx-1" />

                <button
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? 'Play product slider' : 'Pause product slider'}
                  className="p-1.5 rounded-full hover:bg-amber-900/10 text-amber-950 transition-colors cursor-pointer"
                >
                  {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
