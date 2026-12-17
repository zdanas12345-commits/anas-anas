import React, { useState } from 'react';
import { Minus, Package, Plus, Search } from 'lucide-react';
import { ProductItem } from '../types';
import { SafeImage } from './Icons';

interface ProductsViewProps {
  products: ProductItem[];
  onAdjustStock: (productId: string, delta: number) => void;
  onToggleProductActive: (productId: string) => void;
  onAddProduct: (product: Omit<ProductItem, 'id' | 'soldCount' | 'active'>) => void;
}

export function ProductsView({
  products,
  onAdjustStock,
  onToggleProductActive,
  onAddProduct,
}: ProductsViewProps) {
  const [search, setSearch] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('العناية بالبشرة');
  const [priceMad, setPriceMad] = useState('180');
  const [stock, setStock] = useState('25');

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.trim().toLowerCase()) ||
      p.category.toLowerCase().includes(search.trim().toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddProduct({
      name: name.trim(),
      category: category.trim() || 'عام',
      priceMad: Math.max(1, Number(priceMad) || 100),
      stock: Math.max(0, Number(stock) || 10),
    });
    setName('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-gray-900">المنتجات والمخزون</h1>
          <p className="text-xs text-gray-500 mt-1">
            أدر كتالوج متجرك، الأسعار بالدرهم المغربي، ومستويات المخزون المتوفرة للبوت والمتجر.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-60">
            <Search className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث عن منتج..."
              className="w-full pr-9 pl-3 py-2 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-brand-500"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowAddForm((p) => !p)}
            className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>إضافة منتج جديد</span>
          </button>
        </div>
      </section>

      {showAddForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl p-5 border border-brand-200 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
        >
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">اسم المنتج</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: زيت الأركان التجميلي"
              className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-brand-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">التصنيف</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-brand-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">السعر (MAD)</label>
              <input
                type="number"
                min={1}
                value={priceMad}
                onChange={(e) => setPriceMad(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-latin focus:outline-none focus:border-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">المخزون</label>
              <input
                type="number"
                min={0}
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-latin focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="flex-1 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-xs font-bold cursor-pointer"
            >
              حفظ المنتج
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-gray-700 rounded-xl text-xs font-bold cursor-pointer"
            >
              إلغاء
            </button>
          </div>
        </form>
      )}

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 border border-gray-200 text-center space-y-2">
          <Package className="w-8 h-8 text-gray-300 mx-auto" />
          <p className="text-sm font-bold text-gray-600">لا توجد منتجات حالياً</p>
          <p className="text-xs text-gray-400">أضف أول منتج ليبدأ البوت بعرضه للزبناء.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col"
            >
              <div className="aspect-square w-full bg-slate-100 overflow-hidden relative">
                <SafeImage
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <span
                  className={`absolute top-3 right-3 px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                    product.active
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-800 text-gray-200'
                  }`}
                >
                  {product.active ? 'معروض للبيع' : 'مخفي'}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <span className="text-[11px] text-gray-400 font-semibold">
                    {product.category}
                  </span>
                  <h3 className="text-sm font-bold text-gray-900 mt-0.5">{product.name}</h3>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-base font-extrabold text-emerald-700 font-latin tabular-nums" dir="ltr">
                      {product.priceMad} MAD
                    </span>
                    <span className="text-[11px] text-gray-500 tabular-nums">
                      المبيعات: {product.soldCount}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onAdjustStock(product.id, -1)}
                      className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-gray-700 cursor-pointer"
                      aria-label="إنقاص المخزون"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-bold text-gray-800 px-2 tabular-nums">
                      المخزون: {product.stock}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAdjustStock(product.id, 1)}
                      className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-gray-700 cursor-pointer"
                      aria-label="زيادة المخزون"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleProductActive(product.id)}
                    className="text-xs font-bold text-gray-600 hover:text-gray-900 px-2.5 py-1 rounded-lg bg-slate-50 border border-gray-200 cursor-pointer"
                  >
                    {product.active ? 'إخفاء' : 'تفعيل'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
