import React, { useState } from 'react';
import { X, CheckCircle, ShieldCheck, ArrowRight, Download, Copy, Check, Smartphone, Receipt, Key, ExternalLink } from 'lucide-react';
import { CartItem, PaymentGatewayId, OrderSuccessData } from '../types';
import { PAYMENT_GATEWAYS } from '../data/paymentGateways';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  discountPercent: number;
  onOrderCompleted: (order: OrderSuccessData) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  discountPercent,
  onOrderCompleted,
}) => {
  const [selectedGateway, setSelectedGateway] = useState<PaymentGatewayId>('vodafone_cash');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [step, setStep] = useState<'info' | 'payment_process' | 'success'>('info');
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderSuccessData | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const getItemPrice = (item: CartItem) => {
    let mult = 1.0;
    if (item.selectedLicense === 'standard') mult = 0.8;
    if (item.selectedLicense === 'source_code') mult = 1.6;
    return Math.round(item.tool.priceEGP * mult * item.quantity);
  };

  const subtotalEGP = items.reduce((acc, item) => acc + getItemPrice(item), 0);
  const discountEGP = Math.round((subtotalEGP * discountPercent) / 100);
  const totalEGP = subtotalEGP - discountEGP;

  const currentGateway = PAYMENT_GATEWAYS.find((g) => g.id === selectedGateway) || PAYMENT_GATEWAYS[0];

  const handleStartPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerPhone || !customerName || !customerEmail) {
      alert('يرجى استكمال جميع البيانات الأساسية');
      return;
    }
    setStep('payment_process');
  };

  const handleConfirmTransaction = () => {
    setIsProcessing(true);

    setTimeout(() => {
      const orderId = `EG-APP-${Math.floor(100000 + Math.random() * 900000)}`;
      const fawryRef = `${Math.floor(100 + Math.random() * 900)} ${Math.floor(100 + Math.random() * 900)} ${Math.floor(100 + Math.random() * 900)}`;

      const licenseKeys = items.map((item) => ({
        toolId: item.tool.id,
        toolName: item.tool.nameAr,
        key: `LIC-${item.tool.id.toUpperCase().slice(0, 6)}-${Math.random().toString(36).substring(2, 8).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
        downloadUrl: `https://downloads.appsouq.ai/packages/${item.tool.id}-v${item.tool.version}.zip`,
      }));

      const newOrder: OrderSuccessData = {
        orderId,
        items,
        totalEGP,
        paymentMethod: selectedGateway,
        customerPhone,
        customerName,
        customerEmail,
        fawryRefNumber: selectedGateway === 'fawry' ? fawryRef : undefined,
        date: new Date().toLocaleDateString('ar-EG', { dateStyle: 'full' }),
        licenseKeys,
      };

      setConfirmedOrder(newOrder);
      setIsProcessing(false);
      setStep('success');
      onOrderCompleted(newOrder);
    }, 1200);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const downloadReceipt = () => {
    if (!confirmedOrder) return;
    const content = `فاتورة إلكترونية معتمدة - AppSouq AI
============================================
رقم الطلب: ${confirmedOrder.orderId}
التاريخ: ${confirmedOrder.date}
العميل: ${confirmedOrder.customerName} (${confirmedOrder.customerPhone})
البريد الإلكتروني: ${confirmedOrder.customerEmail}
طريقة الدفع: ${currentGateway.nameAr}
الإجمالي المدفوع: ${confirmedOrder.totalEGP} جنيه مصري
--------------------------------------------
الأدوات والتراخيص:
${confirmedOrder.licenseKeys.map((k) => `• ${k.toolName}\n  المفتاح: ${k.key}\n  رابط التحميل: ${k.downloadUrl}`).join('\n\n')}
============================================
شكراً لثقتكم في AppSouq AI - دعم فني على مدار الساعة`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `فاتورة-${confirmedOrder.orderId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#100e1c] border border-purple-500/30 rounded-2xl shadow-2xl shadow-purple-950/70 overflow-hidden my-6">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-purple-900/20 bg-[#0c0a16]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-purple-400" />
            <h3 className="text-base font-bold text-white">
              {step === 'success' ? 'تم تأكيد طلبك وتسليم الأكواد' : 'بوابة الدفع الآمن (كاش وفوري)'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* STEP 1: Select Gateway & Customer info */}
          {step === 'info' && (
            <form onSubmit={handleStartPayment} className="space-y-6">
              {/* Payment Gateway Picker */}
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-3">
                  اختر وسيلة الدفع المصرية المناسبة لك:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {PAYMENT_GATEWAYS.map((gateway) => {
                    const isSelected = selectedGateway === gateway.id;
                    return (
                      <div
                        key={gateway.id}
                        onClick={() => setSelectedGateway(gateway.id)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all flex flex-col justify-between h-24 ${
                          isSelected
                            ? 'border-purple-500 bg-purple-950/40 shadow-lg shadow-purple-950/50'
                            : 'border-zinc-800/80 bg-[#131122] hover:border-zinc-700'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded text-white ${gateway.prefixColor}`}
                          >
                            {gateway.logoText}
                          </span>
                          {isSelected && <Check className="w-4 h-4 text-purple-400" />}
                        </div>
                        <div className="text-xs font-semibold text-white mt-2 leading-tight">
                          {gateway.nameAr.split(' ')[0]} {gateway.nameAr.split(' ')[1]}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Gateway instructions banner */}
              <div className="p-3.5 rounded-xl bg-purple-950/20 border border-purple-900/30 flex items-start gap-3">
                <Smartphone className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                <div className="text-xs text-zinc-300 leading-relaxed">
                  {currentGateway.instructionsAr}
                </div>
              </div>

              {/* Customer Inputs */}
              <div className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">الاسم بالكامل:</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="أحمد محمد"
                      className="w-full px-3.5 py-2.5 bg-[#141223] border border-zinc-800 rounded-lg text-xs text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">البريد الإلكتروني (لاستلام التراخيص):</label>
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="ahmed@example.com"
                      className="w-full px-3.5 py-2.5 bg-[#141223] border border-zinc-800 rounded-lg text-xs text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-zinc-400 mb-1">{currentGateway.inputLabel}:</label>
                  <input
                    type="text"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder={currentGateway.placeholder}
                    className="w-full px-3.5 py-2.5 bg-[#141223] border border-zinc-800 rounded-lg text-xs text-white focus:outline-none focus:border-purple-500 font-mono"
                  />
                </div>
              </div>

              {/* Amount summary box */}
              <div className="p-4 rounded-xl bg-[#0d0b17] border border-purple-900/20 flex items-center justify-between">
                <div>
                  <div className="text-xs text-zinc-400">إجمالي المبلغ المطلوب سداده:</div>
                  <div className="text-xl font-bold text-white tabular-nums">
                    {totalEGP} <span className="text-xs font-normal text-purple-400">جنيه مصري</span>
                  </div>
                </div>
                <div className="text-right text-xs text-zinc-400">
                  <div>{items.length} تطبيقات مختارة</div>
                  <div className="text-[11px] text-emerald-400">تسليم فوري بعد السداد</div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 text-xs font-bold text-white bg-purple-600 rounded-xl hover:bg-purple-500 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-purple-900/40 cursor-pointer"
              >
                <span>متابعة تأكيد الدفع عبر {currentGateway.nameAr.split(' ')[0]}</span>
                <ArrowRight className="w-4 h-4 rotate-180" />
              </button>
            </form>
          )}

          {/* STEP 2: Processing / OTP or Fawry Reference Code */}
          {step === 'payment_process' && (
            <div className="space-y-6">
              <div className="text-center space-y-2 py-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-purple-950/60 border border-purple-600/40 flex items-center justify-center text-purple-400">
                  <Smartphone className="w-7 h-7" />
                </div>
                <h4 className="text-lg font-bold text-white">تأكيد عملية السداد</h4>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                  {selectedGateway === 'fawry'
                    ? 'سيتم الآن استخراج كود دفع فوري المرجعي لطلبك مباشرة.'
                    : `تم إرسال طلب السداد إلى محفظتك (${customerPhone}). يرجى إدخال كود التأكيد أو الضغط على تأكيد.`}
                </p>
              </div>

              {selectedGateway !== 'fawry' && (
                <div className="space-y-2 max-w-xs mx-auto">
                  <label className="block text-xs text-zinc-400 text-center">
                    كود التحقق (OTP) أو الرقم السري للمحفظة:
                  </label>
                  <input
                    type="password"
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    placeholder="••••••"
                    className="w-full px-4 py-3 bg-[#141223] border border-zinc-700 rounded-xl text-center text-lg text-white font-mono tracking-widest focus:outline-none focus:border-purple-500"
                  />
                  <div className="text-[11px] text-zinc-500 text-center">
                    (في بيئة الاختبار، يمكنك كتابة أي كود أو الضغط على تأكيد مباشرة)
                  </div>
                </div>
              )}

              <div className="p-4 rounded-xl bg-[#0c0a16] border border-zinc-800 space-y-2 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>العميل:</span>
                  <span className="text-white">{customerName}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>وسيلة الدفع:</span>
                  <span className="text-white font-semibold">{currentGateway.nameAr}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>المبلغ المستحق:</span>
                  <span className="text-purple-300 font-bold tabular-nums">{totalEGP} ج.م</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('info')}
                  className="px-4 py-3 text-xs font-medium text-zinc-400 hover:text-white bg-[#141223] border border-zinc-800 rounded-xl transition-colors cursor-pointer"
                >
                  رجوع لتغيير الوسيلة
                </button>
                <button
                  type="button"
                  onClick={handleConfirmTransaction}
                  disabled={isProcessing}
                  className="flex-1 py-3 text-xs font-bold text-white bg-purple-600 rounded-xl hover:bg-purple-500 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-purple-900/40 cursor-pointer disabled:opacity-50"
                >
                  {isProcessing ? 'جاري التحقق من المعاملة...' : 'تأكيد السداد واستلام الأكواد فوراً'}
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Order Success & Instant Digital Delivery */}
          {step === 'success' && confirmedOrder && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-950/60 border border-emerald-600/40 flex items-center justify-center text-emerald-400">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-white">تم الدفع بنجاح!</h4>
                <div className="text-xs text-zinc-400">
                  رقم المعاملة: <span className="font-mono text-purple-300 font-bold">{confirmedOrder.orderId}</span>
                </div>
              </div>

              {/* If Fawry was selected, display the reference code */}
              {confirmedOrder.fawryRefNumber && (
                <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-800/40 space-y-2">
                  <div className="text-xs text-amber-300 font-bold">كود فوري المرجعي (Fawry Pay Code):</div>
                  <div className="flex items-center justify-between bg-black/40 p-3 rounded-lg border border-amber-900/30">
                    <span className="font-mono text-xl font-extrabold text-amber-400 tracking-wider">
                      {confirmedOrder.fawryRefNumber}
                    </span>
                    <button
                      onClick={() => copyToClipboard(confirmedOrder.fawryRefNumber || '', 'fawry')}
                      className="px-2.5 py-1 text-xs bg-amber-900/50 text-amber-200 rounded hover:bg-amber-800 transition-colors"
                    >
                      {copiedKey === 'fawry' ? 'تم النسخ!' : 'نسخ الكود'}
                    </button>
                  </div>
                  <p className="text-[11px] text-zinc-400">
                    صالح لمدة 48 ساعة. توجه لأي ماكينة فوري واطلب سداد كود الخدمة (788) برقم الكود أعلاه.
                  </p>
                </div>
              )}

              {/* Digital License Keys & Download Links */}
              <div className="space-y-3">
                <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                  <Key className="w-4 h-4 text-purple-400" />
                  <span>مفاتيح التراخيص وروابط التحميل الفورية:</span>
                </div>

                <div className="space-y-2.5">
                  {confirmedOrder.licenseKeys.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-[#131122] border border-purple-900/30 space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-white">{item.toolName}</span>
                        <span className="text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                          ترخيص نشط
                        </span>
                      </div>

                      <div className="flex items-center justify-between bg-[#0a0814] p-2.5 rounded-lg border border-zinc-800 font-mono text-xs text-purple-300">
                        <span className="truncate pr-2">{item.key}</span>
                        <button
                          onClick={() => copyToClipboard(item.key, item.toolId)}
                          className="px-2 py-1 text-[11px] text-zinc-400 hover:text-white bg-zinc-800/60 rounded transition-colors shrink-0 flex items-center gap-1 cursor-pointer"
                        >
                          {copiedKey === item.toolId ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span className="text-emerald-400">تم النسخ</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>نسخ</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] text-zinc-400">حزمة البرمجيات والملفات:</span>
                        <button
                          onClick={() => {
                            alert(`جاري بدء تنزيل حزمة: ${item.toolName}\nالرابط: ${item.downloadUrl}`);
                          }}
                          className="px-3 py-1 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-500 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>تحميل الحزمة ZIP</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={downloadReceipt}
                  className="flex-1 py-3 text-xs font-semibold text-zinc-200 bg-[#161426] border border-zinc-800 rounded-xl hover:bg-[#1d1b32] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Receipt className="w-4 h-4 text-purple-400" />
                  <span>تنزيل الفاتورة الإلكترونية TXT</span>
                </button>

                <button
                  onClick={onClose}
                  className="flex-1 py-3 text-xs font-bold text-white bg-purple-600 rounded-xl hover:bg-purple-500 transition-colors cursor-pointer"
                >
                  العودة للمتجر
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
