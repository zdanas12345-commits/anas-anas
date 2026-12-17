import React, { useState } from 'react';
import {
  BarChart3,
  Copy,
  Download,
  ExternalLink,
  Plus,
  Search,
  Ticket,
  UserCheck,
  Zap,
} from 'lucide-react';
import { CouponItem, StoreDesignConfig, StoreProfile } from '../types';
import { WhatsAppIcon } from './Icons';

export function MarketingView({
  store,
  onToggleOffer,
}: {
  store: StoreProfile;
  onToggleOffer: (offerId: string) => void;
}) {
  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm">
        <h1 className="text-xl font-extrabold text-gray-900">العروض والـ Up Sells</h1>
        <p className="text-xs text-gray-500 mt-1">
          ارفع قيمة السلة عبر اقتراح منتجات مكملة تلقائياً عند إتمام الطلب أو عبر بوت واتساب.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {store.offers.length === 0 ? (
          <div className="md:col-span-2 bg-white rounded-2xl p-10 border border-gray-200 text-center">
            <Zap className="w-8 h-8 text-gray-300 mx-auto mb-2" />
            <p className="text-sm font-bold text-gray-600">لا توجد عروض Up Sell مفعلة حالياً</p>
          </div>
        ) : (
          store.offers.map((offer) => (
            <div
              key={offer.id}
              className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold text-pink-600">
                    خصم {offer.discountPercent}% تلقائي
                  </span>
                  <h3 className="text-sm font-bold text-gray-900 mt-0.5">{offer.title}</h3>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={offer.active}
                    onChange={() => onToggleOffer(offer.id)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600" />
                </label>
              </div>
              <div className="text-xs text-gray-600 space-y-1 bg-slate-50 p-3 rounded-xl border border-gray-100">
                <div>
                  <span className="text-gray-400">عند شراء: </span>
                  <span className="font-semibold text-gray-800">{offer.triggerProduct}</span>
                </div>
                <div>
                  <span className="text-gray-400">يقترح المتجر: </span>
                  <span className="font-semibold text-emerald-700">{offer.upsellProduct}</span>
                </div>
              </div>
              <div className="text-xs font-bold text-gray-500 tabular-nums">
                تم تحويل {offer.conversions} طلبية إضافية عبر هذا العرض
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export function CouponsView({
  store,
  onAddCoupon,
  onToggleCoupon,
  onShowToast,
}: {
  store: StoreProfile;
  onAddCoupon: (coupon: Omit<CouponItem, 'id' | 'usageCount' | 'active'>) => void;
  onToggleCoupon: (couponId: string) => void;
  onShowToast: (msg: string) => void;
}) {
  const [code, setCode] = useState('');
  const [discountLabel, setDiscountLabel] = useState('خصم 15%');
  const [maxUsage, setMaxUsage] = useState('50');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    onAddCoupon({
      code: code.trim().toUpperCase(),
      discountLabel: discountLabel.trim() || 'خصم 10%',
      maxUsage: Math.max(1, Number(maxUsage) || 50),
      expiresAt: '2027-06-30',
    });
    setCode('');
  };

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm">
        <h1 className="text-xl font-extrabold text-gray-900">الكوبونات والخصومات</h1>
        <p className="text-xs text-gray-500 mt-1">
          أنشئ أكواد خصم يقبلها المتجر وبوت واتساب الذكي تلقائياً.
        </p>

        <form
          onSubmit={handleCreate}
          className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-1 md:grid-cols-4 gap-3 items-end"
        >
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">رمز الكوبون</label>
            <input
              type="text"
              required
              dir="ltr"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="BOUZNIKA20"
              className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-latin uppercase focus:outline-none focus:border-brand-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">قيمة الخصم</label>
            <input
              type="text"
              value={discountLabel}
              onChange={(e) => setDiscountLabel(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-brand-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">الحد الأقصى</label>
            <input
              type="number"
              min={1}
              value={maxUsage}
              onChange={(e) => setMaxUsage(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-latin focus:outline-none focus:border-brand-500"
            />
          </div>
          <button
            type="submit"
            className="py-2 px-4 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>إنشاء كوبون</span>
          </button>
        </form>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {store.coupons.length === 0 ? (
          <div className="md:col-span-2 bg-white rounded-2xl p-10 border border-gray-200 text-center">
            <Ticket className="w-8 h-8 text-gray-300 mx-auto mb-2" />
            <p className="text-sm font-bold text-gray-600">لا توجد كوبونات بعد</p>
          </div>
        ) : (
          store.coupons.map((coupon) => (
            <div
              key={coupon.id}
              className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-latin font-extrabold text-sm text-gray-900 bg-slate-100 px-2.5 py-1 rounded-lg">
                    {coupon.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (navigator.clipboard) {
                        navigator.clipboard.writeText(coupon.code).catch(() => {});
                      }
                      onShowToast(`تم نسخ الكوبون ${coupon.code}`);
                    }}
                    className="p-1 text-gray-400 hover:text-gray-800 cursor-pointer"
                    title="نسخ الكود"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs font-bold text-emerald-700">{coupon.discountLabel}</p>
                <p className="text-[11px] text-gray-500 tabular-nums">
                  الاستخدام: {coupon.usageCount} / {coupon.maxUsage} • ينتهي {coupon.expiresAt}
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={coupon.active}
                  onChange={() => onToggleCoupon(coupon.id)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600" />
              </label>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export function CustomersView({
  store,
  onShowToast,
}: {
  store: StoreProfile;
  onShowToast: (msg: string) => void;
}) {
  const [query, setQuery] = useState('');
  const filtered = store.customers.filter(
    (c) =>
      c.name.toLowerCase().includes(query.trim().toLowerCase()) ||
      c.neighborhood.toLowerCase().includes(query.trim().toLowerCase()) ||
      c.phone.includes(query.trim())
  );

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-gray-900">قاعدة العملاء</h1>
          <p className="text-xs text-gray-500 mt-1">
            يتم حفظ بيانات الزبناء وتحديثها تلقائياً من المحادثات والطلبيات.
          </p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="بحث بالاسم، الحي، الهاتف..."
            className="w-full pr-9 pl-3 py-2 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-brand-500"
          />
        </div>
      </section>

      <section className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm">
        {filtered.length === 0 ? (
          <div className="py-12 text-center space-y-2">
            <UserCheck className="w-8 h-8 text-gray-300 mx-auto" />
            <p className="text-sm font-bold text-gray-600">لا توجد نتائج مطابقة</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500">
                  <th className="pb-3 font-semibold">العميل</th>
                  <th className="pb-3 font-semibold">الهاتف</th>
                  <th className="pb-3 font-semibold">الحي / العنوان</th>
                  <th className="pb-3 font-semibold">الطلبيات</th>
                  <th className="pb-3 font-semibold">إجمالي الإنفاق</th>
                  <th className="pb-3 font-semibold">تواصل</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 font-bold text-gray-900">{c.name}</td>
                    <td className="py-3.5 font-latin text-gray-600 tabular-nums" dir="ltr">
                      {c.phone}
                    </td>
                    <td className="py-3.5 text-gray-600">{c.neighborhood}</td>
                    <td className="py-3.5 font-bold font-latin tabular-nums">{c.ordersCount}</td>
                    <td className="py-3.5 font-extrabold text-emerald-700 font-latin tabular-nums" dir="ltr">
                      {c.totalSpentMad} MAD
                    </td>
                    <td className="py-3.5">
                      <button
                        type="button"
                        onClick={() => onShowToast(`تم فتح محادثة واتساب مع ${c.name}`)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-[11px] cursor-pointer"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5" />
                        <span>رسالة</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export function StoreDesignView({
  store,
  onSaveDesign,
  onOpenPreview,
}: {
  store: StoreProfile;
  onSaveDesign: (design: StoreDesignConfig) => void;
  onOpenPreview: () => void;
}) {
  const [form, setForm] = useState<StoreDesignConfig>(store.design);

  React.useEffect(() => {
    setForm(store.design);
  }, [store.id, store.design]);

  const colors = ['#059669', '#db2777', '#0284c7', '#7c3aed', '#111827'];

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-gray-900">تخصيص واجهة المتجر</h1>
          <p className="text-xs text-gray-500 mt-1">
            تحكم في ألوان متجرك، شريط الإعلانات العلوي، وإعدادات التوصيل داخل بوزنيقة.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenPreview}
          className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer self-start md:self-auto"
        >
          <span>معاينة المتجر مباشرة</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </section>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSaveDesign(form);
        }}
        className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm space-y-5"
      >
        <div>
          <label className="block text-xs font-bold text-gray-800 mb-2">اللون الرئيسي للمتجر</label>
          <div className="flex items-center gap-3">
            {colors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setForm((f) => ({ ...f, accentColor: c }))}
                className={`w-9 h-9 rounded-xl border-2 transition cursor-pointer ${
                  form.accentColor === c ? 'border-gray-900 scale-110' : 'border-transparent'
                }`}
                style={{ backgroundColor: c }}
                aria-label={`اختر اللون ${c}`}
              />
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-800 mb-1.5">
            نص شريط الإعلان العلوي
          </label>
          <input
            type="text"
            value={form.announcementText}
            onChange={(e) => setForm((f) => ({ ...f, announcementText: e.target.value }))}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-brand-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-800 mb-1.5">
              رسوم التوصيل المحلي (MAD)
            </label>
            <input
              type="number"
              min={0}
              value={form.deliveryFeeMad}
              onChange={(e) =>
                setForm((f) => ({ ...f, deliveryFeeMad: Number(e.target.value) || 0 }))
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-latin"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-800 mb-1.5">
              التوصيل المجاني ابتداءً من (MAD)
            </label>
            <input
              type="number"
              min={0}
              value={form.freeDeliveryThresholdMad}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  freeDeliveryThresholdMad: Number(e.target.value) || 0,
                }))
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-latin"
            />
          </div>
        </div>

        <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-gray-200/80">
          <div>
            <h3 className="text-xs font-bold text-gray-900">زر الطلب السريع عبر واتساب</h3>
            <p className="text-[11px] text-gray-500 mt-0.5">
              إظهار زر واتساب عائم في صفحات المنتجات لربط الزائر مباشرة مع البوت.
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={form.showWhatsAppFloatingBtn}
              onChange={(e) =>
                setForm((f) => ({ ...f, showWhatsAppFloatingBtn: e.target.checked }))
              }
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600" />
          </label>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-bold transition cursor-pointer"
        >
          حفظ إعدادات الواجهة
        </button>
      </form>
    </div>
  );
}

export function AnalyticsView({ store }: { store: StoreProfile }) {
  const totalOrders = store.orders.length;
  const whatsappOrders = store.orders.filter((o) => o.source === 'واتساب البوت').length;
  const conversionRate = totalOrders > 0 ? Math.round((whatsappOrders / totalOrders) * 100) : 0;

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm">
        <h1 className="text-xl font-extrabold text-gray-900">إحصائيات وتقارير</h1>
        <p className="text-xs text-gray-500 mt-1">
          قياس أداء قنوات البيع ومعدل تحويل محادثات الواتساب إلى طلبيات مؤكدة.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
          <span className="text-xs font-semibold text-gray-500">حصة بوت واتساب من المبيعات</span>
          <div className="mt-2 text-3xl font-extrabold text-emerald-700 font-latin tabular-nums">
            {conversionRate}%
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {whatsappOrders} من أصل {totalOrders} طلبيات
          </p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
          <span className="text-xs font-semibold text-gray-500">متوسط قيمة الطلبية</span>
          <div className="mt-2 text-3xl font-extrabold text-gray-900 font-latin tabular-nums" dir="ltr">
            {totalOrders > 0
              ? Math.round(
                  store.orders.reduce((s, o) => s + o.totalMad, 0) / totalOrders
                )
              : 0}{' '}
            MAD
          </div>
          <p className="text-xs text-gray-500 mt-2">يشمل عروض Up Sell</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
          <span className="text-xs font-semibold text-gray-500">سرعة استجابة البوت</span>
          <div className="mt-2 text-3xl font-extrabold text-purple-700 font-latin tabular-nums">
            1.4s
          </div>
          <p className="text-xs text-gray-500 mt-2">رد تلقائي فوري 24/7</p>
        </div>
      </section>

      <section className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-brand-600" />
          <h2 className="text-base font-bold text-gray-900">توزيع المبيعات حسب أحياء بوزنيقة</h2>
        </div>
        <div className="space-y-3">
          {[
            { area: 'حي الرياض', share: 42 },
            { area: 'شاطئ بوزنيقة والإقامات', share: 28 },
            { area: 'شارع الحسن الثاني والمركز', share: 19 },
            { area: 'تجزئة الوفاق والأمل', share: 11 },
          ].map((row) => (
            <div key={row.area} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-gray-700">
                <span>{row.area}</span>
                <span className="font-latin tabular-nums">{row.share}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-brand-600 rounded-full"
                  style={{ width: `${row.share}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function BillingView({
  store,
  onOpenRecharge,
  onShowToast,
}: {
  store: StoreProfile;
  onOpenRecharge: () => void;
  onShowToast: (msg: string) => void;
}) {
  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-gray-900">الفواتير والعمولات</h1>
          <p className="text-xs text-gray-500 mt-1">
            الرصيد المتاح: <strong className="font-latin">{store.availableBalanceMad.toFixed(2)} MAD</strong> • مستحق الدفع:{' '}
            <strong className="font-latin">{store.dueBalanceMad.toFixed(2)} MAD</strong>
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenRecharge}
          className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-bold cursor-pointer self-start md:self-auto"
        >
          شحن رصيد المتجر
        </button>
      </section>

      <section className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm">
        {store.invoices.length === 0 ? (
          <p className="text-xs text-gray-400 text-center py-8">لا توجد فواتير مسجلة بعد.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500">
                  <th className="pb-3 font-semibold">المرجع</th>
                  <th className="pb-3 font-semibold">التاريخ</th>
                  <th className="pb-3 font-semibold">البيان</th>
                  <th className="pb-3 font-semibold">المبلغ</th>
                  <th className="pb-3 font-semibold">الحالة</th>
                  <th className="pb-3 font-semibold">الإيصال</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {store.invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 font-bold font-latin text-gray-900">{inv.reference}</td>
                    <td className="py-3.5 font-latin text-gray-500 tabular-nums">{inv.date}</td>
                    <td className="py-3.5 text-gray-700">{inv.description}</td>
                    <td className="py-3.5 font-extrabold font-latin tabular-nums" dir="ltr">
                      {inv.amountMad.toFixed(2)} MAD
                    </td>
                    <td className="py-3.5">
                      <span
                        className={`px-2 py-0.5 rounded font-bold text-[11px] ${
                          inv.status === 'معلقة'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {inv.status}
                      </span>
                    </td>
                    <td className="py-3.5">
                      <button
                        type="button"
                        onClick={() => onShowToast(`تم تحميل فاتورة ${inv.reference}`)}
                        className="text-gray-500 hover:text-gray-900 inline-flex items-center gap-1 font-bold cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export function AccountSettingsView({ onShowToast }: { onShowToast: (msg: string) => void }) {
  const [ownerName, setOwnerName] = useState('ANAS');
  const [email, setEmail] = useState('anasziadi2005@gmail.com');
  const [city, setCity] = useState('بوزنيقة، جهة الدار البيضاء - سطات');

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm">
        <h1 className="text-xl font-extrabold text-gray-900">إدارة الحساب</h1>
        <p className="text-xs text-gray-500 mt-1">
          بيانات التاجر المعتمد على منصة bouznikamarket.online.
        </p>
      </section>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onShowToast('تم تحديث بيانات حساب التاجر بنجاح!');
        }}
        className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm space-y-4 max-w-2xl"
      >
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">اسم التاجر</label>
          <input
            type="text"
            value={ownerName}
            onChange={(e) => setOwnerName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-latin"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">البريد الإلكتروني</label>
          <input
            type="email"
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-latin text-left"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">المدينة والجهة</label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-xs font-bold cursor-pointer"
        >
          حفظ التغييرات
        </button>
      </form>
    </div>
  );
}
