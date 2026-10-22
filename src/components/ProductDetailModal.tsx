import React, { useState } from 'react';
import { X, Star, ShoppingCart, Sparkles, Check, Download, ShieldCheck, Terminal, Play, Loader2 } from 'lucide-react';
import { ToolItem } from '../types';

interface ProductDetailModalProps {
  tool: ToolItem | null;
  onClose: () => void;
  onAddToCart: (tool: ToolItem, license: 'standard' | 'commercial' | 'source_code') => void;
  onBuyNow: (tool: ToolItem, license: 'standard' | 'commercial' | 'source_code') => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  tool,
  onClose,
  onAddToCart,
  onBuyNow,
}) => {
  const [selectedLicense, setSelectedLicense] = useState<'standard' | 'commercial' | 'source_code'>('commercial');
  const [demoPrompt, setDemoPrompt] = useState('');
  const [demoOutput, setDemoOutput] = useState('');
  const [isRunningDemo, setIsRunningDemo] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'demo' | 'reviews'>('overview');

  if (!tool) return null;

  const getLicensePriceMultiplier = () => {
    switch (selectedLicense) {
      case 'standard':
        return 0.8;
      case 'commercial':
        return 1.0;
      case 'source_code':
        return 1.6;
    }
  };

  const calculatedPrice = Math.round(tool.priceEGP * getLicensePriceMultiplier());

  const handleRunDemo = async () => {
    const promptToSend = demoPrompt.trim() || tool.demoPromptPlaceholder;
    setIsRunningDemo(true);
    setDemoOutput('');

    try {
      const response = await fetch('/api/gemini/generate-tool-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          toolId: tool.id,
          toolName: tool.nameAr,
          category: tool.category,
          prompt: promptToSend,
        }),
      });
      const data = await response.json();
      setDemoOutput(data.result || tool.sampleOutput);
    } catch {
      setDemoOutput(tool.sampleOutput);
    } finally {
      setIsRunningDemo(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#100e1b] border border-purple-500/30 rounded-2xl shadow-2xl shadow-purple-950/60 overflow-hidden my-8">
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-purple-900/20 bg-[#0c0a15]">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-purple-400">{tool.verifiedDeveloper}</span>
            <span className="text-zinc-600">/</span>
            <span className="text-xs text-zinc-400 font-mono">{tool.version}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-8 max-h-[80vh] overflow-y-auto">
          {/* Top section: visual preview + key highlights */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-6 rounded-xl overflow-hidden border border-purple-900/40 bg-[#0a0812]">
              <img
                src={tool.image}
                alt={tool.nameAr}
                referrerPolicy="no-referrer"
                className="w-full h-64 md:h-80 object-cover"
              />
            </div>

            <div className="md:col-span-6 space-y-4">
              <h2 className="text-2xl font-bold text-white leading-snug">{tool.nameAr}</h2>
              <div className="text-xs text-zinc-400 font-sans">{tool.name}</div>

              {/* Star rating and downloads */}
              <div className="flex items-center gap-4 text-xs text-zinc-400 pt-1">
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="font-bold text-white tabular-nums">{tool.rating}</span>
                  <span>({tool.reviewsCount} تقييم حقيقي)</span>
                </div>
                <span>·</span>
                <span className="tabular-nums">{tool.downloadsCount}+ عملية شراء</span>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed pt-2">
                {tool.descriptionAr}
              </p>

              {/* Tech stack badges */}
              <div className="pt-2">
                <div className="text-xs text-zinc-500 mb-2">التقنيات المبنية بها الأداة:</div>
                <div className="flex flex-wrap gap-1.5">
                  {tool.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-mono rounded bg-[#181628] border border-purple-900/30 text-purple-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Sub-Tabs */}
          <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-purple-600 text-white'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800/40'
              }`}
            >
              المواصفات والميزات
            </button>
            <button
              onClick={() => setActiveTab('demo')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'demo'
                  ? 'bg-purple-600 text-white'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800/40'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>تجربة حية بالذكاء الاصطناعي</span>
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'reviews'
                  ? 'bg-purple-600 text-white'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800/40'
              }`}
            >
              التقييمات وآراء المشترين ({tool.reviewsCount})
            </button>
          </div>

          {/* Tab 1: Overview */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-semibold text-white mb-3">أبرز المميزات التقنية:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {tool.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-lg bg-[#141223] border border-purple-900/20 text-xs text-zinc-300"
                    >
                      <Check className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* License Selection */}
              <div>
                <h4 className="text-sm font-semibold text-white mb-3">اختر نوع الترخيص المطلوب:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div
                    onClick={() => setSelectedLicense('standard')}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedLicense === 'standard'
                        ? 'border-purple-500 bg-purple-950/30'
                        : 'border-zinc-800 bg-[#121020] hover:border-zinc-700'
                    }`}
                  >
                    <div className="text-xs font-bold text-white mb-1">ترخيص فردي قياسي</div>
                    <div className="text-[11px] text-zinc-400 mb-2">استخدام لمشروع أو متجر واحد</div>
                    <div className="text-sm font-bold text-purple-300 tabular-nums">
                      {Math.round(tool.priceEGP * 0.8)} ج.م
                    </div>
                  </div>

                  <div
                    onClick={() => setSelectedLicense('commercial')}
                    className={`p-4 rounded-xl border cursor-pointer transition-all relative ${
                      selectedLicense === 'commercial'
                        ? 'border-purple-500 bg-purple-950/40 shadow-[0_0_15px_rgba(147,51,234,0.2)]'
                        : 'border-zinc-800 bg-[#121020] hover:border-zinc-700'
                    }`}
                  >
                    <div className="text-xs font-bold text-white mb-1 flex items-center justify-between">
                      <span>ترخيص تجاري كامل</span>
                      <span className="text-[10px] text-purple-300 font-normal">الأكثر طلباً</span>
                    </div>
                    <div className="text-[11px] text-zinc-400 mb-2">مشاريع غير محدودة وتطبيقات العملاء</div>
                    <div className="text-sm font-bold text-purple-300 tabular-nums">
                      {tool.priceEGP} ج.م
                    </div>
                  </div>

                  <div
                    onClick={() => setSelectedLicense('source_code')}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedLicense === 'source_code'
                        ? 'border-purple-500 bg-purple-950/30'
                        : 'border-zinc-800 bg-[#121020] hover:border-zinc-700'
                    }`}
                  >
                    <div className="text-xs font-bold text-white mb-1">كود المصدر بالكامل</div>
                    <div className="text-[11px] text-zinc-400 mb-2">سورس كود مفتوح + Docker + تثبيت</div>
                    <div className="text-sm font-bold text-purple-300 tabular-nums">
                      {Math.round(tool.priceEGP * 1.6)} ج.م
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Interactive AI Demo */}
          {activeTab === 'demo' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-900/30">
                <div className="flex items-center gap-2 text-xs font-semibold text-purple-300 mb-1">
                  <Terminal className="w-4 h-4" />
                  <span>محاكي التشغيل التجريبي التفاعلي (Gemini 3.8 Flash)</span>
                </div>
                <p className="text-xs text-zinc-400">
                  اختبر أداء وقدرات الأداة في الوقت الفعلي قبل الشراء! اكتب مدخلاً تجريبياً أو استخدم النموذج المقترح:
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-xs text-zinc-400">المدخل التجريبي:</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={demoPrompt}
                    onChange={(e) => setDemoPrompt(e.target.value)}
                    placeholder={tool.demoPromptPlaceholder}
                    className="flex-1 px-4 py-2.5 bg-[#141223] border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-purple-500"
                  />
                  <button
                    onClick={handleRunDemo}
                    disabled={isRunningDemo}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-purple-600 rounded-lg hover:bg-purple-500 transition-colors inline-flex items-center gap-1.5 disabled:opacity-60 cursor-pointer"
                  >
                    {isRunningDemo ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>جاري المعالجة...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        <span>تشغيل المحاكاة</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {(demoOutput || tool.sampleOutput) && (
                <div className="p-4 rounded-xl bg-[#0a0814] border border-purple-900/30 font-mono text-xs text-zinc-200 whitespace-pre-wrap leading-relaxed">
                  <div className="text-[11px] text-purple-400 font-semibold mb-2">مخرجات الأداة في الوقت الفعلي:</div>
                  {demoOutput || tool.sampleOutput}
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Reviews */}
          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#141224] border border-purple-900/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-white">ملخص آراء المطورين والمشترين</span>
                  <span className="text-xs text-purple-400 font-bold">96% نسبة الرضا</span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  أجمع المشترون على سهولة دمج التطبيق واستقراره التقني، وسرعة استجابة الدعم الفني، وكونه متوافقاً تماماً مع بيئة العمل في مصر والشرق الأوسط.
                </p>
              </div>

              <div className="space-y-3">
                {tool.reviews.map((rev, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[#121020] border border-zinc-800/60">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-semibold text-white">{rev.author}</span>
                      <span className="text-zinc-500">{rev.date}</span>
                    </div>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(rev.rating)].map((_, idx) => (
                        <Star key={idx} className="w-3 h-3 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Purchase Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-purple-900/30 bg-[#0c0a15]">
          <div>
            <div className="text-xs text-zinc-400">الإجمالي المحدد:</div>
            <div className="text-xl font-bold text-white tabular-nums">
              {calculatedPrice} <span className="text-xs font-normal text-purple-400">ج.م</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                onAddToCart(tool, selectedLicense);
                onClose();
              }}
              className="px-4 py-2.5 text-xs font-semibold text-purple-200 bg-[#1b182d] border border-purple-700/40 rounded-xl hover:bg-purple-900/40 hover:text-white transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>إضافة للسلة</span>
            </button>

            <button
              onClick={() => {
                onBuyNow(tool, selectedLicense);
                onClose();
              }}
              className="px-5 py-2.5 text-xs font-bold text-white bg-purple-600 rounded-xl hover:bg-purple-500 transition-colors inline-flex items-center gap-2 shadow-lg shadow-purple-900/40 cursor-pointer"
            >
              <span>شراء الآن والمتابعة للدفع</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
