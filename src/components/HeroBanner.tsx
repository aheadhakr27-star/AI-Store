import React from 'react';
import { Search, Sparkles, ArrowLeft, ShieldCheck, Zap, Download } from 'lucide-react';

interface HeroBannerProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenAdvisor: () => void;
  onOpenPublish: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  searchQuery,
  onSearchChange,
  onOpenAdvisor,
  onOpenPublish,
}) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-12 border-b border-purple-900/20">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-10 w-80 h-80 bg-violet-800/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-semibold text-purple-400 tracking-wider">
              سوق البرمجيات وأدوات الذكاء الاصطناعي في الشرق الأوسط
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight [text-wrap:balance]">
              اقتنِ أقوى التطبيقات والأدوات الذكية لتطوير أعمالك وتسريع مبيعاتك
            </h1>

            <p className="text-zinc-400 text-base sm:text-lg max-w-2xl leading-relaxed">
              متجر رقمي شامل لتطبيقات الويب، أدوات الأتمتة، روبوتات المحادثة، وسكربتات الذكاء الاصطناعي مع تسليم فوري وتراخيص تجارية كاملة.
            </p>

            {/* Amazon-style search bar */}
            <div className="relative max-w-xl">
              <div className="flex items-center bg-[#13111c] border border-purple-500/30 rounded-xl overflow-hidden focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-500/20 shadow-lg shadow-purple-950/30">
                <div className="pr-4 pl-2 text-zinc-500">
                  <Search className="w-5 h-5 text-purple-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="ابحث عن أداة، بوت محادثة، أو سكربت أتمتة..."
                  className="w-full py-3.5 bg-transparent text-white placeholder-zinc-500 text-sm focus:outline-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => onSearchChange('')}
                    className="px-3 text-xs text-zinc-400 hover:text-white"
                  >
                    مسح
                  </button>
                )}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onOpenAdvisor}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-purple-600 rounded-lg hover:bg-purple-500 transition-colors inline-flex items-center gap-2 shadow-[0_0_20px_rgba(147,51,234,0.4)] cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>جرّب مستشار الذكاء الاصطناعي</span>
              </button>

              <button
                onClick={onOpenPublish}
                className="px-5 py-2.5 text-sm font-medium text-zinc-300 bg-[#161424] border border-zinc-800 rounded-lg hover:bg-[#1d1b30] hover:text-white transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>بيع تطبيقك كمطور</span>
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </button>
            </div>
          </div>

          {/* Hero Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-purple-500/20 shadow-2xl shadow-purple-950/50 group">
              <img
                src="/src/assets/images/marketplace_hero_banner_1792687299128.jpg"
                alt="معرض تطبيقات AppSouq AI المتطورة"
                referrerPolicy="no-referrer"
                className="w-full h-[320px] sm:h-[380px] object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090e] via-[#09090e]/30 to-transparent" />
              <div className="absolute bottom-4 right-4 left-4 p-4 rounded-xl bg-[#13111c]/80 backdrop-blur-md border border-purple-900/30">
                <div className="text-xs text-purple-300 font-semibold mb-1">
                  تحديثات وإصدارات الأسبوع
                </div>
                <div className="text-sm font-medium text-white flex items-center justify-between">
                  <span>أكثر من 850 تطبيق وأداة برمجية موثوقة</span>
                  <span className="text-xs text-zinc-400">تحديث لحظي</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature KPI strip below hero */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-zinc-900">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#110f1a]/60 border border-purple-900/10">
            <div className="w-9 h-9 rounded-lg bg-purple-900/30 flex items-center justify-center text-purple-400">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">تسليم فوري ومباشر</div>
              <div className="text-[11px] text-zinc-400">تحميل الكود ومفتاح الترخيص فور الدفع</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#110f1a]/60 border border-purple-900/10">
            <div className="w-9 h-9 rounded-lg bg-purple-900/30 flex items-center justify-center text-purple-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">كود مفحوص ومضمون</div>
              <div className="text-[11px] text-zinc-400">فحص أمني دوري ضد الثغرات</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#110f1a]/60 border border-purple-900/10">
            <div className="w-9 h-9 rounded-lg bg-purple-900/30 flex items-center justify-center text-purple-400">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">تحديثات برمجية مجانية</div>
              <div className="text-[11px] text-zinc-400">دعم فني وتحديثات مستمرة لمدة عام</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#110f1a]/60 border border-purple-900/10">
            <div className="w-9 h-9 rounded-lg bg-purple-900/30 flex items-center justify-center text-purple-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">وسائل دفع مصرية 100%</div>
              <div className="text-[11px] text-zinc-400">فودافون كاش · اتصالات · أورنج · فوري</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
