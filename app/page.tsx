import { ShoppingBag, Search, Menu } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* 1. MINIMALIST NAVBAR */}
      <nav className="fixed top-0 w-full z-50 flex items-center justify-between px-6 py-6 backdrop-blur-md border-b border-white/5 bg-navy-900/80">
        <div className="flex items-center gap-6">
          <Menu className="text-white hover:text-brand-orange cursor-pointer transition-colors w-6 h-6" />
          <Search className="text-slate-gray hover:text-white cursor-pointer transition-colors w-5 h-5 hidden sm:block" />
        </div>
        
        {/* ALPRO Logo Area */}
        <div className="text-3xl font-black tracking-[0.2em] text-white">
          ALPRO.
        </div>
        
        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-8 text-xs font-bold tracking-[0.15em] text-slate-gray">
            <span className="hover:text-white cursor-pointer transition-colors">SHOP</span>
            <span className="hover:text-white cursor-pointer transition-colors">COLLECTIONS</span>
            <span className="hover:text-white cursor-pointer transition-colors">ABOUT</span>
          </div>
          
          {/* Cart Icon with Orange Badge */}
          <div className="relative cursor-pointer group">
            <ShoppingBag className="text-white group-hover:text-brand-orange transition-colors w-6 h-6" />
            <span className="absolute -top-2 -right-2 bg-brand-orange text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              0
            </span>
          </div>
        </div>
      </nav>

      {/* 2. MASSIVE AURUM-STYLE HERO SECTION */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 pt-40 pb-24 relative overflow-hidden">
        {/* Faint Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-orange/5 rounded-full blur-[120px] pointer-events-none"></div>

        <p className="text-brand-orange tracking-[0.3em] text-xs font-bold mb-6 uppercase z-10">
          The New Standard
        </p>
        
        <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black text-white tracking-tighter mb-8 leading-[0.85] z-10">
          CRAFTED <br /> FOR THE BOLD.
        </h1>
        
        <p className="max-w-lg text-slate-gray text-lg mb-12 leading-relaxed z-10">
          Discover the ALPRO Signature Collection. Minimalist design engineered with premium materials for the modern professional.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 z-10">
          <button className="bg-brand-orange text-white px-10 py-5 font-bold tracking-[0.2em] text-xs hover:bg-orange-600 transition-all">
            EXPLORE COLLECTION
          </button>
          <button className="border border-slate-gray text-white px-10 py-5 font-bold tracking-[0.2em] text-xs hover:border-white transition-all">
            VIEW BESTSELLERS
          </button>
        </div>
      </section>

      {/* 3. PREMIUM TICKER / MARQUEE BAR */}
      <div className="w-full border-y border-white/5 py-4 overflow-hidden flex whitespace-nowrap bg-navy-800">
        <p className="text-slate-gray tracking-[0.2em] text-[10px] uppercase font-bold animate-pulse">
           &nbsp;&nbsp;FREE WORLDWIDE SHIPPING • SECURE PAYMENTS • LIFETIME WARRANTY • FREE WORLDWIDE SHIPPING • SECURE PAYMENTS • LIFETIME WARRANTY&nbsp;&nbsp;
        </p>
      </div>
    </main>
  );
}