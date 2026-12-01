import React, { useState, useEffect } from 'react';
import { 
  Gift, 
  Building2, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Truck, 
  Award, 
  FileText, 
  Package
} from 'lucide-react';
import { LotusJaaliPatternBackground, DecorativeWavyDivider, DiyaIllustration } from '../components/common/BackgroundIllustrations';
import PageLoader from '../components/common/PageLoader';
import { fetchCorporateCombos, getImageSrc } from '../services/api';

export default function CorporateGiftingPage({ onNavigate, onAddToCart, onSelectProduct }) {
  const [loading, setLoading] = useState(true);
  const [corporateHampers, setCorporateHampers] = useState([]);

  useEffect(() => {
    fetchCorporateCombos()
      .then((res) => {
        if (Array.isArray(res)) {
          setCorporateHampers(res);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleEnquireCombo = (hamper) => {
    const enquiryEl = document.getElementById('b2b-enquiry');
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (loading) {
    return <PageLoader text="Loading bespoke corporate combos showcase..." />;
  }

  return (
    <div className="min-h-screen bg-brand-bg pb-12">
      
      {/* Museum Style Corporate Hero Banner Header */}
      <div className="relative bg-[#FAF6F0] py-16 sm:py-24 border-b border-[#EADBCA] overflow-hidden">
        <LotusJaaliPatternBackground className="text-amber-900/12" />

        <div className="absolute top-1/2 right-10 -translate-y-1/2 opacity-20 pointer-events-none hidden lg:block">
          <DiyaIllustration className="w-80 h-80 text-amber-900" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <DecorativeWavyDivider className="w-48 h-4 text-amber-800/40" />

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-900/10 border border-amber-900/20 text-amber-900 text-xs font-bold uppercase tracking-widest">
            <Gift className="w-4 h-4 text-amber-800" />
            <span>Bespoke Corporate Wholesale & Bulk Orders</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-stone-900 leading-tight">
            Corporate Enquiry & <br />
            <span className="italic font-normal text-amber-900">Custom Wholesale Orders</span>
          </h1>

          <p className="text-xs sm:text-sm text-stone-600 max-w-2xl mx-auto font-serif italic leading-relaxed">
            Custom branded velvet hampers, hand-cast solid brass murtis, pure copper thali sets, and master artisan heirlooms tailored for festive Diwali, employee appreciation, & VIP client relationships.
          </p>

          {/* Quick Specs Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-3 text-xs font-bold text-stone-800">
            <div className="flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-stone-300/80 shadow-2xs">
              <Building2 className="w-4 h-4 text-amber-800" />
              <span>Company Logo Laser Printing</span>
            </div>
            <div className="flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-stone-300/80 shadow-2xs">
              <FileText className="w-4 h-4 text-amber-800" />
              <span>100% GST Compliant Invoice</span>
            </div>
            <div className="flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-stone-300/80 shadow-2xs">
              <Truck className="w-4 h-4 text-amber-800" />
              <span>Multi-Address Pan-India Delivery</span>
            </div>
          </div>

        </div>
      </div>

      {/* Main Showcase Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        
        {/* Why Corporate Choose God Gift Arts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-2xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-base font-serif font-bold text-stone-900">Custom Logo Branding</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Personalized company logo laser engraving on brass & copper items, foil embossing on velvet gift boxes, and custom greeting cards.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-2xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-base font-serif font-bold text-stone-900">GST Invoice & Bulk Rates</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              100% Tax Compliant Corporate invoicing with GST input credit support for corporate tax deductions and wholesale tier pricing.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-2xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-serif font-bold text-stone-900">Pan-India Direct Shipping</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Multi-address direct delivery to employee home addresses across 19,000+ Indian pincodes with real-time tracking portal.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-2xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-serif font-bold text-stone-900">Handcrafted Heirloom Guarantee</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Every item is handmade by skilled master artisans using virgin brass, copper, Makrana marble, or oil on canvas.
            </p>
          </div>
        </div>

        {/* Corporate Hampers & Combos Showcase (Live from Backend Admin) */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">Corporate Gifting Combos & Wholesale Hampers</h2>
            <p className="text-xs sm:text-sm text-stone-500 max-w-xl mx-auto">
              Curated gift combos and luxury hampers crafted for Diwali, New Year, client appreciation, and employee milestone celebrations.
            </p>
          </div>

          {corporateHampers.length === 0 ? (
            <div className="bg-white rounded-3xl border border-stone-200 p-12 text-center space-y-3">
              <Package className="w-10 h-10 text-amber-800 mx-auto" />
              <h3 className="font-serif font-bold text-stone-900 text-lg">Custom Corporate Combos Available</h3>
              <p className="text-xs text-stone-500 max-w-md mx-auto">
                Tell us your requirements in the corporate bulk enquiry form below and our team will curate custom combos matching your budget.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {corporateHampers.map((hamper) => {
                const comboItems = Array.isArray(hamper.combo_items_list) ? hamper.combo_items_list : [];
                return (
                  <div 
                    key={hamper.id}
                    className="bg-white rounded-3xl border border-stone-200 shadow-2xs overflow-hidden flex flex-col justify-between group hover:shadow-lg transition-all"
                  >
                    <div>
                      <div className="relative aspect-4/3 bg-stone-100 overflow-hidden">
                        <img 
                          src={getImageSrc(hamper.image, hamper.name)} 
                          alt={hamper.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                        {hamper.badge && (
                          <span className="absolute top-3 left-3 bg-stone-950 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
                            {hamper.badge}
                          </span>
                        )}
                        {hamper.min_order_qty && (
                          <span className="absolute bottom-3 right-3 bg-white/95 text-stone-900 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs border border-stone-200">
                            MOQ: {hamper.min_order_qty}+ Pkts
                          </span>
                        )}
                      </div>

                      <div className="p-5 space-y-3">
                        <div className="space-y-1.5">
                          <h3 className="font-serif font-bold text-stone-900 text-sm leading-snug line-clamp-2">{hamper.name}</h3>
                          {hamper.description && (
                            <p className="text-xs text-stone-500 line-clamp-2">{hamper.description}</p>
                          )}
                        </div>

                        {comboItems.length > 0 && (
                          <div className="bg-amber-50/70 border border-amber-200/70 rounded-2xl p-3 space-y-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900 block">Combo Includes:</span>
                            <ul className="space-y-0.5 text-[11px] text-stone-700">
                              {comboItems.slice(0, 4).map((ci, idx) => (
                                <li key={idx} className="flex items-start gap-1.5 line-clamp-1">
                                  <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                                  <span className="truncate">{ci}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="p-5 pt-3 flex items-center justify-between border-t border-stone-100 gap-2">
                      <div>
                        <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Bulk Price</span>
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-mono font-bold text-amber-900 text-sm">
                            ₹{Number(hamper.price || 0).toLocaleString('en-IN')}
                          </span>
                          {hamper.original_price && Number(hamper.original_price) > Number(hamper.price) && (
                            <span className="font-mono text-[10px] text-stone-400 line-through">
                              ₹{Number(hamper.original_price).toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button 
                          type="button"
                          onClick={() => handleEnquireCombo(hamper)}
                          className="px-3.5 py-2 bg-stone-900 hover:bg-amber-900 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                        >
                          Enquire
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
