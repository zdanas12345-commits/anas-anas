import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
  Globe,
  LogOut,
  Menu,
  Plus,
  Settings,
  Store,
  UserCircle2,
  UserPlus,
  Wallet,
} from 'lucide-react';
import { NavTab, StoreProfile } from '../types';

interface HeaderProps {
  stores: StoreProfile[];
  activeStore: StoreProfile;
  unreadNotificationsCount: number;
  language: 'ar' | 'fr';
  onSelectStore: (storeId: string) => void;
  onToggleNotifications: () => void;
  onToggleMobileMenu: () => void;
  onOpenRecharge: () => void;
  onOpenNewStore: () => void;
  onOpenStorePreview: () => void;
  onNavigate: (tab: NavTab) => void;
  onToggleLanguage: () => void;
  onLogout: () => void;
  onShowToast: (msg: string) => void;
}

export function Header({
  stores,
  activeStore,
  unreadNotificationsCount,
  language,
  onSelectStore,
  onToggleNotifications,
  onToggleMobileMenu,
  onOpenRecharge,
  onOpenNewStore,
  onOpenStorePreview,
  onNavigate,
  onToggleLanguage,
  onLogout,
  onShowToast,
}: HeaderProps) {
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [switcherTab, setSwitcherTab] = useState<'stores' | 'invites'>('stores');
  const [showInactive, setShowInactive] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSwitcherOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const activeStores = stores.filter((s) => s.active);
  const inactiveStores = stores.filter((s) => !s.active);
  const usdEquivalent = (activeStore.availableBalanceMad / 10).toFixed(2);

  const handleCopyUrl = () => {
    const url = `https://bouznikamarket.online/${activeStore.slug}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    onShowToast('تم نسخ رابط المتجر بنجاح!');
  };

  return (
    <header className="bg-[#111827] text-white border-b border-gray-800 sticky top-0 z-40">
      <div className="px-4 lg:px-6 h-16 flex items-center justify-between gap-4">
        {/* Right Section: Logo & Quick Store Identity (RTL First) */}
        <div className="flex items-center gap-3 lg:gap-4 min-w-0">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            className="lg:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition shrink-0"
            aria-label="فتح القائمة الجانبية"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('whatsapp-bot')}
            className="flex items-center gap-2.5 group text-right shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-700 to-brand-500 flex items-center justify-center text-white shadow-md shadow-brand-900/30 group-hover:scale-105 transition-transform duration-200">
              <Store className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base tracking-tight text-white flex items-center gap-1.5 font-latin" dir="ltr">
                bouznika<span className="text-brand-400">market</span>
                <span className="text-xs px-1.5 py-0.5 rounded bg-brand-900/80 text-brand-300 border border-brand-700/50">
                  .online
                </span>
              </span>
              <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap">
                سوق بوزنيقة الرقمي • تاجر
              </span>
            </div>
          </button>

          {/* Store URL badge & Live Preview */}
          <div className="hidden xl:flex items-center gap-2 bg-gray-800/80 border border-gray-700 rounded-lg px-3 py-1.5 text-xs text-gray-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-gray-400">متجرك:</span>
            <span className="font-latin text-emerald-400 font-semibold" dir="ltr">
              bouznikamarket.online/{activeStore.slug}
            </span>
            <button
              type="button"
              onClick={handleCopyUrl}
              className="p-1 hover:text-white text-gray-400 transition"
              title="نسخ الرابط"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onOpenStorePreview}
              className="text-xs bg-gray-700 hover:bg-gray-600 text-gray-200 px-2 py-0.5 rounded flex items-center gap-1 transition whitespace-nowrap"
            >
              <span>زيارة</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Left Section: Financial Status, Notifications & Store Switcher */}
        <div className="flex items-center gap-2.5 sm:gap-5 shrink-0">
          {/* Financial Balances */}
          <div className="hidden md:flex items-center gap-4 text-xs font-medium border-l border-gray-800 pl-4">
            <div className="flex flex-col items-end">
              <span className="text-gray-400 text-[11px]">الرصيد المتاح</span>
              <div className="flex items-center gap-1 text-emerald-400 font-bold font-latin tabular-nums" dir="ltr">
                <span>{activeStore.availableBalanceMad.toFixed(2)} MAD</span>
                <span className="text-[10px] text-gray-400 font-normal">(${usdEquivalent})</span>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-gray-400 text-[11px]">مستحق الدفع</span>
              <div className="text-rose-400 font-bold font-latin tabular-nums" dir="ltr">
                {activeStore.dueBalanceMad.toFixed(2)} MAD
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenRecharge}
              className="bg-brand-600 hover:bg-brand-500 text-white text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition font-semibold whitespace-nowrap cursor-pointer"
            >
              <Wallet className="w-3.5 h-3.5" />
              <span>شحن</span>
            </button>
          </div>

          {/* Notification Bell Trigger */}
          <button
            type="button"
            onClick={onToggleNotifications}
            className="relative p-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition cursor-pointer"
            title="التنبيهات"
            aria-label="التنبيهات"
          >
            <Bell className="w-5 h-5" />
            {unreadNotificationsCount > 0 ? (
              <span className="absolute top-1.5 left-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-gray-900" />
            ) : (
              <span className="absolute top-1.5 left-1.5 w-2 h-2 rounded-full bg-rose-500/70 ring-2 ring-gray-900" />
            )}
          </button>

          {/* Store Switcher Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={switcherOpen}
              onClick={() => setSwitcherOpen((prev) => !prev)}
              className="flex items-center gap-2.5 bg-gray-800/90 hover:bg-gray-700/80 px-3 py-1.5 rounded-xl border border-gray-700 transition cursor-pointer"
            >
              <div
                className={`w-8 h-8 rounded-lg ${activeStore.avatarColorClass} flex items-center justify-center font-bold text-white shadow-sm font-latin text-sm shrink-0`}
              >
                {activeStore.avatarLetter}
              </div>
              <div className="text-right hidden sm:block">
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <span className="font-latin">{activeStore.name}</span>
                  <span className="bg-emerald-500/20 text-emerald-300 text-[10px] px-1.5 py-0.5 rounded font-medium border border-emerald-500/30">
                    {activeStore.active ? 'نشط' : 'مؤرشف'}
                  </span>
                </div>
                <div className="text-[10px] text-gray-400">{activeStore.categoryLabel}</div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400 mr-0.5" />
            </button>

            {switcherOpen && (
              <div className="absolute left-0 mt-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 text-gray-800 overflow-hidden">
                {/* Switcher Tabs */}
                <div className="p-3 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-4 w-full">
                    <button
                      type="button"
                      onClick={() => setSwitcherTab('stores')}
                      className={`flex-1 py-1.5 text-center text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                        switcherTab === 'stores'
                          ? 'text-brand-700 border-b-2 border-brand-600'
                          : 'text-gray-400 hover:text-gray-700'
                      }`}
                    >
                      <Store className="w-3.5 h-3.5" />
                      <span>المتاجر</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSwitcherTab('invites')}
                      className={`flex-1 py-1.5 text-center text-sm font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                        switcherTab === 'invites'
                          ? 'text-brand-700 border-b-2 border-brand-600'
                          : 'text-gray-400 hover:text-gray-700'
                      }`}
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>الدعوات</span>
                      <span className="bg-gray-200 text-gray-600 text-[10px] px-1.5 py-0.5 rounded-full font-latin tabular-nums">
                        0
                      </span>
                    </button>
                  </div>
                </div>

                {switcherTab === 'stores' ? (
                  <div className="p-3 space-y-2 max-h-80 overflow-y-auto">
                    {activeStores.map((store) => {
                      const isCurrent = store.id === activeStore.id;
                      return (
                        <button
                          key={store.id}
                          type="button"
                          onClick={() => {
                            onSelectStore(store.id);
                            setSwitcherOpen(false);
                          }}
                          className={`w-full text-right rounded-xl p-3 flex items-center justify-between transition cursor-pointer ${
                            isCurrent
                              ? 'border-2 border-brand-500 bg-brand-50/40 hover:bg-brand-50/70'
                              : 'border border-gray-200 hover:bg-gray-50 opacity-90'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-10 h-10 rounded-xl ${store.avatarColorClass} text-white font-bold flex items-center justify-center text-base shadow-sm font-latin`}
                            >
                              {store.avatarLetter}
                            </div>
                            <div>
                              <h4 className="font-bold text-sm text-gray-900 font-latin">
                                {store.name}
                              </h4>
                              {isCurrent ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 text-emerald-800 mt-0.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                                  متجر فعال
                                </span>
                              ) : (
                                <span className="text-xs text-gray-500 font-latin" dir="ltr">
                                  bouznikamarket.online/{store.slug}
                                </span>
                              )}
                            </div>
                          </div>
                          {isCurrent ? (
                            <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0" />
                          ) : (
                            <ArrowLeft className="w-4 h-4 text-gray-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}

                    {showInactive &&
                      inactiveStores.map((store) => (
                        <button
                          key={store.id}
                          type="button"
                          onClick={() => {
                            onSelectStore(store.id);
                            setSwitcherOpen(false);
                          }}
                          className="w-full text-right border border-dashed border-gray-300 rounded-xl p-3 flex items-center justify-between hover:bg-gray-50 transition opacity-75 cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-10 h-10 rounded-xl ${store.avatarColorClass} text-white font-bold flex items-center justify-center text-base`}
                            >
                              {store.avatarLetter}
                            </div>
                            <div>
                              <h4 className="font-bold text-sm text-gray-800">{store.name}</h4>
                              <span className="text-xs text-gray-500">غير مفعل • اضغط للمعاينة</span>
                            </div>
                          </div>
                          <ArrowLeft className="w-4 h-4 text-gray-400" />
                        </button>
                      ))}

                    {inactiveStores.length > 0 && (
                      <div className="pt-1 text-center">
                        <button
                          type="button"
                          onClick={() => setShowInactive((p) => !p)}
                          className="text-xs text-gray-500 hover:text-gray-800 font-medium inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>
                            {showInactive ? 'إخفاء المتاجر غير المفعلة' : 'إظهار المتاجر غير المفعلة'}
                          </span>
                          <ChevronDown
                            className={`w-3 h-3 transition-transform ${
                              showInactive ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setSwitcherOpen(false);
                        onOpenNewStore();
                      }}
                      className="w-full mt-2 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>إضافة متجر جديد على بوزنيقة ماركت</span>
                    </button>
                  </div>
                ) : (
                  <div className="p-6 text-center space-y-2">
                    <div className="w-12 h-12 rounded-full bg-slate-100 text-gray-400 flex items-center justify-center mx-auto">
                      <UserPlus className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-bold text-gray-700">لا توجد دعوات فريق معلقة</p>
                    <p className="text-[11px] text-gray-400">
                      ستظهر هنا دعوات إدارة متاجر شركائك في سوق بوزنيقة الرقمي.
                    </p>
                  </div>
                )}

                {/* User Account Profile Drawer Footer */}
                <div className="p-3 border-t border-gray-200 bg-gray-50 space-y-1">
                  <div className="flex items-center justify-between px-2 py-1.5 text-sm font-bold text-gray-700">
                    <span className="font-latin">ANAS (التاجر المعتمد)</span>
                    <UserCircle2 className="w-4 h-4 text-gray-400" />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSwitcherOpen(false);
                      onNavigate('settings');
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white text-xs font-semibold text-gray-700 transition cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Settings className="w-3.5 h-3.5 text-gray-400" />
                      <span>إدارة الحساب</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={onToggleLanguage}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white text-xs font-semibold text-gray-700 transition cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Globe className="w-3.5 h-3.5 text-gray-400" />
                      <span>تغيير اللغة</span>
                    </span>
                    <span className="text-gray-500 text-[11px] font-bold">
                      {language === 'ar' ? 'العربية (MA)' : 'Français (MA)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSwitcherOpen(false);
                      onLogout();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-rose-50 text-xs font-semibold text-rose-600 transition cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <LogOut className="w-3.5 h-3.5 text-rose-500" />
                      <span>تسجيل الخروج</span>
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
