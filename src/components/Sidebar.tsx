import React from 'react';
import {
  BarChart3,
  ChevronLeft,
  FileText,
  Headset,
  Package,
  PieChart,
  ShoppingBag,
  Sliders,
  Ticket,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { NavTab } from '../types';
import { WhatsAppIcon } from './Icons';

interface SidebarProps {
  activeTab: NavTab;
  newOrdersCount: number;
  botEnabled: boolean;
  mobileOpen: boolean;
  onSelectTab: (tab: NavTab) => void;
  onCloseMobile: () => void;
  onOpenSupport: () => void;
}

export function Sidebar({
  activeTab,
  newOrdersCount,
  botEnabled,
  mobileOpen,
  onSelectTab,
  onCloseMobile,
  onOpenSupport,
}: SidebarProps) {
  const navItems: {
    id: NavTab;
    label: string;
    icon: React.ReactNode;
    badge?: React.ReactNode;
    chevron?: boolean;
  }[] = [
    {
      id: 'dashboard',
      label: 'لوحة التحكم',
      icon: <PieChart className="w-4 h-4" />,
    },
    {
      id: 'orders',
      label: 'الطلبيات',
      icon: <ShoppingBag className="w-4 h-4" />,
      badge:
        newOrdersCount > 0 ? (
          <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 tabular-nums">
            {newOrdersCount} جديدة
          </span>
        ) : undefined,
    },
    {
      id: 'products',
      label: 'المنتجات والمخزون',
      icon: <Package className="w-4 h-4" />,
      chevron: true,
    },
    {
      id: 'marketing',
      label: 'العروض والـ Up Sells',
      icon: <Zap className="w-4 h-4" />,
      badge: (
        <span className="text-[10px] bg-pink-100 text-pink-700 px-1.5 py-0.5 rounded font-bold">
          نشط
        </span>
      ),
    },
    {
      id: 'coupons',
      label: 'الكوبونات والخصومات',
      icon: <Ticket className="w-4 h-4" />,
    },
    {
      id: 'customers',
      label: 'قاعدة العملاء',
      icon: <Users className="w-4 h-4" />,
    },
    {
      id: 'store-design',
      label: 'تخصيص واجهة المتجر',
      icon: <Sliders className="w-4 h-4" />,
      chevron: true,
    },
    {
      id: 'analytics',
      label: 'إحصائيات وتقارير',
      icon: <BarChart3 className="w-4 h-4" />,
    },
    {
      id: 'billing',
      label: 'الفواتير والعمولات',
      icon: <FileText className="w-4 h-4" />,
    },
    {
      id: 'whatsapp-bot',
      label: 'بوت واتساب الذكي',
      icon: <WhatsAppIcon className="w-4 h-4 text-emerald-600" />,
      badge: (
        <span
          className={`w-2 h-2 rounded-full ${
            botEnabled ? 'bg-emerald-500' : 'bg-gray-300'
          }`}
        />
      ),
    },
  ];

  const renderContent = () => (
    <div className="flex flex-col justify-between h-full">
      <nav className="p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectTab(item.id);
                onCloseMobile();
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition cursor-pointer ${
                isActive
                  ? 'bg-brand-50 text-brand-800 font-bold border-r-4 border-brand-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/80 font-semibold'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className={isActive ? 'text-brand-700' : 'text-gray-400'}>
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge}
              {item.chevron && !item.badge && (
                <ChevronLeft className="w-3.5 h-3.5 text-gray-400 shrink-0" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Sidebar Bottom Assistance Widget */}
      <div className="p-3 border-t border-gray-100 bg-slate-50/70">
        <div className="bg-white rounded-xl p-3 border border-gray-200/80 shadow-sm text-right space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-800">
            <Headset className="w-4 h-4 text-brand-600" />
            <span>دعم تجار بوزنيقة</span>
          </div>
          <p className="text-[11px] text-gray-500 leading-relaxed">
            فريقنا متواجد 7/7 لمساعدتك في زيادة مبيعاتك المحلية والوطنية.
          </p>
          <button
            type="button"
            onClick={() => {
              onOpenSupport();
              onCloseMobile();
            }}
            className="block w-full text-center py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-xs font-bold transition cursor-pointer"
          >
            محادثة فورية مع المستشار
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="w-64 bg-white border-l border-gray-200 hidden lg:flex flex-col justify-between shrink-0 select-none shadow-sm">
        {renderContent()}
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-gray-900/50 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col z-10">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <span className="font-bold text-sm text-gray-900">القائمة الرئيسية</span>
              <button
                type="button"
                onClick={onCloseMobile}
                className="p-1.5 text-gray-500 hover:text-gray-900 rounded-lg"
                aria-label="إغلاق القائمة"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{renderContent()}</div>
          </aside>
        </div>
      )}
    </>
  );
}
