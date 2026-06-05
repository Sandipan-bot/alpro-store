import { ShoppingBag, Search, Menu } from "lucide-react";

export default function Home() {
  const dummyProducts = [
    { id: 1, title: "AURUM SIGNATURE WATCH", price: "$299.00" },
    { id: 2, title: "OBSIDIAN WALLET", price: "$149.00" },
    { id: 3, title: "TITANIUM SUNGLASSES", price: "$189.00" },
  ];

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
            <span className="absolute -top-2 -right-2 bg-brand-orange text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
              3
            </span>
          </div>
        </div>
      </nav>

      {/* 2. MASSIVE AURUM-STYLE HERO SECTION */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 pt-40 pb-24 relative overflow-hidden">
        {/* Faint Orange Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-orange/5 rounded-full blur-[120px] pointer-events-none"></div>

        <p className="text-brand-orange tracking-[0.3em] text-xs font-bold mb-6 uppercase z-10">
          The New Standard
        </p>
        
        <h1 className="text-6xl md:text-[10rem] font-black text-white tracking-tighter mb-8 leading-[0.85] z-10">
          CRAFTED <br className="hidden md:block" /> FOR THE BOLD.
        </h1>
        
        <p className="max-w-lg text-slate-gray text-lg mb-12 leading-relaxed z-10">
          Discover the ALPRO Signature Collection. Minimalist design engineered with premium materials for the modern professional.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 z-10">
          <button className="bg-brand-orange text-white px-10 py-5 font-bold tracking-[0.2em] text-xs hover:bg-orange-600 transition-all cursor-pointer">
            EXPLORE COLLECTION
          </button>
          <button className="border border-slate-gray text-white px-10 py-5 font-bold tracking-[0.2em] text-xs hover:border-white transition-all cursor-pointer">
            VIEW BESTSELLERS
          </button>
        </div>
      </section>

      {/* 3. ANIMATED MARQUEE TICKER */}
      <div className="w-full border-y border-white/5 py-4 overflow-hidden flex bg-navy-800">
        <div className="animate-marquee whitespace-nowrap flex min-w-full">
          {[...Array(4)].map((_, i) => (
            <p key={i} className="text-slate-gray tracking-[0.2em] text-[10px] uppercase font-bold shrink-0 pr-8">
               FREE WORLDWIDE SHIPPING • SECURE PAYMENTS • LIFETIME WARRANTY • 
            </p>
          ))}
        </div>
      </div>

      {/* 4. BESTSELLERS MODULAR GRID */}
      <section className="px-6 py-24 max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-2">
              BESTSELLERS
            </h2>
            <p className="text-slate-gray text-sm tracking-widest">
              CURATED FOR EXCELLENCE
            </p>
          </div>
          <button className="hidden md:block text-xs font-bold tracking-[0.2em] text-brand-orange hover:text-white transition-colors uppercase">
            View All Products
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dummyProducts.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              {/* Product Image Placeholder */}
              <div className="w-full aspect-[4/5] bg-navy-800 relative overflow-hidden mb-6 flex items-center justify-center border border-white/5 group-hover:border-white/20 transition-colors">
                <div className="text-slate-gray/30 text-xs font-bold tracking-[0.2em] uppercase">
                  Image Placeholder
                </div>
                {/* Hover Add to Cart overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                  <button className="w-full bg-brand-orange text-white py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-orange-600 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
              
              {/* Product Info */}
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold text-white tracking-widest">
                  {product.title}
                </h3>
                <p className="text-brand-orange font-medium text-sm">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}