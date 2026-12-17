import React from 'react';
import { ArrowUpLeft, Bot, Package, ShoppingBag, TrendingUp, Users } from 'lucide-react';
import { NavTab, StoreProfile } from '../types';
import { SafeImage } from './Icons';

interface DashboardOverviewProps {
  store: StoreProfile;
  onNavigate: (tab: NavTab) => void;
  onOpenStorePreview: () => void;
}

export function DashboardOverview({
  store,
  onNavigate,
  onOpenStorePreview,
}: DashboardOverviewProps) {
  const totalRevenue = store.orders
    .filter((o) => o.status !== 'ملغاة')
    .reduce((acc, o) => acc + o.totalMad, 0);
  const newOrdersCount = store.orders.filter((o) => o.status === 'جديدة').length;

  const weeklySales = [
    { day: 'السبت', value: 620 },
    { day: 'الأحد', value: 890 },
    { day: 'الإثنين', value: 740 },
    { day: 'الثلاثاء', value: 1120 },
    { day: 'الأربعاء', value: 980 },
    { day: 'الخميس', value: 1350 },
    { day: 'الجمعة', value: 1480 },
  ];
  const maxSale = Math.max(...weeklySales.map((d) => d.value), 1);

  return (
    <div className="space-y-6">
      {/* Top Welcome Banner */}
      <section className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl lg:text-2xl font-extrabold text-gray-900">
            نظرة عامة على متجر {store.name}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            ملخص الأداء التجاري اليومي في سوق بوزنيقة الرقمي وإحصائيات المبيعات المباشرة.
          </p>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('whatsapp-bot')}
            className="px-4 py-2 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
          >
            <Bot className="w-4 h-4" />
            <span>إدارة بوت واتساب</span>
          </button>
          <button
            type="button"
            onClick={onOpenStorePreview}
            className="px-4 py-2 rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
          >
            <span>معاينة المتجر</span>
            <ArrowUpLeft className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* KPI Row */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">إجمالي المبيعات</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-gray-900 font-latin tabular-nums" dir="ltr">
            {totalRevenue.toFixed(2)} MAD
          </div>
          <p className="text-xs text-emerald-600 font-semibold mt-2">
            +18% مقارنة بالأسبوع الماضي
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">الطلبيات الجديدة</span>
            <ShoppingBag className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-gray-900 font-latin tabular-nums">
            {newOrdersCount}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('orders')}
            className="text-xs text-brand-600 hover:underline font-semibold mt-2 cursor-pointer"
          >
            مراجعة الطلبيات الآن
          </button>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">المنتجات النشطة</span>
            <Package className="w-4 h-4 text-pink-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-gray-900 font-latin tabular-nums">
            {store.products.length}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="text-xs text-brand-600 hover:underline font-semibold mt-2 cursor-pointer"
          >
            تحديث المخزون
          </button>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">قاعدة العملاء</span>
            <Users className="w-4 h-4 text-purple-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-gray-900 font-latin tabular-nums">
            {store.customers.length}
          </div>
          <p className="text-xs text-gray-500 font-medium mt-2">عملاء بوزنيقة والنواحي</p>
        </div>
      </section>

      {/* Weekly Sales Chart + Top Products */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-gray-900">تطور المبيعات الأسبوعي (MAD)</h2>
              <p className="text-xs text-gray-500">مبيعات المتجر وبوت واتساب خلال آخر 7 أيام</p>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg tabular-nums">
              7,180 MAD
            </span>
          </div>

          <div className="h-56 flex items-end justify-between gap-3 pt-6">
            {weeklySales.map((day) => {
              const heightPct = Math.round((day.value / maxSale) * 100);
              return (
                <div key={day.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[11px] font-bold text-gray-600 font-latin tabular-nums">
                    {day.value}
                  </span>
                  <div className="w-full max-w-[44px] bg-slate-100 rounded-t-xl h-full flex items-end overflow-hidden">
                    <div
                      className="w-full bg-gradient-to-t from-brand-600 to-brand-400 rounded-t-xl transition-all duration-300"
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-gray-500">{day.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h2 className="text-base font-bold text-gray-900">الأكثر مبيعاً</h2>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="text-xs font-bold text-brand-600 hover:underline cursor-pointer"
            >
              عرض الكل
            </button>
          </div>
          {store.products.length === 0 ? (
            <p className="text-xs text-gray-400 py-8 text-center">لا توجد منتجات مضافة بعد.</p>
          ) : (
            <div className="space-y-3">
              {store.products.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-50 border border-gray-100"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      className="w-11 h-11 rounded-lg object-cover shrink-0 border border-gray-200"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-gray-900 truncate">{product.name}</p>
                      <p className="text-[11px] text-gray-500 tabular-nums">
                        {product.soldCount} مبيعة • المخزون {product.stock}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-emerald-700 font-latin tabular-nums shrink-0" dir="ltr">
                    {product.priceMad} MAD
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
