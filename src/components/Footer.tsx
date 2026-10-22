import React from 'react';
import { ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  onOpenAdvisor: () => void;
  onOpenPublish: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdvisor, onOpenPublish }) => {
  return (
    <footer className="mt-20 border-t border-purple-900/20 bg-[#07070b] text-zinc-400 text-xs">
      <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
        {/* Top footer row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3 md:col-span-1">
            <div className="text-sm font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
              AppSouq AI
            </div>
            <p className="text-zinc-400 leading-relaxed text-xs">
              المنصة المتكاملة الأولى في الشرق الأوسط لشراء وبيع التطبيقات البرمجية وأدوات الذكاء الاصطناعي مع دعم كامل للدفع بالمحافظ الإلكترونية المصرية وفوري.
            </p>
          </div>

          <div>
            <h5 className="font-semibold text-white mb-3 text-xs">الأقسام الرئيسية</h5>
            <ul className="space-y-2 text-zinc-400 text-xs">
              <li><a href="#home" className="hover:text-purple-300 transition-colors">وكلاء الذكاء الاصطناعي</a></li>
              <li><a href="#home" className="hover:text-purple-300 transition-colors">أنظمة أتمتة المتاجر</a></li>
              <li><a href="#home" className="hover:text-purple-300 transition-colors">سكربتات استخراج البيانات</a></li>
              <li><a href="#home" className="hover:text-purple-300 transition-colors">استوديوهات الفيديو والصوت</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-white mb-3 text-xs">وسائل الدفع المدعومة</h5>
            <div className="flex flex-wrap gap-1.5">
              <span className="px-2 py-1 rounded bg-red-950/40 border border-red-800/40 text-red-300 font-bold text-[10px]">فودافون كاش</span>
              <span className="px-2 py-1 rounded bg-emerald-950/40 border border-emerald-800/40 text-emerald-300 font-bold text-[10px]">اتصالات كاش</span>
              <span className="px-2 py-1 rounded bg-orange-950/40 border border-orange-800/40 text-orange-300 font-bold text-[10px]">أورنج كاش</span>
              <span className="px-2 py-1 rounded bg-purple-950/40 border border-purple-800/40 text-purple-300 font-bold text-[10px]">وي باي / وي كاش</span>
              <span className="px-2 py-1 rounded bg-amber-950/40 border border-amber-800/40 text-amber-300 font-bold text-[10px]">فوري باي (كود 788)</span>
              <span className="px-2 py-1 rounded bg-indigo-950/40 border border-indigo-800/40 text-indigo-300 font-bold text-[10px]">إنستاباي (InstaPay)</span>
            </div>
          </div>

          <div>
            <h5 className="font-semibold text-white mb-3 text-xs">للمطورين والشركات</h5>
            <ul className="space-y-2 text-zinc-400 text-xs">
              <li>
                <button onClick={onOpenPublish} className="hover:text-purple-300 transition-colors cursor-pointer text-right">
                  بيع أداتك واربح 85% كاش
                </button>
              </li>
              <li>
                <button onClick={onOpenAdvisor} className="hover:text-purple-300 transition-colors cursor-pointer text-right">
                  استشارة المساعد الذكي
                </button>
              </li>
              <li><span className="text-zinc-500">توثيق واجهات API والتكامل</span></li>
              <li><span className="text-zinc-500">سياسة حماية المشتري وضمان الاسترجاع</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-500 text-[11px]">
          <div>
            © 2026 AppSouq AI. جميع الحقوق محفوظة لمتجر التطبيقات وأدوات الذكاء الاصطناعي.
          </div>
          <div className="flex items-center gap-1 text-zinc-400">
            <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
            <span>مدفوعات مصرية مشفرة وآمنة وفق معايير البنك المركزي</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
