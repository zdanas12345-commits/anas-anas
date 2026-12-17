/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { INITIAL_STORES } from './data/mockStores';
import {
  BotBehaviorSettings,
  CouponItem,
  NavTab,
  NotificationItem,
  OrderItem,
  OrderStatus,
  ProductItem,
  StoreDesignConfig,
  StoreProfile,
} from './types';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { NotificationDrawer } from './components/NotificationDrawer';
import { WhatsAppBotView } from './components/WhatsAppBotView';
import { DashboardOverview } from './components/DashboardOverview';
import { OrdersView } from './components/OrdersView';
import { ProductsView } from './components/ProductsView';
import {
  AccountSettingsView,
  AnalyticsView,
  BillingView,
  CouponsView,
  CustomersView,
  MarketingView,
  StoreDesignView,
} from './components/MarketingAndStoreViews';
import {
  NewStoreModal,
  RechargeModal,
  StorefrontPreviewModal,
  SupportModal,
} from './components/Modals';

export default function App() {
  const [stores, setStores] = useState<StoreProfile[]>(INITIAL_STORES);
  const [activeStoreId, setActiveStoreId] = useState<string>(INITIAL_STORES[0].id);
  const [activeTab, setActiveTab] = useState<NavTab>('whatsapp-bot');
  const [language, setLanguage] = useState<'ar' | 'fr'>('ar');

  // Notification slide drawer open by default on lg desktop matching Stitch layout
  const [notificationsOpen, setNotificationsOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Modals
  const [rechargeOpen, setRechargeOpen] = useState(false);
  const [newStoreOpen, setNewStoreOpen] = useState(false);
  const [storePreviewOpen, setStorePreviewOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const activeStore = stores.find((s) => s.id === activeStoreId) ?? stores[0];
  const newOrdersCount = activeStore.orders.filter((o) => o.status === 'جديدة').length;
  const unreadNotifsCount = notifications.filter((n) => n.unread).length;

  const updateActiveStore = (updater: (store: StoreProfile) => StoreProfile) => {
    setStores((prev) =>
      prev.map((store) => (store.id === activeStore.id ? updater(store) : store))
    );
  };

  const pushNotification = (
    title: string,
    description: string,
    type: NotificationItem['type']
  ) => {
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title,
        description,
        time,
        unread: true,
        type,
      },
      ...prev,
    ]);
  };

  // Bot Handlers
  const handleToggleBot = (enabled: boolean) => {
    updateActiveStore((s) => ({ ...s, botEnabled: enabled }));
    showToast(enabled ? 'تم تفعيل بوت واتساب الذكي!' : 'تم إيقاف البوت مؤقتاً');
  };

  const handleConnectPhone = (phone: string) => {
    updateActiveStore((s) => ({
      ...s,
      whatsappPhone: phone,
      botEnabled: true,
    }));
    showToast('تم ربط وتفعيل البوت برقم الهاتف بنجاح!');
  };

  const handleToggleBehavior = (key: keyof BotBehaviorSettings) => {
    updateActiveStore((s) => ({
      ...s,
      botSettings: {
        ...s.botSettings,
        [key]: !s.botSettings[key],
      },
    }));
    showToast('تم تحديث إعدادات سلوك البوت');
  };

  const handleSimulateMessage = (messageText: string) => {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
    const isAppointment =
      messageText.includes('موعد') ||
      messageText.includes('استشارة') ||
      messageText.includes('الساعة');
    const isInquiry =
      messageText.includes('بشحال') ||
      messageText.includes('التوصيل') ||
      messageText.includes('واش');

    const extractedNameMatch = messageText.match(/الاسم\s+([^\s،.]+(?:\s+[^\s،.]+)?)/);
    const customerName = extractedNameMatch ? extractedNameMatch[1] : 'زبون واتساب';

    const orderNum = `#${1043 + activeStore.orders.length}`;
    const customerMsgId = `msg-c-${Date.now()}`;
    const botMsgId = `msg-b-${Date.now() + 1}`;
    const sysMsgId = `msg-s-${Date.now() + 2}`;

    let botReply = '';
    let systemNote = '';

    if (isAppointment) {
      botReply = `مرحباً ${customerName}! تم تأكيد حجز موعدك بنجاح. سيصلك تذكير تلقائي قبل الموعد بساعة عبر واتساب.`;
      systemNote = `تم حجز الموعد وإضافته إلى جدول المواعيد (${customerName}).`;
    } else if (isInquiry && !messageText.includes('نطلب')) {
      botReply = `التوصيل داخل بوزنيقة بـ ${activeStore.design.deliveryFeeMad} درهم ومجاني للطلبيات فوق ${activeStore.design.freeDeliveryThresholdMad} درهم، مع الدفع عند الاستلام!`;
      systemNote = `تم الرد على استفسار التوصيل والدفع تلقائياً.`;
    } else {
      const firstProduct = activeStore.products[0];
      const productName = firstProduct ? firstProduct.name : 'منتج من المتجر';
      const price = firstProduct ? firstProduct.priceMad : 200;

      botReply = `أهلاً بك ${customerName}! تم تسجيل طلبيتك بنجاح (${orderNum}) وتأكيد التوصيل في بوزنيقة. شكراً لثقتك بمتجر ${activeStore.name}.`;
      systemNote = `تم استخراج الطلبية ${orderNum} وإضافتها تلقائياً إلى جدول الطلبيات.`;

      const newOrder: OrderItem = {
        id: `ord-${Date.now()}`,
        orderNumber: orderNum,
        customerName,
        phone: '+212661009988',
        address: 'بوزنيقة',
        itemsSummary: `1 × ${productName}`,
        totalMad: price,
        status: 'جديدة',
        source: 'واتساب البوت',
        createdAt: `اليوم ${timeStr}`,
      };

      updateActiveStore((s) => ({
        ...s,
        orders: [newOrder, ...s.orders],
      }));

      pushNotification(
        `طلبية جديدة ${orderNum}`,
        `${customerName} طلب ${productName} عبر بوت واتساب`,
        'order'
      );
    }

    updateActiveStore((s) => ({
      ...s,
      botMetrics: {
        analyzedMessages: s.botMetrics.analyzedMessages + 1,
        sortedOrders:
          !isAppointment && (!isInquiry || messageText.includes('نطلب'))
            ? s.botMetrics.sortedOrders + 1
            : s.botMetrics.sortedOrders,
        bookedAppointments: isAppointment
          ? s.botMetrics.bookedAppointments + 1
          : s.botMetrics.bookedAppointments,
        followedUpCustomers: s.botMetrics.followedUpCustomers + 1,
      },
      chatHistory: [
        ...s.chatHistory,
        {
          id: customerMsgId,
          sender: 'customer',
          senderLabel: `الزبون (+212661009988) • ${timeStr}`,
          text: messageText,
          timestamp: timeStr,
        },
        {
          id: botMsgId,
          sender: 'bot',
          senderLabel: `بوت واتساب الذكي • رد فوري (1.2 ث)`,
          text: botReply,
          timestamp: timeStr,
        },
        {
          id: sysMsgId,
          sender: 'system',
          senderLabel: 'تحليل البوت',
          text: systemNote,
          timestamp: timeStr,
        },
      ],
      operations: [
        {
          id: `op-${Date.now()}`,
          customerName,
          type: isAppointment ? 'موعد' : isInquiry && !messageText.includes('نطلب') ? 'استفسار' : 'طلبية',
          details: messageText.slice(0, 38) + (messageText.length > 38 ? '...' : ''),
          status: isAppointment ? 'مؤكد' : isInquiry && !messageText.includes('نطلب') ? 'تم الرد' : 'مسجلة',
          time: timeStr,
        },
        ...s.operations,
      ],
    }));
  };

  // Store & Catalog Handlers
  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    updateActiveStore((s) => ({
      ...s,
      orders: s.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
    }));
    showToast(`تم تحديث حالة الطلبية إلى "${status}"`);
  };

  const handleAdjustStock = (productId: string, delta: number) => {
    updateActiveStore((s) => ({
      ...s,
      products: s.products.map((p) =>
        p.id === productId ? { ...p, stock: Math.max(0, p.stock + delta) } : p
      ),
    }));
  };

  const handleToggleProductActive = (productId: string) => {
    updateActiveStore((s) => ({
      ...s,
      products: s.products.map((p) =>
        p.id === productId ? { ...p, active: !p.active } : p
      ),
    }));
    showToast('تم تحديث حالة عرض المنتج');
  };

  const handleAddProduct = (
    product: Omit<ProductItem, 'id' | 'soldCount' | 'active'>
  ) => {
    updateActiveStore((s) => ({
      ...s,
      products: [
        {
          ...product,
          id: `prod-${Date.now()}`,
          soldCount: 0,
          active: true,
        },
        ...s.products,
      ],
    }));
    showToast('تمت إضافة المنتج إلى الكتالوج بنجاح');
  };

  const handleToggleOffer = (offerId: string) => {
    updateActiveStore((s) => ({
      ...s,
      offers: s.offers.map((o) => (o.id === offerId ? { ...o, active: !o.active } : o)),
    }));
    showToast('تم تحديث حالة العرض');
  };

  const handleAddCoupon = (
    coupon: Omit<CouponItem, 'id' | 'usageCount' | 'active'>
  ) => {
    updateActiveStore((s) => ({
      ...s,
      coupons: [
        {
          ...coupon,
          id: `coup-${Date.now()}`,
          usageCount: 0,
          active: true,
        },
        ...s.coupons,
      ],
    }));
    showToast(`تم إنشاء الكوبون ${coupon.code}`);
  };

  const handleToggleCoupon = (couponId: string) => {
    updateActiveStore((s) => ({
      ...s,
      coupons: s.coupons.map((c) => (c.id === couponId ? { ...c, active: !c.active } : c)),
    }));
  };

  const handleSaveDesign = (design: StoreDesignConfig) => {
    updateActiveStore((s) => ({ ...s, design }));
    showToast('تم حفظ إعدادات واجهة المتجر');
  };

  const handleRecharge = (amountMad: number, method: string) => {
    updateActiveStore((s) => ({
      ...s,
      availableBalanceMad: s.availableBalanceMad + amountMad,
      invoices: [
        {
          id: `inv-${Date.now()}`,
          reference: `BM-2026-${Math.floor(100 + Math.random() * 899)}`,
          date: '2026-12-17',
          description: `شحن رصيد عبر ${method}`,
          amountMad,
          status: 'مدفوعة',
        },
        ...s.invoices,
      ],
    }));
    pushNotification(
      'تم شحن الرصيد بنجاح',
      `تمت إضافة ${amountMad.toFixed(2)} MAD إلى رصيد ${activeStore.name}`,
      'wallet'
    );
    showToast(`تم شحن ${amountMad} MAD إلى رصيد المتجر بنجاح!`);
  };

  const handleCreateStore = (name: string, slug: string, category: string) => {
    const newId = `store-${Date.now()}`;
    const created: StoreProfile = {
      id: newId,
      name,
      slug,
      categoryLabel: category,
      city: 'بوزنيقة',
      avatarLetter: name.charAt(0).toUpperCase(),
      avatarColorClass: 'bg-brand-600',
      active: true,
      availableBalanceMad: 100,
      dueBalanceMad: 0,
      whatsappPhone: '+212612345678',
      botEnabled: true,
      botSettings: {
        autoReply: true,
        extractOrders: true,
        bookAppointments: true,
        customerFollowup: true,
      },
      botMetrics: {
        analyzedMessages: 0,
        sortedOrders: 0,
        bookedAppointments: 0,
        followedUpCustomers: 0,
      },
      chatHistory: [],
      operations: [],
      orders: [],
      products: [],
      offers: [],
      coupons: [],
      customers: [],
      invoices: [],
      design: {
        accentColor: '#059669',
        announcementText: `مرحباً بكم في ${name} على سوق بوزنيقة الرقمي`,
        deliveryFeeMad: 20,
        freeDeliveryThresholdMad: 300,
        showWhatsAppFloatingBtn: true,
      },
    };
    setStores((prev) => [...prev, created]);
    setActiveStoreId(newId);
    showToast(`تم إنشاء متجر ${name} وتفعيله!`);
  };

  const handlePlaceDemoOrder = (productName: string, priceMad: number) => {
    const orderNum = `#${1043 + activeStore.orders.length}`;
    const newOrder: OrderItem = {
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      customerName: 'زائر المتجر الإلكتروني',
      phone: '+212661445566',
      address: 'حي الرياض، بوزنيقة',
      itemsSummary: `1 × ${productName}`,
      totalMad: priceMad,
      status: 'جديدة',
      source: 'المتجر الإلكتروني',
      createdAt: 'الآن',
    };
    updateActiveStore((s) => ({
      ...s,
      orders: [newOrder, ...s.orders],
    }));
    pushNotification(
      `طلبية متجر جديدة ${orderNum}`,
      `طلب سريع لمنتج ${productName} بقيمة ${priceMad} MAD`,
      'order'
    );
    showToast(`تم إرسال الطلبية ${orderNum} إلى لوحة الطلبيات!`);
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'whatsapp-bot':
        return (
          <WhatsAppBotView
            store={activeStore}
            onToggleBot={handleToggleBot}
            onConnectPhone={handleConnectPhone}
            onToggleBehavior={handleToggleBehavior}
            onSimulateMessage={handleSimulateMessage}
          />
        );
      case 'dashboard':
        return (
          <DashboardOverview
            store={activeStore}
            onNavigate={setActiveTab}
            onOpenStorePreview={() => setStorePreviewOpen(true)}
          />
        );
      case 'orders':
        return (
          <OrdersView
            orders={activeStore.orders}
            onUpdateStatus={handleUpdateOrderStatus}
          />
        );
      case 'products':
        return (
          <ProductsView
            products={activeStore.products}
            onAdjustStock={handleAdjustStock}
            onToggleProductActive={handleToggleProductActive}
            onAddProduct={handleAddProduct}
          />
        );
      case 'marketing':
        return (
          <MarketingView store={activeStore} onToggleOffer={handleToggleOffer} />
        );
      case 'coupons':
        return (
          <CouponsView
            store={activeStore}
            onAddCoupon={handleAddCoupon}
            onToggleCoupon={handleToggleCoupon}
            onShowToast={showToast}
          />
        );
      case 'customers':
        return <CustomersView store={activeStore} onShowToast={showToast} />;
      case 'store-design':
        return (
          <StoreDesignView
            store={activeStore}
            onSaveDesign={handleSaveDesign}
            onOpenPreview={() => setStorePreviewOpen(true)}
          />
        );
      case 'analytics':
        return <AnalyticsView store={activeStore} />;
      case 'billing':
        return (
          <BillingView
            store={activeStore}
            onOpenRecharge={() => setRechargeOpen(true)}
            onShowToast={showToast}
          />
        );
      case 'settings':
        return <AccountSettingsView onShowToast={showToast} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <Header
        stores={stores}
        activeStore={activeStore}
        unreadNotificationsCount={unreadNotifsCount}
        language={language}
        onSelectStore={(id) => {
          setActiveStoreId(id);
          const target = stores.find((s) => s.id === id);
          if (target) showToast(`تم التبديل إلى متجر ${target.name}`);
        }}
        onToggleNotifications={() => setNotificationsOpen((prev) => !prev)}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onOpenRecharge={() => setRechargeOpen(true)}
        onOpenNewStore={() => setNewStoreOpen(true)}
        onOpenStorePreview={() => setStorePreviewOpen(true)}
        onNavigate={setActiveTab}
        onToggleLanguage={() => {
          const next = language === 'ar' ? 'fr' : 'ar';
          setLanguage(next);
          showToast(
            next === 'ar'
              ? 'تم ضبط لغة الواجهة على العربية (MA)'
              : 'Langue définie sur Français (MA) — محتوى السوق بالعربية'
          );
        }}
        onLogout={() => showToast('تم تسجيل الخروج من الجلسة الحالية بأمان')}
        onShowToast={showToast}
      />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          activeTab={activeTab}
          newOrdersCount={newOrdersCount}
          botEnabled={activeStore.botEnabled}
          mobileOpen={mobileMenuOpen}
          onSelectTab={setActiveTab}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onOpenSupport={() => setSupportOpen(true)}
        />

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {renderActiveView()}
        </main>

        <NotificationDrawer
          isOpen={notificationsOpen}
          notifications={notifications}
          onClose={() => setNotificationsOpen(false)}
          onMarkAllRead={() => {
            setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
            showToast('تم تحديد جميع الإشعارات كمقروءة');
          }}
          onClearAll={() => {
            setNotifications([]);
            showToast('تم مسح سجل الإشعارات');
          }}
          onNavigate={(tab) => setActiveTab(tab)}
        />
      </div>

      {/* Modals */}
      <RechargeModal
        isOpen={rechargeOpen}
        storeName={activeStore.name}
        onClose={() => setRechargeOpen(false)}
        onConfirmRecharge={handleRecharge}
      />
      <NewStoreModal
        isOpen={newStoreOpen}
        onClose={() => setNewStoreOpen(false)}
        onCreateStore={handleCreateStore}
      />
      <StorefrontPreviewModal
        isOpen={storePreviewOpen}
        store={activeStore}
        onClose={() => setStorePreviewOpen(false)}
        onPlaceDemoOrder={handlePlaceDemoOrder}
      />
      <SupportModal
        isOpen={supportOpen}
        onClose={() => setSupportOpen(false)}
        onSendMessage={() => showToast('تم إرسال رسالتك إلى مستشار تجار بوزنيقة')}
      />

      {/* Toast Notification */}
      <div
        className={`fixed bottom-5 left-5 z-50 bg-gray-900 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 transition-all duration-300 ${
          toastMessage
            ? 'translate-y-0 opacity-100'
            : 'translate-y-20 opacity-0 pointer-events-none'
        }`}
        role="status"
        aria-live="polite"
      >
        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
        <span className="text-xs font-bold">{toastMessage ?? ''}</span>
      </div>
    </div>
  );
}
