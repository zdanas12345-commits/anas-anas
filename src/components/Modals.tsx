import React, { useState } from 'react';
import { CheckCircle2, Headset, Plus, ShoppingCart, Store, Wallet, X } from 'lucide-react';
import { StoreProfile } from '../types';
import { SafeImage, WhatsAppIcon } from './Icons';

export function RechargeModal({
  isOpen,
  storeName,
  onClose,
  onConfirmRecharge,
}: {
  isOpen: boolean;
  storeName: string;
  onClose: () => void;
  onConfirmRecharge: (amountMad: number, method: string) => void;
}) {
  const [amount, setAmount] = useState(200);
  const [method, setMethod] = useState('بطاقة بنكية مغربية (CMI)');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-sm text-gray-900">
            <Wallet className="w-4 h-4 text-brand-600" />
            <span>شحن رصيد متجر {storeName}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-700 rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onConfirmRecharge(amount, method);
            onClose();
          }}
          className="p-5 space-y-4"
        >
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2">اختر مبلغ الشحن (MAD)</label>
            <div className="grid grid-cols-3 gap-2">
              {[100, 200, 500].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmount(preset)}
                  className={`py-2 rounded-xl text-xs font-bold font-latin border transition cursor-pointer ${
                    amount === preset
                      ? 'bg-brand-50 border-brand-600 text-brand-800'
                      : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {preset} MAD
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">وسيلة الدفع</label>
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-brand-500"
            >
              <option>بطاقة بنكية مغربية (CMI)</option>
              <option>تحويل بنكي فوري (CIH / Attijari)</option>
              <option>Cash Plus / Wafacash</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-bold transition cursor-pointer"
          >
            تأكيد شحن {amount} MAD الآن
          </button>
        </form>
      </div>
    </div>
  );
}

export function NewStoreModal({
  isOpen,
  onClose,
  onCreateStore,
}: {
  isOpen: boolean;
  onClose: () => void;
  onCreateStore: (name: string, slug: string, category: string) => void;
}) {
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState('بوزنيقة • أزياء');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-sm text-gray-900">
            <Store className="w-4 h-4 text-brand-600" />
            <span>إضافة متجر جديد على بوزنيقة ماركت</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-700 rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim()) return;
            const cleanSlug = (slug.trim() || name.trim())
              .toLowerCase()
              .replace(/[^a-z0-9-]/g, '-')
              .replace(/-+/g, '-') || 'new-store';
            onCreateStore(name.trim(), cleanSlug, category);
            setName('');
            setSlug('');
            onClose();
          }}
          className="p-5 space-y-4"
        >
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">اسم المتجر</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: دار القفطان بوزنيقة"
              className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-brand-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">رابط المتجر (Slug)</label>
            <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden" dir="ltr">
              <span className="px-2.5 py-2 bg-slate-50 text-[11px] text-gray-500 font-latin border-r border-gray-200">
                bouznikamarket.online/
              </span>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="kaftan-shop"
                className="flex-1 px-2.5 py-2 text-xs font-latin focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">التخصص</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-brand-500"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>إنشاء المتجر وتفعيله</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export function StorefrontPreviewModal({
  isOpen,
  store,
  onClose,
  onPlaceDemoOrder,
}: {
  isOpen: boolean;
  store: StoreProfile;
  onClose: () => void;
  onPlaceDemoOrder: (productName: string, priceMad: number) => void;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/70 backdrop-blur-xs">
      <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[88vh] shadow-2xl border border-gray-200 overflow-hidden flex flex-col">
        {/* Browser Chrome Bar */}
        <div className="px-4 py-3 bg-gray-900 text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold">معاينة واجهة المتجر المباشرة</span>
          </div>
          <div
            className="px-3 py-1 rounded-lg bg-gray-800 text-emerald-400 text-xs font-latin"
            dir="ltr"
          >
            https://bouznikamarket.online/{store.slug}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-white rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Storefront Body */}
        <div className="flex-1 overflow-y-auto bg-slate-50">
          {/* Announcement */}
          <div
            className="text-white text-center py-2 px-4 text-xs font-bold"
            style={{ backgroundColor: store.design.accentColor }}
          >
            {store.design.announcementText}
          </div>

          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-xl ${store.avatarColorClass} text-white font-bold flex items-center justify-center text-lg font-latin`}
                >
                  {store.avatarLetter}
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-gray-900 font-latin">
                    {store.name}
                  </h2>
                  <p className="text-xs text-gray-500">{store.categoryLabel}</p>
                </div>
              </div>
              {store.design.showWhatsAppFloatingBtn && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold">
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>طلب عبر واتساب متاح</span>
                </span>
              )}
            </div>

            {store.products.length === 0 ? (
              <p className="text-center text-xs text-gray-400 py-10">
                لا توجد منتجات معروضة في هذا المتجر بعد.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {store.products
                  .filter((p) => p.active)
                  .map((product) => (
                    <div
                      key={product.id}
                      className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm flex flex-col"
                    >
                      <div className="aspect-square bg-slate-100">
                        <SafeImage
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-3.5 flex-1 flex flex-col justify-between space-y-3">
                        <div>
                          <h3 className="text-xs font-bold text-gray-900">{product.name}</h3>
                          <p
                            className="text-sm font-extrabold mt-1 font-latin tabular-nums"
                            style={{ color: store.design.accentColor }}
                            dir="ltr"
                          >
                            {product.priceMad} MAD
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onPlaceDemoOrder(product.name, product.priceMad)}
                          className="w-full py-2 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                          style={{ backgroundColor: store.design.accentColor }}
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>طلب سريع</span>
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SupportModal({
  isOpen,
  onClose,
  onSendMessage,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSendMessage: (msg: string) => void;
}) {
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-sm text-gray-900">
            <Headset className="w-4 h-4 text-emerald-600" />
            <span>دعم تجار بوزنيقة (7/7)</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              onClose();
            }}
            className="p-1 text-gray-400 hover:text-gray-700 rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {sent ? (
            <div className="text-center py-6 space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <p className="text-sm font-bold text-gray-900">تم إرسال رسالتك إلى المستشار</p>
              <p className="text-xs text-gray-500">
                سيتواصل معك فريق سوق بوزنيقة الرقمي عبر واتساب خلال دقائق.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!message.trim()) return;
                onSendMessage(message.trim());
                setMessage('');
                setSent(true);
              }}
              className="space-y-3"
            >
              <p className="text-xs text-gray-600 leading-relaxed">
                أرسل استفسارك حول الربط، التوصيل المحلي في بوزنيقة، أو باقات الترويج.
              </p>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="اكتب رسالتك هنا..."
                className="w-full p-3 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                إرسال إلى مستشار التجار
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
