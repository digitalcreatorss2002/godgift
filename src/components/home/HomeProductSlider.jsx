import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { fetchProducts, getImageSrc } from '../../services/api';
import { MOCK_PRODUCTS } from '../../data/mockProducts';

export default function HomeProductSlider({ onSelectProduct }) {
  const [slides, setSlides] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    fetchProducts().then((res) => {
      const source = Array.isArray(res) && res.length > 0 ? res : MOCK_PRODUCTS;
      const sliderSelected = source.filter((p) => Number(p.is_slider) === 1);
      if (sliderSelected.length > 0) {
        setSlides(sliderSelected);
        return;
      }
      const heroSlides = source.filter(
        (p) => Number(p.is_hero) === 1 || Number(p.is_bestseller) === 1
      );
      const selected = heroSlides.length >= 2 ? heroSlides.slice(0, 6) : source.slice(0, 6);
      setSlides(selected);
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
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="bg-[#FAF6F0] border border-[#EADBCA]/80 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[380px] sm:min-h-[450px]">
          
          {/* Left: Clean Full-Bleed Product Photography (~60% width) */}
          <div className="lg:col-span-7 relative bg-[#FAF6F0] min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] overflow-hidden group">
            <img
              key={activeSlide.id}
              src={getImageSrc(activeSlide.image, activeSlide.name)}
              alt={activeSlide.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103 animate-fadeIn"
            />

            {activeSlide.badge && (
              <span className="absolute top-4 left-4 px-3 py-1 bg-[#FAF6F0]/95 backdrop-blur-xs text-stone-900 text-[10px] font-bold uppercase tracking-widest shadow-xs border border-[#EADBCA]">
                {activeSlide.badge}
              </span>
            )}

            {/* Subtle Side Prev / Next Arrows */}
            {slides.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  aria-label="Previous featured product"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-stone-900 flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next featured product"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-stone-900 flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {/* Right: Editorial Panel matching Site Background (#FAF6F0) */}
          <div className="lg:col-span-5 bg-[#FAF6F0] p-8 sm:p-12 lg:p-14 flex flex-col justify-between relative">
            <div className="space-y-4 my-auto">
              {/* Subtle Category / Subcategory Eyebrow */}
              <span className="text-xs font-medium text-stone-500 tracking-wide block capitalize">
                {activeSlide.subcategory || activeSlide.category || 'Signature Creation'}
              </span>

              {/* Large Clean Title */}
              <h2 className="text-2xl sm:text-4xl font-sans font-normal text-stone-900 tracking-tight leading-tight">
                {activeSlide.name}
              </h2>

              {/* Description */}
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed line-clamp-4 font-sans">
                {activeSlide.description || 'Handcrafted with meticulous attention to detail and traditional artistry for your home temple and festive spaces.'}
              </p>

              {/* Price display */}
              <div className="flex items-baseline gap-2.5 pt-1">
                <span className="text-lg font-mono font-bold text-stone-900">
                  ₹{Number(activeSlide.price || 0).toLocaleString('en-IN')}
                </span>
                {activeSlide.original_price && Number(activeSlide.original_price) > Number(activeSlide.price) && (
                  <span className="text-xs font-mono text-stone-400 line-through">
                    ₹{Number(activeSlide.original_price).toLocaleString('en-IN')}
                  </span>
                )}
              </div>

              {/* Clean Sharp Solid Button */}
              <div className="pt-3">
                <button
                  onClick={() => onSelectProduct && onSelectProduct(activeSlide)}
                  className="inline-flex items-center justify-center px-8 py-3.5 bg-stone-950 hover:bg-amber-900 text-white text-[11px] font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer"
                >
                  SHOP NOW
                </button>
              </div>
            </div>

            {/* Bottom Controls: Pagination Dots + Vertical Divider + Pause/Play Toggle */}
            {slides.length > 1 && (
              <div className="pt-8 flex items-center gap-3 text-stone-600">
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
                            ? 'w-2.5 h-2.5 bg-stone-900'
                            : 'w-2 h-2 border border-stone-400 bg-transparent hover:border-stone-800'
                        }`}
                      />
                    );
                  })}
                </div>

                <span className="h-4 w-px bg-stone-300 mx-1" />

                <button
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? 'Play product slider' : 'Pause product slider'}
                  className="p-1 text-stone-600 hover:text-stone-950 transition-colors cursor-pointer"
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
