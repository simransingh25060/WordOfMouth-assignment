import { Star, Shield, Truck } from 'lucide-react';
import LiveCounter from './LiveCounter';

export default function ProductHero() {
  return (
    <section className="bg-white border-b border-stone-100 texture-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="bg-stone-50 rounded-2xl p-10 aspect-square flex items-center justify-center relative group overflow-hidden">
             <span className="absolute top-5 left-5 bg-stone-900 text-white px-3 py-1 text-[10px] font-body font-bold tracking-widest uppercase z-10">Bestseller</span>
             <img 
               src="https://sitaramayurveda.com/cdn/shop/files/WhatsApp_Image_2025-10-15_at_3.38.57_PM.jpg?v=1760523460&width=1350" 
               alt="Narasimham Tablet" 
               className="w-full h-full object-cover rounded-lg group-hover:scale-[1.02] transition-transform duration-700"
             />
          </div>

          <div className="flex flex-col pt-2">
            <p className="font-body text-[11px] font-bold text-stone-400 tracking-[0.25em] uppercase mb-3">Sitaram Ayurveda</p>
            <h1 className="font-display text-5xl sm:text-6xl text-stone-900 tracking-tight leading-[1.05] mb-6">Narasimham Tablet</h1>
            
            <div className="flex items-center gap-3 mb-6">
              <div className="flex text-amber-500">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" strokeWidth={0} />)}
              </div>
              <span className="text-sm text-stone-400 font-body">4.8 · 842 reviews</span>
            </div>

            <p className="text-stone-500 mb-8 leading-relaxed font-body text-[15px]">
              A meticulously crafted Ayurvedic formulation with Bhringaraj, Khadira, and Triphala. Designed to deeply nourish hair follicles and combat premature greying naturally.
            </p>

            <div className="flex items-end gap-3 mb-10">
              <span className="font-display text-4xl text-stone-900">₹450</span>
              <span className="text-stone-400 line-through text-lg mb-1">₹550</span>
              <span className="bg-emerald-50 text-emerald-700 text-xs font-body font-bold px-2 py-0.5 rounded ml-2 tracking-wide">SAVE 18%</span>
            </div>

            <button className="w-full sm:w-auto bg-stone-900 text-white font-body font-bold text-sm tracking-widest uppercase py-4 px-12 hover:bg-stone-800 transition-colors">
              Add to Cart
            </button>

            <div className="flex gap-8 mt-10 pt-8 border-t border-stone-100">
               <div className="flex items-center gap-2 text-stone-400">
                 <Shield size={18} strokeWidth={1.5} />
                 <span className="text-xs font-body font-medium">Authentic</span>
               </div>
               <div className="flex items-center gap-2 text-stone-400">
                 <Truck size={18} strokeWidth={1.5} />
                 <span className="text-xs font-body font-medium">Free Delivery</span>
               </div>
            </div>

            <LiveCounter />
          </div>
        </div>
      </div>
    </section>
  );
}
