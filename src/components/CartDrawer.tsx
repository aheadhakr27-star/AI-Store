import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowLeft, Tag, ShieldCheck, Check } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (index: number) => void;
  onProceedCheckout: (discountPercent: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onProceedCheckout,
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponSuccess, setCouponSuccess] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!isOpen) return null;

  const getLicenseLabel = (lic: string) => {
    switch (lic) {
      case 'standard':
        return 'ترخيص فردي';
      case 'commercial':
        return 'ترخيص تجاري';
      case 'source_code':
        return 'كود المصدر بالكامل';
      default:
        return 'ترخيص قياسي';
    }
  };

  const getItemPrice = (item: CartItem) => {
    let mult = 1.0;
    if (item.selectedLicense === 'standard') mult = 0.8;
    if (item.selectedLicense === 'source_code') mult = 1.6;
    return Math.round(item.tool.priceEGP * mult * item.quantity);
  };

  const subtotalEGP = items.reduce((acc, item) => acc + getItemPrice(item), 0);
  const discountEGP = Math.round((subtotalEGP * discountPercent) / 100);
  const totalEGP = subtotalEGP - discountEGP;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');
    const code = couponCode.trim().toUpperCase();

    if (code === 'RAMADAN25' || code === 'LAUNCH25') {
      setDiscountPercent(25);
      setCouponSuccess('تم تطبيق خصم 25% بنجاح!');
    } else if (code === 'EGYPT10' || code === 'EGP10') {
      setDiscountPercent(10);
      setCouponSuccess('تم تطبيق خصم 10% بنجاح!');
    } else {
      setCouponError('كود الخصم غير صحيح أو منتهي الصلاحية');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/75 backdrop-blur-sm">
      <div className="absolute inset-y-0 left-0 max-w-full flex">
        <div className="w-screen max-w-md bg-[#0e0c18] border-r border-purple-900/30 flex flex-col shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-purple-900/20 bg-[#0a0814]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-purple-400" />
              <h3 className="text-base font-bold text-white">سلة المشتريات</h3>
              <span className="text-xs text-zinc-400 tabular-nums">({items.length} عناصر)</span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/60 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <div className="w-16 h-16 mx-auto rounded-full bg-purple-950/40 border border-purple-800/30 flex items-center justify-center text-purple-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div className="text-sm font-semibold text-white">سلة المشتريات فارغة</div>
                <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                  تصفح كتالوج التطبيقات وأدوات الذكاء الاصطناعي وأضف ما يناسب مشروعك.
                </p>
              </div>
            ) : (
              items.map((item, idx) => {
                const price = getItemPrice(item);
                return (
                  <div
                    key={idx}
                    className="flex gap-3 p-3.5 rounded-xl bg-[#131122] border border-zinc-800/60 hover:border-purple-900/40 transition-colors"
                  >
                    <img
                      src={item.tool.image}
                      alt={item.tool.nameAr}
                      className="w-16 h-16 rounded-lg object-cover bg-black shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-semibold text-white truncate">
                          {item.tool.nameAr}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(idx)}
                          className="text-zinc-500 hover:text-red-400 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-[11px] text-purple-300 mt-0.5">
                        {getLicenseLabel(item.selectedLicense)}
                      </div>

                      <div className="flex items-center justify-between mt-2 pt-1 border-t border-zinc-800/40">
                        <span className="text-[11px] text-zinc-400">الكمية: {item.quantity}</span>
                        <span className="text-xs font-bold text-white tabular-nums">
                          {price} <span className="text-[10px] text-purple-400">ج.م</span>
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}

            {/* Coupon Code section */}
            {items.length > 0 && (
              <div className="pt-4 border-t border-zinc-800/60">
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="كوبون الخصم (جرب: RAMADAN25)"
                      className="w-full py-2 px-3 text-xs bg-[#131122] border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-purple-500 uppercase"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3.5 py-2 text-xs font-semibold text-purple-300 bg-purple-950/60 border border-purple-800/40 rounded-lg hover:bg-purple-900/60 transition-colors cursor-pointer shrink-0"
                  >
                    تطبيق
                  </button>
                </form>

                {couponSuccess && (
                  <div className="text-[11px] text-emerald-400 mt-1.5 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    <span>{couponSuccess}</span>
                  </div>
                )}
                {couponError && (
                  <div className="text-[11px] text-red-400 mt-1.5">
                    {couponError}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer Order Summary */}
          {items.length > 0 && (
            <div className="p-6 border-t border-purple-900/30 bg-[#0a0814] space-y-3">
              <div className="space-y-1.5 text-xs text-zinc-400">
                <div className="flex justify-between">
                  <span>المجموع الفرعي:</span>
                  <span className="tabular-nums text-white">{subtotalEGP} ج.م</span>
                </div>

                {discountEGP > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>خصم الكوبون ({discountPercent}%):</span>
                    <span className="tabular-nums">-{discountEGP} ج.م</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>رسوم البوابة والتسليم الفوري:</span>
                  <span className="text-emerald-400">مجاناً 0 ج.م</span>
                </div>

                <div className="flex justify-between pt-2 border-t border-zinc-800 text-sm font-bold text-white">
                  <span>المبلغ الإجمالي للدفع:</span>
                  <span className="text-purple-300 tabular-nums">
                    {totalEGP} <span className="text-xs">ج.م</span>
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  onProceedCheckout(discountPercent);
                  onClose();
                }}
                className="w-full py-3 text-xs font-bold text-white bg-purple-600 rounded-xl hover:bg-purple-500 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-purple-900/40 cursor-pointer"
              >
                <span>متابعة الدفع (فودافون كاش · فوري · اتصالات)</span>
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-500 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
                <span>دفع آمن 100% وتسليم فوري لمفاتيح الترخيص</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
