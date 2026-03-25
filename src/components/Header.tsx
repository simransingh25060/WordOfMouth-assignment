import { ShoppingCart, Menu } from 'lucide-react';

export default function Header() {
  return (
    <header className="w-full bg-white border-b border-stone-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="lg:hidden p-2 text-stone-600"><Menu size={22} /></button>
          <a href="#"><img src="https://sitaramayurveda.com/cdn/shop/files/Group.svg?height=96&v=1750397855" alt="Sitaram Ayurveda" className="h-12" /></a>
        </div>
        
        <nav className="hidden lg:flex gap-10 font-body text-[13px] font-medium text-stone-500 tracking-wide uppercase">
          <a href="#" className="hover:text-stone-900 transition-colors">Shop</a>
          <a href="#" className="hover:text-stone-900 transition-colors">About</a>
          <a href="#" className="hover:text-stone-900 transition-colors">Consult</a>
        </nav>

        <div className="flex items-center gap-5">
          <a href="#" className="text-stone-500 hover:text-stone-900 transition-colors relative">
            <ShoppingCart size={20} strokeWidth={1.5} />
            <span className="absolute -top-1 -right-1.5 w-4 h-4 bg-stone-900 text-white text-[9px] flex items-center justify-center rounded-full font-bold">2</span>
          </a>
        </div>
      </div>
    </header>
  );
}
