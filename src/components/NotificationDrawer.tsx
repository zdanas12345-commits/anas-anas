import React, { useState } from 'react';
import { Bell, BellOff, CheckCheck, ShoppingBag, Wallet, X } from 'lucide-react';
import { NavTab, NotificationItem } from '../types';
import { WhatsAppIcon } from './Icons';

interface NotificationDrawerProps {
  isOpen: boolean;
  notifications: NotificationItem[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onClearAll: () => void;
  onNavigate: (tab: NavTab) => void;
}

export function NotificationDrawer({
  isOpen,
  notifications,
  onClose,
  onMarkAllRead,
  onClearAll,
  onNavigate,
}: NotificationDrawerProps) {
  const [filterTab, setFilterTab] = useState<'all' | 'unread'>('all');

  if (!isOpen) return null;

  const filtered =
    filterTab === 'unread' ? notifications.filter((n) => n.unread) : notifications;

  const getIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'order':
        return <ShoppingBag className="w-4 h-4 text-pink-600" />;
      case 'wallet':
        return <Wallet className="w-4 h-4 text-emerald-600" />;
      default:
        return <WhatsAppIcon className="w-4 h-4 text-emerald-600" />;
    }
  };

  return (
    <aside className="fixed inset-y-0 left-0 lg:static z-40 w-80 bg-white border-r border-gray-200 flex flex-col shrink-0 shadow-xl">
      {/* Drawer Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-base text-gray-900">
          <Bell className="w-4 h-4 text-pink-600" />
          <span>الإشعارات</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onMarkAllRead}
            className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg transition cursor-pointer"
            title="تحديد الكل كمقروء"
          >
            <CheckCheck className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg transition cursor-pointer"
            title="إخفاء"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between border-b border-gray-200 px-4">
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setFilterTab('all')}
            className={`py-2.5 px-4 text-xs transition cursor-pointer ${
              filterTab === 'all'
                ? 'font-bold text-pink-600 border-b-2 border-pink-600'
                : 'font-semibold text-gray-500 hover:text-gray-800'
            }`}
          >
            الكل
          </button>
          <button
            type="button"
            onClick={() => setFilterTab('unread')}
            className={`py-2.5 px-4 text-xs transition cursor-pointer ${
              filterTab === 'unread'
                ? 'font-bold text-pink-600 border-b-2 border-pink-600'
                : 'font-semibold text-gray-500 hover:text-gray-800'
            }`}
          >
            غير المقروءة
          </button>
        </div>
        {notifications.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-[11px] font-semibold text-gray-400 hover:text-gray-700 cursor-pointer"
          >
            مسح
          </button>
        )}
      </div>

      {/* Content */}
      {filtered.length === 0 ? (
        <div className="flex-1 p-6 flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-gray-300">
            <BellOff className="w-7 h-7" />
          </div>
          <h5 className="text-sm font-bold text-gray-600">لا شيء هنا</h5>
          <p className="text-xs text-gray-400 max-w-xs leading-relaxed">
            ستظهر هنا تنبيهات الطلبات الجديدة، التحويلات المالية، وتحديثات سوق بوزنيقة.
          </p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
          {filtered.map((item) => (
            <div
              key={item.id}
              className={`p-4 flex items-start gap-3 transition ${
                item.unread ? 'bg-pink-50/30' : 'bg-white'
              }`}
            >
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0 mt-0.5">
                {getIcon(item.type)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-gray-900 truncate">{item.title}</p>
                  <span className="text-[10px] text-gray-400 shrink-0 tabular-nums">
                    {item.time}
                  </span>
                </div>
                <p className="text-[11px] text-gray-600 mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Drawer Footer */}
      <div className="p-3 border-t border-gray-100 bg-gray-50 text-center">
        <button
          type="button"
          onClick={() => onNavigate('whatsapp-bot')}
          className="text-xs text-gray-500 hover:text-gray-900 font-medium cursor-pointer"
        >
          إعدادات تنبيهات الرسائل القصيرة وواتساب
        </button>
      </div>
    </aside>
  );
}
