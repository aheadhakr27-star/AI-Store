import React, { useState } from 'react';
import { X, Upload, CheckCircle, ShieldCheck, DollarSign } from 'lucide-react';
import { ToolItem } from '../types';

interface PublishToolModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToolPublished: (tool: ToolItem) => void;
}

export const PublishToolModal: React.FC<PublishToolModalProps> = ({
  isOpen,
  onClose,
  onToolPublished,
}) => {
  const [nameAr, setNameAr] = useState('');
  const [taglineAr, setTaglineAr] = useState('');
  const [descriptionAr, setDescriptionAr] = useState('');
  const [category, setCategory] = useState<'ai-agents' | 'automation' | 'marketing' | 'developer-tools' | 'ecommerce' | 'multimedia'>('ai-agents');
  const [priceEGP, setPriceEGP] = useState('');
  const [developerName, setDeveloperName] = useState('');
  const [payoutWallet, setPayoutWallet] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameAr || !priceEGP || !developerName) return;

    const newTool: ToolItem = {
      id: `tool-custom-${Date.now()}`,
      name: nameAr,
      nameAr,
      tagline: taglineAr || 'Custom developer tool listed on AppSouq AI',
      taglineAr: taglineAr || 'تطبيق احترافي تم إدراجه بواسطة مطور معتمد',
      description: descriptionAr || 'Innovative software tool published by community developer.',
      descriptionAr: descriptionAr || 'أداة برمجية ذكية مصممة لرفع كفاءة العمليات وتوفير الوقت.',
      category,
      priceEGP: parseInt(priceEGP, 10) || 500,
      originalPriceEGP: Math.round((parseInt(priceEGP, 10) || 500) * 1.3),
      rating: 5.0,
      reviewsCount: 1,
      downloadsCount: 1,
      image: '/src/assets/images/marketplace_hero_banner_1792687299128.jpg',
      features: [
        'شيفرة برمجية نظيفة وموثقة',
        'دعم فني مباشر من المطور',
        'تثبيت سريع ومتوافق مع المنصات السحابية',
      ],
      techStack: ['Node.js', 'React', 'Gemini AI'],
      licenseType: 'ترخيص تجاري',
      version: 'v1.0.0',
      verifiedDeveloper: developerName,
      badge: 'جديد',
      demoPromptPlaceholder: 'تجربة حية للأداة المضافة حديثاً',
      sampleOutput: 'تم تشغيل التطبيق بنجاح وإرجاع المخرجات المطلوبة.',
      reviews: [
        { author: developerName, rating: 5, comment: 'تم نشر الأداة للتو وهي جاهزة للاستخدام الفوري.', date: 'الآن' },
      ],
    };

    onToolPublished(newTool);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-[#100e1c] border border-purple-500/40 rounded-2xl shadow-2xl shadow-purple-950/70 overflow-hidden my-6">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-purple-900/30 bg-[#0c0a16]">
          <div className="flex items-center gap-2">
            <Upload className="w-5 h-5 text-purple-400" />
            <h3 className="text-base font-bold text-white">بيع أداتك أو تطبيقك على المتجر</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-950/60 border border-emerald-600/40 flex items-center justify-center text-emerald-400">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-white">تم إدراج تطبيقك في المتجر بنجاح!</h4>
              <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                أصبح تطبيقك متاحاً الآن في الكتالوج الرئيسي. سيتم تحويل أرباح مبيعاتك مباشرة لمحفظتك الإلكترونية المسجلة فور كل عملية شراء بنسبة 85%.
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-6 py-2.5 text-xs font-bold text-white bg-purple-600 rounded-xl hover:bg-purple-500 transition-colors cursor-pointer"
              >
                العودة للتصفح
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="p-3.5 rounded-xl bg-purple-950/30 border border-purple-900/40 text-xs text-purple-200 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-purple-400 shrink-0" />
                <span>احصل على 85% من سعر كل بيعة تُسدد فورياً إلى محفظة فودافون كاش أو إنستاباي الخاصة بك.</span>
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1">اسم الأداة أو التطبيق:</label>
                <input
                  type="text"
                  required
                  value={nameAr}
                  onChange={(e) => setNameAr(e.target.value)}
                  placeholder="مثال: بوت الرد الآلي للواتساب"
                  className="w-full px-3.5 py-2.5 bg-[#141223] border border-zinc-800 rounded-lg text-xs text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">التصنيف:</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-[#141223] border border-zinc-800 rounded-lg text-xs text-white focus:outline-none focus:border-purple-500 cursor-pointer"
                  >
                    <option value="ai-agents">وكلاء الذكاء الاصطناعي</option>
                    <option value="ecommerce">أتمتة المتاجر</option>
                    <option value="automation">السكربتات والأتمتة</option>
                    <option value="marketing">التسويق والإعلانات</option>
                    <option value="developer-tools">أدوات المطورين</option>
                    <option value="multimedia">الميديا والمونتاج</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-zinc-400 mb-1">السعر المطلوب (بالجنيه المصري):</label>
                  <input
                    type="number"
                    required
                    value={priceEGP}
                    onChange={(e) => setPriceEGP(e.target.value)}
                    placeholder="مثال: 750"
                    className="w-full px-3.5 py-2.5 bg-[#141223] border border-zinc-800 rounded-lg text-xs text-white focus:outline-none focus:border-purple-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1">وصف مختصر للأداة وكيف تفيد المشتري:</label>
                <textarea
                  rows={3}
                  value={descriptionAr}
                  onChange={(e) => setDescriptionAr(e.target.value)}
                  placeholder="اشرح ميزات الأداة وطريقة استخدامها..."
                  className="w-full px-3.5 py-2.5 bg-[#141223] border border-zinc-800 rounded-lg text-xs text-white focus:outline-none focus:border-purple-500 leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">اسم المطور / الشركة:</label>
                  <input
                    type="text"
                    required
                    value={developerName}
                    onChange={(e) => setDeveloperName(e.target.value)}
                    placeholder="م. أحمد إبراهيم"
                    className="w-full px-3.5 py-2.5 bg-[#141223] border border-zinc-800 rounded-lg text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-xs text-zinc-400 mb-1">رقم محفظة فودافون كاش لاستلام الأرباح:</label>
                  <input
                    type="text"
                    required
                    value={payoutWallet}
                    onChange={(e) => setPayoutWallet(e.target.value)}
                    placeholder="010XXXXXXXX"
                    className="w-full px-3.5 py-2.5 bg-[#141223] border border-zinc-800 rounded-lg text-xs text-white focus:outline-none focus:border-purple-500 font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 text-xs font-bold text-white bg-purple-600 rounded-xl hover:bg-purple-500 transition-colors shadow-lg shadow-purple-900/40 cursor-pointer"
              >
                نشر التطبيق والبدء في البيع فوراً
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
