import React, { useState } from 'react';
import { X, Sparkles, Send, Loader2, ArrowRight, ShoppingCart } from 'lucide-react';
import { ToolItem } from '../types';

interface AIAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  tools: ToolItem[];
  onSelectTool: (tool: ToolItem) => void;
  onAddToCart: (tool: ToolItem) => void;
}

export const AIAdvisorModal: React.FC<AIAdvisorModalProps> = ({
  isOpen,
  onClose,
  tools,
  onSelectTool,
  onAddToCart,
}) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    recommendation: string;
    suggestedToolIds: string[];
    reasoning: string;
    actionTip?: string;
  } | null>(null);

  if (!isOpen) return null;

  const quickQuestions = [
    'عايز روبوت ذكاء اصطناعي يرد على رسائل زبائني على الواتساب',
    'عايز أتمتة لمتجري الإلكتروني وتأكيد مدفوعات فودافون كاش وفوري',
    'محتاج أداة لكتابة إعلانات ممولة بلهجة مصرية تجذب المشترين',
    'عايز أراقب أسعار المنافسين في السوق وأحدث أسعاري تلقائياً',
  ];

  const handleAskAdvisor = async (questionText: string) => {
    const text = questionText.trim();
    if (!text) return;
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/gemini/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          catalog: tools.map((t) => ({
            id: t.id,
            name: t.nameAr,
            category: t.category,
            priceEGP: t.priceEGP,
            description: t.descriptionAr,
            features: t.features,
          })),
        }),
      });

      const data = await response.json();
      setResult(data);
    } catch {
      setResult({
        recommendation: 'بناءً على احتياجات مشروعك، ننصحك بالاطلاع على أدوات الأتمتة ووكلاء الذكاء الاصطناعي لتحقيق أعلى كفاءة ممكنة.',
        suggestedToolIds: ['tool-aurora-agent', 'tool-storeflow-automate'],
        reasoning: 'هذه الأدوات مجهزة بتكامل مباشر مع السوق المصري والمحافظ الإلكترونية.',
        actionTip: 'يمكنك تجربة النسخة التجريبية الحية لأي أداة قبل الشراء.',
      });
    } finally {
      setLoading(false);
    }
  };

  const suggestedTools = tools.filter((t) =>
    result?.suggestedToolIds?.some((id) => id.toLowerCase().includes(t.id.toLowerCase()) || t.id.toLowerCase().includes(id.toLowerCase()))
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#100e1c] border border-purple-500/40 rounded-2xl shadow-2xl shadow-purple-950/70 overflow-hidden my-6">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-purple-900/30 bg-[#0c0a16]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-purple-600/30 border border-purple-500/40 flex items-center justify-center text-purple-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">مستشار AppSouq الذكي</h3>
              <p className="text-[11px] text-zinc-400">يقترح لك الأداة والتطبيق المثالي لاحتياجاتك بدقة</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Quick Questions Chips */}
          <div>
            <div className="text-xs text-zinc-400 mb-2">أو اختر من الاستفسارات الشائعة:</div>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setQuery(q);
                    handleAskAdvisor(q);
                  }}
                  className="text-xs px-3 py-1.5 rounded-lg bg-[#151326] border border-purple-900/30 text-zinc-300 hover:text-white hover:border-purple-600/50 transition-colors text-right cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAskAdvisor(query);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="اكتب فكرة مشروعك، أو التحدي الذي تواجهه حالياً..."
              className="flex-1 px-4 py-3 bg-[#131122] border border-zinc-800 rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500"
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="px-5 py-3 text-xs font-semibold text-white bg-purple-600 rounded-xl hover:bg-purple-500 transition-colors disabled:opacity-50 inline-flex items-center gap-1.5 cursor-pointer shadow-md shadow-purple-900/40"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>تحليل...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>اسأل</span>
                </>
              )}
            </button>
          </form>

          {/* AI Advisor Result */}
          {result && (
            <div className="space-y-4 pt-2">
              <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-800/40 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-purple-300">
                  <Sparkles className="w-4 h-4" />
                  <span>توصية المستشار المخصصة:</span>
                </div>
                <p className="text-xs text-zinc-200 leading-relaxed">
                  {result.recommendation}
                </p>

                {result.reasoning && (
                  <div className="text-[11px] text-zinc-400 border-t border-purple-900/30 pt-2">
                    <strong className="text-purple-300">الجدوى والمميزات: </strong>
                    {result.reasoning}
                  </div>
                )}

                {result.actionTip && (
                  <div className="text-[11px] text-emerald-400 bg-emerald-950/30 p-2 rounded border border-emerald-900/30">
                    💡 <strong>نصيحة عملية: </strong>{result.actionTip}
                  </div>
                )}
              </div>

              {/* Matched Tools Cards */}
              {suggestedTools.length > 0 && (
                <div className="space-y-2.5">
                  <div className="text-xs font-semibold text-zinc-300">التطبيقات المرشحة لك فوراً:</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {suggestedTools.map((tool) => (
                      <div
                        key={tool.id}
                        className="p-3.5 rounded-xl bg-[#131122] border border-zinc-800 hover:border-purple-600/40 transition-colors flex flex-col justify-between"
                      >
                        <div className="flex gap-2.5 mb-2">
                          <img
                            src={tool.image}
                            alt={tool.nameAr}
                            className="w-12 h-12 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-white truncate">{tool.nameAr}</h4>
                            <div className="text-[11px] text-purple-300 font-bold tabular-nums">
                              {tool.priceEGP} ج.م
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 mt-2 pt-2 border-t border-zinc-800">
                          <button
                            onClick={() => {
                              onSelectTool(tool);
                              onClose();
                            }}
                            className="flex-1 py-1.5 text-xs text-zinc-300 hover:text-white bg-zinc-800/60 rounded-lg text-center transition-colors cursor-pointer"
                          >
                            عرض التفاصيل
                          </button>
                          <button
                            onClick={() => onAddToCart(tool)}
                            className="px-3 py-1.5 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-500 rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" />
                            <span>سلة</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
