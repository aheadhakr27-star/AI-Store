import React from 'react';
import { ShoppingBag, Sparkles } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAdvisor: () => void;
  onOpenPublish: () => void;
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenAdvisor,
  onOpenPublish,
  onSelectCategory,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#09090e]/90 backdrop-blur-md border-b border-purple-900/20 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onSelectCategory('all');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-purple-400 transition-colors flex items-center gap-2"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-purple-500 shadow-[0_0_12px_rgba(168,85,247,0.9)]" />
          AppSouq AI
        </a>

        {/* Zone 2: 4-5 clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400">
          <button
            onClick={() => onSelectCategory('all')}
            className="hover:text-purple-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            كل الأدوات
          </button>
          <button
            onClick={() => onSelectCategory('ai-agents')}
            className="hover:text-purple-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            وكلاء AI
          </button>
          <button
            onClick={() => onSelectCategory('ecommerce')}
            className="hover:text-purple-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            أتمتة المتاجر
          </button>
          <button
            onClick={() => onSelectCategory('developer-tools')}
            className="hover:text-purple-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            أدوات المطورين
          </button>
          <button
            onClick={onOpenPublish}
            className="hover:text-purple-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            بيع تطبيقك
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenAdvisor}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-purple-200 bg-purple-950/60 border border-purple-800/40 rounded-lg hover:bg-purple-900/60 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>مستشار AI الذكي</span>
          </button>

          <button
            onClick={onOpenCart}
            aria-label="سلة المشتريات"
            className="relative inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-purple-600 rounded-lg hover:bg-purple-500 transition-colors whitespace-nowrap shrink-0 shadow-[0_0_15px_rgba(147,51,234,0.35)] cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>السلة</span>
            {cartCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-white text-purple-900 text-[11px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
