import React, { useState, useMemo, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { FilterBar } from './components/FilterBar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AIAdvisorModal } from './components/AIAdvisorModal';
import { PublishToolModal } from './components/PublishToolModal';
import { Footer } from './components/Footer';
import { INITIAL_TOOLS } from './data/toolsData';
import { ToolItem, CartItem, OrderSuccessData } from './types';
import { Sparkles, ShoppingBag, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [tools, setTools] = useState<ToolItem[]>(() => {
    const saved = localStorage.getItem('appsouq_tools');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_TOOLS;
      }
    }
    return INITIAL_TOOLS;
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('appsouq_cart');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');

  // Modals state
  const [selectedTool, setSelectedTool] = useState<ToolItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);
  const [isPublishOpen, setIsPublishOpen] = useState(false);
  const [checkoutDiscount, setCheckoutDiscount] = useState(0);

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('appsouq_tools', JSON.stringify(tools));
  }, [tools]);

  useEffect(() => {
    localStorage.setItem('appsouq_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAddToCart = (tool: ToolItem, license: 'standard' | 'commercial' | 'source_code' = 'commercial') => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.tool.id === tool.id && item.selectedLicense === license
      );
      if (existingIdx >= 0) {
        const next = [...prev];
        next[existingIdx].quantity += 1;
        return next;
      }
      return [...prev, { tool, quantity: 1, selectedLicense: license }];
    });
    showToast(`تمت إضافة "${tool.nameAr}" إلى السلة بنجاح!`);
  };

  const handleRemoveCartItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleBuyNow = (tool: ToolItem, license: 'standard' | 'commercial' | 'source_code' = 'commercial') => {
    handleAddToCart(tool, license);
    setIsCheckoutOpen(true);
  };

  const handleProceedCheckout = (discountPercent: number) => {
    setCheckoutDiscount(discountPercent);
    setIsCheckoutOpen(true);
  };

  const handleOrderCompleted = (order: OrderSuccessData) => {
    // Clear cart after order confirmation
    setCartItems([]);
    showToast(`تم تأكيد الطلب بنجاح! رقم الفاتورة: ${order.orderId}`);
  };

  const handleToolPublished = (newTool: ToolItem) => {
    setTools((prev) => [newTool, ...prev]);
    showToast(`تم إدراج أداة "${newTool.nameAr}" في الكتالوج بنجاح!`);
  };

  // Filtered & Sorted Tools
  const filteredTools = useMemo(() => {
    return tools.filter((t) => {
      const matchesCategory = activeCategory === 'all' || t.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        t.nameAr.toLowerCase().includes(q) ||
        t.name.toLowerCase().includes(q) ||
        t.descriptionAr.toLowerCase().includes(q) ||
        t.features.some((f) => f.toLowerCase().includes(q)) ||
        t.techStack.some((tech) => tech.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [tools, activeCategory, searchQuery]);

  const sortedTools = useMemo(() => {
    const list = [...filteredTools];
    switch (sortBy) {
      case 'rating':
        return list.sort((a, b) => b.rating - a.rating);
      case 'price_low':
        return list.sort((a, b) => a.priceEGP - b.priceEGP);
      case 'price_high':
        return list.sort((a, b) => b.priceEGP - a.priceEGP);
      case 'popular':
      default:
        return list.sort((a, b) => b.downloadsCount - a.downloadsCount);
    }
  }, [filteredTools, sortBy]);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div id="home" className="min-h-screen bg-[#09090e] text-zinc-100 flex flex-col font-sans selection:bg-purple-600 selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 flex items-center gap-2 px-4 py-3 bg-[#131122] border border-purple-500/50 rounded-xl shadow-2xl text-xs font-semibold text-white animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Bar Contract (3 zones) */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        onOpenPublish={() => setIsPublishOpen(true)}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      {/* Hero Banner with Visual Showcase & Search */}
      <HeroBanner
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        onOpenPublish={() => setIsPublishOpen(true)}
      />

      {/* Main Marketplace Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8">
        {/* Category tabs & Sorting controls */}
        <FilterBar
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
          totalCount={sortedTools.length}
        />

        {/* Product Grid (3-column desktop, 2-column tablet) */}
        {sortedTools.length === 0 ? (
          <div className="text-center py-20 space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-purple-950/40 border border-purple-800/30 flex items-center justify-center text-purple-400">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-white">لم يتم العثور على أدوات مطابقة</h3>
            <p className="text-xs text-zinc-400 max-w-md mx-auto">
              جرب تغيير كلمات البحث، أو اختر تصنيفاً آخر، أو استخدم مستشار الذكاء الاصطناعي لمساعدتك في إيجاد الأداة المناسبة.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-purple-600 rounded-lg hover:bg-purple-500 transition-colors cursor-pointer"
            >
              عرض جميع التطبيقات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-6">
            {sortedTools.map((tool) => (
              <ProductCard
                key={tool.id}
                tool={tool}
                onSelect={(t) => setSelectedTool(t)}
                onAddToCart={(t) => handleAddToCart(t)}
                onQuickDemo={(t) => setSelectedTool(t)}
              />
            ))}
          </div>
        )}

        {/* Egyptian Payment Guarantee Banner */}
        <section className="mt-16 p-6 md:p-8 rounded-2xl bg-gradient-to-r from-purple-950/30 via-[#100e1c] to-purple-950/20 border border-purple-800/30">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-right">
              <div className="text-xs font-bold text-purple-400 flex items-center justify-center md:justify-start gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>دفع مباشر دون الحاجة لبطاقات ائتمان دولية</span>
              </div>
              <h3 className="text-lg md:text-xl font-extrabold text-white">
                ادفع بالجنيه المصري عبر محفظتك المفضلة واستلم الكود فورياً
              </h3>
              <p className="text-xs text-zinc-400 max-w-xl">
                ندعم فودافون كاش، اتصالات كاش، أورنج كاش، وي كاش، وماكينات فوري في جميع محافظات مصر، بالإضافة إلى التحويل اللحظي عبر إنستاباي.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => setIsAdvisorOpen(true)}
                className="px-5 py-2.5 text-xs font-bold text-white bg-purple-600 rounded-xl hover:bg-purple-500 transition-colors inline-flex items-center gap-2 shadow-lg shadow-purple-900/40 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>تحدث مع المستشار الذكي</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Product Detail PDP Modal */}
      <ProductDetailModal
        tool={selectedTool}
        onClose={() => setSelectedTool(null)}
        onAddToCart={(t, lic) => handleAddToCart(t, lic)}
        onBuyNow={(t, lic) => handleBuyNow(t, lic)}
      />

      {/* Slide-out Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemoveItem={handleRemoveCartItem}
        onProceedCheckout={handleProceedCheckout}
      />

      {/* Egyptian Payment Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        discountPercent={checkoutDiscount}
        onOrderCompleted={handleOrderCompleted}
      />

      {/* AI Advisor Modal */}
      <AIAdvisorModal
        isOpen={isAdvisorOpen}
        onClose={() => setIsAdvisorOpen(false)}
        tools={tools}
        onSelectTool={(t) => setSelectedTool(t)}
        onAddToCart={(t) => handleAddToCart(t)}
      />

      {/* Publish Custom Tool Modal */}
      <PublishToolModal
        isOpen={isPublishOpen}
        onClose={() => setIsPublishOpen(false)}
        onToolPublished={handleToolPublished}
      />

      {/* Editorial Footer */}
      <Footer
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        onOpenPublish={() => setIsPublishOpen(true)}
      />
    </div>
  );
}
