import React from 'react';
import { ArrowUpDown, SlidersHorizontal } from 'lucide-react';

interface FilterBarProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  totalCount: number;
}

const CATEGORIES = [
  { id: 'all', label: 'الكل' },
  { id: 'ai-agents', label: 'وكلاء الذكاء الاصطناعي' },
  { id: 'ecommerce', label: 'أتمتة المتاجر' },
  { id: 'automation', label: 'السكربتات والأتمتة' },
  { id: 'marketing', label: 'التسويق والإعلانات' },
  { id: 'developer-tools', label: 'أدوات المطورين' },
  { id: 'multimedia', label: 'الميديا والمونتاج' },
];

export const FilterBar: React.FC<FilterBarProps> = ({
  activeCategory,
  onSelectCategory,
  sortBy,
  onSortChange,
  totalCount,
}) => {
  return (
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 py-4 border-b border-zinc-800/60">
      {/* Category Tabs (Segmented control buttons) */}
      <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-purple-600 text-white shadow-sm shadow-purple-900/50'
                  : 'bg-[#141221] text-zinc-400 hover:text-white hover:bg-[#1b192c]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Item count and sorting */}
      <div className="flex items-center justify-between w-full md:w-auto gap-4 shrink-0 text-xs text-zinc-400">
        <span className="tabular-nums">
          عرض <strong className="text-white">{totalCount}</strong> تطبيق وأداة
        </span>

        <div className="flex items-center gap-2">
          <ArrowUpDown className="w-3.5 h-3.5 text-zinc-500" />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="bg-[#141221] text-zinc-300 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-purple-500 cursor-pointer"
          >
            <option value="popular">الأكثر طلباً وتنزيل</option>
            <option value="rating">الأعلى تقييماً</option>
            <option value="price_low">السعر: من الأقل للأعلى</option>
            <option value="price_high">السعر: من الأعلى للأقل</option>
          </select>
        </div>
      </div>
    </div>
  );
};
