import React from 'react';
import { Star, ShoppingCart, Eye, Sparkles } from 'lucide-react';
import { ToolItem } from '../types';

interface ProductCardProps {
  tool: ToolItem;
  onSelect: (tool: ToolItem) => void;
  onAddToCart: (tool: ToolItem) => void;
  onQuickDemo: (tool: ToolItem) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  tool,
  onSelect,
  onAddToCart,
  onQuickDemo,
}) => {
  return (
    <div className="group flex flex-col bg-[#110f1c] border border-purple-900/20 hover:border-purple-600/50 rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-950/40">
      {/* Visual Product Preview with 4:3 Aspect Ratio */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0d0c15]">
        <img
          src={tool.image}
          alt={tool.nameAr}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#110f1c] via-transparent to-transparent opacity-80" />

        {/* Quick action buttons on image hover */}
        <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/40 backdrop-blur-[2px]">
          <button
            onClick={() => onSelect(tool)}
            className="px-3 py-1.5 text-xs font-medium text-white bg-zinc-900/90 hover:bg-zinc-800 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer border border-zinc-700"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>تفاصيل</span>
          </button>
          <button
            onClick={() => onQuickDemo(tool)}
            className="px-3 py-1.5 text-xs font-medium text-white bg-purple-600 hover:bg-purple-500 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-md shadow-purple-900/40"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>تجربة AI</span>
          </button>
        </div>

        {/* Category & Badge overlay */}
        {tool.badge && (
          <div className="absolute top-3 right-3 text-[11px] font-semibold text-purple-200 bg-purple-900/80 px-2 py-0.5 rounded backdrop-blur-sm border border-purple-700/30">
            {tool.badge}
          </div>
        )}
      </div>

      {/* Product Content Details */}
      <div className="flex flex-col flex-1 p-5">
        {/* Clean unboxed metadata */}
        <div className="flex items-center justify-between text-xs text-zinc-500 mb-2">
          <span>{tool.verifiedDeveloper}</span>
          <span aria-hidden="true">·</span>
          <span>{tool.version}</span>
        </div>

        {/* Tool Name */}
        <h3
          onClick={() => onSelect(tool)}
          className="text-base font-semibold text-white group-hover:text-purple-300 transition-colors line-clamp-1 cursor-pointer mb-1.5"
        >
          {tool.nameAr}
        </h3>

        {/* Brief Tagline */}
        <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed mb-4 flex-1">
          {tool.descriptionAr}
        </p>

        {/* Star Rating & Download Count */}
        <div className="flex items-center justify-between text-xs text-zinc-400 mb-4 pb-3 border-b border-zinc-800/60">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="font-semibold text-white tabular-nums">{tool.rating}</span>
            <span className="text-zinc-500">({tool.reviewsCount})</span>
          </div>
          <span className="text-zinc-500 tabular-nums">
            {tool.downloadsCount}+ تنزيل
          </span>
        </div>

        {/* Price & Action Baseline */}
        <div className="flex items-center justify-between gap-3 mt-auto pt-1">
          <div>
            <div className="text-lg font-bold text-white tabular-nums">
              {tool.priceEGP} <span className="text-xs font-normal text-purple-400">ج.م</span>
            </div>
            {tool.originalPriceEGP > tool.priceEGP && (
              <div className="text-xs text-zinc-500 line-through tabular-nums">
                {tool.originalPriceEGP} ج.م
              </div>
            )}
          </div>

          <button
            onClick={() => onAddToCart(tool)}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-purple-600/90 hover:bg-purple-500 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm shadow-purple-900/30 whitespace-nowrap"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>شراء سريع</span>
          </button>
        </div>
      </div>
    </div>
  );
};
