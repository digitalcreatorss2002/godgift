import React, { useState } from 'react';
import { 
  Building2, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  Phone,
  Mail,
  User,
  ShieldCheck,
  Award,
  Truck,
  Loader2
} from 'lucide-react';
import { LotusJaaliPatternBackground } from './BackgroundIllustrations';
import { submitCorporateQuote } from '../../services/api';

export default function B2BEnquirySection() {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    quantity: '50-100',
    budget: '1000-2500',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    const payload = {
      full_name: formData.fullName,
      company_name: formData.companyName,
      email: formData.email,
      phone: formData.phone,
      quantity: formData.quantity,
      budget: formData.budget,
      notes: formData.notes
    };

    try {
      const res = await submitCorporateQuote(payload);
      if (res && res.status === 'success') {
        setSubmitted(true);
      } else {
        setErrorMessage(res?.message || 'Failed to submit quote request. Please try again.');
      }
    } catch (err) {
      setErrorMessage('Network error while connecting to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="corporate-gifting" className="py-14 sm:py-20 bg-transparent border-t border-[#EADBCA]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Corporate Gifting Container */}
        <div className="bg-white rounded-3xl border border-amber-200/80 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-5">
          
          {/* Left Bright Info Panel */}
          <div className="lg:col-span-2 bg-gradient-to-br from-[#FFF9EB] via-[#FFECC7] to-[#FAD89B] text-stone-900 p-8 sm:p-12 space-y-8 flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-amber-200">
            <LotusJaaliPatternBackground className="text-amber-600/15" />

            <div className="relative z-10 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-800 bg-white/80 px-3 py-1 rounded-full border border-amber-300/70">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>Corporate Gifting &amp; Bulk Orders</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif font-bold leading-snug text-stone-900">
                Request Corporate Gifting Quote &amp; Sample Kit
              </h2>

              <p className="text-xs text-stone-700 leading-relaxed font-serif italic">
                Get custom wholesale tier pricing, company logo laser printing, and 100% GST input credit invoicing. Our corporate relationship manager responds within 1 working day.
              </p>

              <div className="space-y-4 pt-4 border-t border-amber-300/60 text-xs text-stone-800">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold shrink-0 shadow-xs">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-amber-900/70 font-bold uppercase tracking-wider block">Corporate Helpline</span>
                    <a href="tel:+919211672167" className="font-bold text-stone-900 text-sm hover:text-amber-700 transition-colors">+91 92116 72167</a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold shrink-0 shadow-xs">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-amber-900/70 font-bold uppercase tracking-wider block">Corporate Email Desk</span>
                    <a href="mailto:godgiftarts1@gmail.com" className="font-bold text-stone-900 text-sm hover:text-amber-700 transition-colors">godgiftarts1@gmail.com</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Benefits Badges */}
            <div className="relative z-10 pt-6 border-t border-amber-300/60 flex flex-wrap gap-2 text-[10px] font-bold text-amber-950">
              <span className="bg-white/90 px-2.5 py-1 rounded-full border border-amber-300 shadow-2xs">✓ 100% GST Invoice</span>
              <span className="bg-white/90 px-2.5 py-1 rounded-full border border-amber-300 shadow-2xs">✓ Custom Logo Printing</span>
              <span className="bg-white/90 px-2.5 py-1 rounded-full border border-amber-300 shadow-2xs">✓ Pan-India Delivery</span>
            </div>
          </div>

          {/* Right Interactive Form */}
          <div className="lg:col-span-3 p-8 sm:p-12">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-stone-900">Corporate Gifting Inquiry Received!</h3>
                <p className="text-xs text-stone-600 max-w-md">
                  Thank you <strong>{formData.fullName}</strong>. Our corporate manager will contact you at <strong>{formData.phone}</strong> shortly with wholesale pricing & GST quotation.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-stone-900 hover:bg-amber-900 text-white text-xs font-bold rounded-full transition-colors cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 text-xs font-medium">
                <div>
                  <h3 className="text-xl font-serif font-bold text-stone-900">Corporate Gifting Bulk Enquiry Form</h3>
                  <p className="text-stone-500 text-xs">Fill in your requirements below for instant wholesale catalog & quote</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-stone-700 block uppercase tracking-wider text-[10px]">Your Full Name *</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        required
                        placeholder="Shashwat Mishra"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full pl-9 pr-4 py-2.5 bg-stone-50 rounded-xl border border-stone-200 outline-none focus:border-amber-800 text-xs font-semibold text-stone-900"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-stone-700 block uppercase tracking-wider text-[10px]">Company / Business Name *</label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        required
                        placeholder="Acme Enterprises"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        className="w-full pl-9 pr-4 py-2.5 bg-stone-50 rounded-xl border border-stone-200 outline-none focus:border-amber-800 text-xs font-semibold text-stone-900"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-stone-700 block uppercase tracking-wider text-[10px]">Work Email Address *</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                      <input
                        type="email"
                        required
                        placeholder="shashwat@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full pl-9 pr-4 py-2.5 bg-stone-50 rounded-xl border border-stone-200 outline-none focus:border-amber-800 text-xs font-semibold text-stone-900"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-stone-700 block uppercase tracking-wider text-[10px]">Mobile / WhatsApp Number *</label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full pl-9 pr-4 py-2.5 bg-stone-50 rounded-xl border border-stone-200 outline-none focus:border-amber-800 text-xs font-semibold text-stone-900"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-stone-700 block uppercase tracking-wider text-[10px]">Required Quantity *</label>
                    <select
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="w-full px-4 py-2.5 bg-stone-50 rounded-xl border border-stone-200 outline-none focus:border-amber-800 text-xs font-semibold text-stone-900 cursor-pointer"
                    >
                      <option value="25-50">25 to 50 Pkts</option>
                      <option value="50-100">50 to 100 Pkts</option>
                      <option value="100-250">100 to 250 Pkts</option>
                      <option value="250-500">250 to 500 Pkts</option>
                      <option value="500+">500+ Pkts (Enterprise Bulk)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-stone-700 block uppercase tracking-wider text-[10px]">Target Budget per Item / Pkt (₹)</label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-2.5 bg-stone-50 rounded-xl border border-stone-200 outline-none focus:border-amber-800 text-xs font-semibold text-stone-900 cursor-pointer"
                    >
                      <option value="500-1000">₹500 - ₹1,000</option>
                      <option value="1000-2500">₹1,000 - ₹2,500</option>
                      <option value="2500-5000">₹2,500 - ₹5,000</option>
                      <option value="5000+">₹5,000+ (Executive Luxury)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-stone-700 block uppercase tracking-wider text-[10px]">Product / Packaging Category</label>
                  <select
                    value={formData.category || 'all'}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2.5 bg-stone-50 rounded-xl border border-stone-200 outline-none focus:border-amber-800 text-xs font-semibold text-stone-900 cursor-pointer"
                  >
                    <option value="all">All Products / General Bulk Enquiry</option>
                    <option value="crinkle-paper">Crinkle Shredded Paper (Gift & Hamper Packaging)</option>
                    <option value="diyas">Diyas & Ghee Baati (Festive Collections)</option>
                    <option value="candles">Candles & Diffusers</option>
                    <option value="corporate-hampers">B2B Corporate Gift Hampers</option>
                    <option value="seasonal">Seasonal (Holi, Rakhi, Diwali, Christmas)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-stone-700 block uppercase tracking-wider text-[10px]">Specific Requirements / Message</label>
                  <textarea
                    rows="3"
                    placeholder="Mention custom logo engraving, crinkle shredded paper packaging, delivery dates, or specific items..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full p-4 bg-stone-50 rounded-xl border border-stone-200 outline-none focus:border-amber-800 text-xs font-medium text-stone-900"
                  />
                </div>

                {errorMessage && (
                  <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded-xl text-xs font-semibold">
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 disabled:bg-stone-400 text-white font-bold text-xs uppercase tracking-wider rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}