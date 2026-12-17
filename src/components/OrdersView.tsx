import React, { useState } from 'react';
import { Search, ShoppingBag } from 'lucide-react';
import { OrderItem, OrderStatus } from '../types';

interface OrdersViewProps {
  orders: OrderItem[];
  onUpdateStatus: (orderId: string, status: OrderStatus) => void;
}

const STATUS_OPTIONS: OrderStatus[] = [
  'جديدة',
  'قيد التحضير',
  'في التوصيل',
  'مكتملة',
  'ملغاة',
];

export function OrdersView({ orders, onUpdateStatus }: OrdersViewProps) {
  const [statusFilter, setStatusFilter] = useState<'الكل' | OrderStatus>('الكل');
  const [search, setSearch] = useState('');

  const filteredOrders = orders.filter((order) => {
    const matchesStatus = statusFilter === 'الكل' || order.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      order.customerName.toLowerCase().includes(q) ||
      order.orderNumber.toLowerCase().includes(q) ||
      order.address.toLowerCase().includes(q) ||
      order.itemsSummary.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const getBadgeStyle = (status: OrderStatus) => {
    switch (status) {
      case 'جديدة':
        return 'bg-amber-100 text-amber-800';
      case 'قيد التحضير':
        return 'bg-sky-100 text-sky-800';
      case 'في التوصيل':
        return 'bg-purple-100 text-purple-800';
      case 'مكتملة':
        return 'bg-emerald-100 text-emerald-800';
      case 'ملغاة':
        return 'bg-rose-100 text-rose-800';
    }
  };

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-gray-900">إدارة الطلبيات</h1>
          <p className="text-xs text-gray-500 mt-1">
            جميع الطلبيات الواردة من المتجر الإلكتروني وبوت واتساب الذكي في مكان واحد.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث باسم الزبون، رقم الطلبية..."
            className="w-full pr-9 pl-3 py-2 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-brand-500"
          />
        </div>
      </section>

      <section className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm space-y-4">
        {/* Filter Pills / Segmented Controls */}
        <div className="flex flex-wrap items-center gap-2 border-b border-gray-100 pb-4">
          {(['الكل', ...STATUS_OPTIONS] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                statusFilter === status
                  ? 'bg-gray-900 text-white'
                  : 'bg-slate-100 text-gray-600 hover:bg-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {filteredOrders.length === 0 ? (
          <div className="py-12 text-center space-y-2">
            <ShoppingBag className="w-8 h-8 text-gray-300 mx-auto" />
            <p className="text-sm font-bold text-gray-600">لا توجد طلبيات مطابقة</p>
            <p className="text-xs text-gray-400">جرب تغيير فلتر الحالة أو كلمة البحث.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500">
                  <th className="pb-3 font-semibold">رقم الطلبية</th>
                  <th className="pb-3 font-semibold">الزبون والهاتف</th>
                  <th className="pb-3 font-semibold">العنوان</th>
                  <th className="pb-3 font-semibold">المنتجات</th>
                  <th className="pb-3 font-semibold">المبلغ</th>
                  <th className="pb-3 font-semibold">المصدر</th>
                  <th className="pb-3 font-semibold">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/70 transition">
                    <td className="py-3.5 font-extrabold text-gray-900 font-latin tabular-nums">
                      {order.orderNumber}
                    </td>
                    <td className="py-3.5">
                      <div className="font-bold text-gray-900">{order.customerName}</div>
                      <div className="text-[11px] text-gray-500 font-latin" dir="ltr">
                        {order.phone}
                      </div>
                    </td>
                    <td className="py-3.5 text-gray-600">{order.address}</td>
                    <td className="py-3.5 text-gray-700 font-medium">{order.itemsSummary}</td>
                    <td className="py-3.5 font-extrabold text-gray-900 font-latin tabular-nums" dir="ltr">
                      {order.totalMad} MAD
                    </td>
                    <td className="py-3.5">
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                          order.source === 'واتساب البوت'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {order.source}
                      </span>
                    </td>
                    <td className="py-3.5">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          onUpdateStatus(order.id, e.target.value as OrderStatus)
                        }
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border-0 cursor-pointer focus:ring-2 focus:ring-brand-500 ${getBadgeStyle(
                          order.status
                        )}`}
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-white text-gray-900">
                            {opt}
                          </option>
                        ))}
                      </select>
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
