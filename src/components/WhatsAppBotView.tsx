import React, { useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  MessageSquare,
  Send,
  ShoppingBag,
  Users,
  Zap,
} from 'lucide-react';
import { BotBehaviorSettings, StoreProfile } from '../types';
import { WhatsAppIcon } from './Icons';

interface WhatsAppBotViewProps {
  store: StoreProfile;
  onToggleBot: (enabled: boolean) => void;
  onConnectPhone: (phone: string) => void;
  onToggleBehavior: (key: keyof BotBehaviorSettings) => void;
  onSimulateMessage: (messageText: string) => void;
}

export function WhatsAppBotView({
  store,
  onToggleBot,
  onConnectPhone,
  onToggleBehavior,
  onSimulateMessage,
}: WhatsAppBotViewProps) {
  const [phoneInput, setPhoneInput] = useState(store.whatsappPhone);
  const [simMessage, setSimMessage] = useState('');

  // Keep phoneInput synced when store changes
  React.useEffect(() => {
    setPhoneInput(store.whatsappPhone);
  }, [store.id, store.whatsappPhone]);

  const handleSendSim = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = simMessage.trim();
    if (!trimmed) return;
    onSimulateMessage(trimmed);
    setSimMessage('');
  };

  const behaviorItems: {
    key: keyof BotBehaviorSettings;
    title: string;
    description: string;
  }[] = [
    {
      key: 'autoReply',
      title: 'تحليل رسالة الزبون والرد الذكي',
      description: 'تحليل رسالة الزبون وإرسال رد ذكي لنفس الرقم تلقائياً.',
    },
    {
      key: 'extractOrders',
      title: 'استخراج وترتيب الطلبيات',
      description:
        'استخراج معلومات الطلبية (الاسم، العنوان، المنتج، الكمية) وترتيبها في جدول الطلبيات.',
    },
    {
      key: 'bookAppointments',
      title: 'حجز المواعيد والتذكير',
      description: 'حجز المواعيد وإرسال تذكير تلقائي للزبون.',
    },
    {
      key: 'customerFollowup',
      title: 'متابعة الزبناء التلقائية',
      description: 'متابعة الزبناء بعد الشراء أو الاستفسار.',
    },
  ];

  const getOperationTypeStyle = (type: string) => {
    if (type === 'طلبية') return 'bg-pink-50 text-pink-700';
    if (type === 'موعد') return 'bg-purple-50 text-purple-700';
    return 'bg-sky-50 text-sky-700';
  };

  const getOperationStatusStyle = (status: string) => {
    if (status === 'مسجلة' || status === 'مؤكد' || status === 'تم الرد') {
      return 'text-emerald-600 font-bold';
    }
    return 'text-amber-800 font-bold';
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner Card */}
      <section className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <WhatsAppIcon className="w-6 h-6" />
            </div>
            <h1 className="text-xl lg:text-2xl font-extrabold text-gray-900 tracking-tight">
              بوت واتساب الذكي للمتاجر والخدمات
            </h1>
          </div>
          <p className="text-sm text-gray-500 mt-2 max-w-2xl leading-relaxed">
            اربط رقم هاتفك فقط، وسيقوم البوت بالرد التلقائي على رسائل الزبناء، تحليل الطلبات،
            ترتيب الطلبيات، أخذ المواعيد، ومتابعة العملاء على مدار الساعة.
          </p>
        </div>

        <div
          className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border shrink-0 transition-colors ${
            store.botEnabled
              ? 'bg-emerald-50/70 border-emerald-200'
              : 'bg-slate-50 border-gray-200'
          }`}
        >
          <span
            className={`text-xs font-bold ${
              store.botEnabled ? 'text-emerald-900' : 'text-gray-600'
            }`}
          >
            {store.botEnabled
              ? 'حالة البوت: متصل ويعمل تلقائياً'
              : 'حالة البوت: متوقف مؤقتاً'}
          </span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={store.botEnabled}
              onChange={(e) => onToggleBot(e.target.checked)}
              className="sr-only peer"
              aria-label="تفعيل أو إيقاف بوت واتساب الذكي"
            />
            <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600" />
          </label>
        </div>
      </section>

      {/* Quick Phone Connection Card */}
      <section className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-gray-900">الربط السريع برقم الهاتف فقط</h2>
            <p className="text-xs text-gray-500 mt-0.5">
              أدخل رقم الواتساب الخاص بمتجرك لتفعيل الذكاء الاصطناعي فوراً دون تعقيدات تقنية.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold whitespace-nowrap">
            <span
              className={`w-2 h-2 rounded-full ${
                store.botEnabled ? 'bg-emerald-500' : 'bg-gray-400'
              }`}
            />
            {store.botEnabled
              ? 'تم الربط بنجاح عبر رقم المتجر • استجابة فورية < 3 ثوانٍ'
              : 'الرقم محفوظ • البوت في وضع الإيقاف المؤقت'}
          </span>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onConnectPhone(phoneInput);
          }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
        >
          <div className="relative flex-1">
            <span className="absolute inset-y-0 right-3 flex items-center text-emerald-500 pointer-events-none">
              <WhatsAppIcon className="w-5 h-5" />
            </span>
            <input
              type="tel"
              dir="ltr"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              placeholder="+212612345678"
              className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-gray-300 text-sm font-latin text-left focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 shadow-sm shrink-0 cursor-pointer whitespace-nowrap"
          >
            <Zap className="w-4 h-4" />
            <span>ربط وتفعيل البوت برقم الهاتف الآن</span>
          </button>
        </form>
      </section>

      {/* 4 KPI Stat Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm hover:border-emerald-300 transition">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-xs font-semibold text-gray-500">
                الرد التلقائي وتحليل الرسائل
              </span>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold text-gray-900 font-latin tabular-nums">
                  {store.botMetrics.analyzedMessages}
                </span>
                <span className="text-xs font-bold text-gray-500">رسالة</span>
              </div>
            </div>
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
          </div>
          <p className="mt-3 pt-3 border-t border-gray-100 text-xs text-emerald-600 font-semibold">
            محللة ومجاب عليها اليوم
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm hover:border-pink-300 transition">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-xs font-semibold text-gray-500">
                ترتيب الطلبيات تلقائياً
              </span>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold text-gray-900 font-latin tabular-nums">
                  {store.botMetrics.sortedOrders}
                </span>
                <span className="text-xs font-bold text-gray-500">طلبية</span>
              </div>
            </div>
            <div className="w-11 h-11 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <p className="mt-3 pt-3 border-t border-gray-100 text-xs text-pink-600 font-semibold">
            مسجلة ومنظمة في النظام
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm hover:border-purple-300 transition">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-xs font-semibold text-gray-500">أخذ وحجز المواعيد</span>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold text-gray-900 font-latin tabular-nums">
                  {store.botMetrics.bookedAppointments}
                </span>
                <span className="text-xs font-bold text-gray-500">مواعيد</span>
              </div>
            </div>
            <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <CalendarCheck className="w-5 h-5" />
            </div>
          </div>
          <p className="mt-3 pt-3 border-t border-gray-100 text-xs text-purple-600 font-semibold">
            مؤكدة في الجدول
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm hover:border-amber-300 transition">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-xs font-semibold text-gray-500">
                إدخال المعلومات ومتابعة الزبناء
              </span>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold text-gray-900 font-latin tabular-nums">
                  {store.botMetrics.followedUpCustomers}
                </span>
                <span className="text-xs font-bold text-gray-500">عميل</span>
              </div>
            </div>
            <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <p className="mt-3 pt-3 border-t border-gray-100 text-xs text-amber-800 font-semibold">
            قيد المتابعة التلقائية
          </p>
        </div>
      </section>

      {/* Bot Behavior Settings */}
      <section className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div>
            <h2 className="text-base font-bold text-gray-900">إعدادات سلوك البوت</h2>
            <p className="text-xs text-gray-500">
              تحكم في المهام التلقائية التي ينفذها البوت نيابة عنك
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {behaviorItems.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border border-gray-200/80"
            >
              <div className="pl-3">
                <h3 className="text-xs font-bold text-gray-900">{item.title}</h3>
                <p className="text-[11px] text-gray-500 mt-1">{item.description}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={store.botSettings[item.key]}
                  onChange={() => onToggleBehavior(item.key)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600" />
              </label>
            </div>
          ))}
        </div>
      </section>

      {/* Live Preview Chat & Recent Automated Operations */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Live Bot Chat Preview & Interactive Simulator */}
        <div className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm space-y-4 flex flex-col">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h2 className="text-base font-bold text-gray-900">معاينة حية لمحادثة البوت</h2>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
              محاكاة مباشرة
            </span>
          </div>

          <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-gray-200/80 max-h-80 overflow-y-auto flex-1">
            {store.chatHistory.length === 0 ? (
              <p className="text-xs text-gray-400 text-center py-8">
                أرسل رسالة تجريبية لاختبار استجابة البوت الفورية لهذا المتجر.
              </p>
            ) : (
              store.chatHistory.map((msg) => {
                if (msg.sender === 'customer') {
                  return (
                    <div key={msg.id} className="flex flex-col items-start">
                      <span className="text-[10px] text-gray-400 mb-1">{msg.senderLabel}</span>
                      <div className="bg-white border border-gray-200 text-gray-800 text-xs p-3 rounded-xl max-w-xs shadow-sm leading-relaxed">
                        {msg.text}
                      </div>
                    </div>
                  );
                }
                if (msg.sender === 'bot') {
                  return (
                    <div key={msg.id} className="flex flex-col items-end">
                      <span className="text-[10px] text-emerald-600 font-bold mb-1">
                        {msg.senderLabel}
                      </span>
                      <div className="bg-emerald-600 text-white text-xs p-3 rounded-xl max-w-sm shadow-sm leading-relaxed">
                        {msg.text}
                      </div>
                    </div>
                  );
                }
                return (
                  <div
                    key={msg.id}
                    className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-[11px] text-emerald-900 flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      <strong>{msg.senderLabel}:</strong> {msg.text}
                    </span>
                  </div>
                );
              })
            )}
          </div>

          {/* Interactive Test Bar */}
          <div className="space-y-2 pt-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  onSimulateMessage(
                    'بغيت نطلب 1 من كريم مرطب ليلي، الاسم أميمة راجي، العنوان تجزئة الرياض بوزنيقة.'
                  )
                }
                className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-gray-600 font-semibold transition cursor-pointer"
              >
                تجربة طلبية جديدة
              </button>
              <button
                type="button"
                onClick={() =>
                  onSimulateMessage(
                    'السلام عليكم، بغيت نحجز موعد استشارة غداً الساعة 17:00، الاسم ياسين.'
                  )
                }
                className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-purple-50 hover:text-purple-700 text-gray-600 font-semibold transition cursor-pointer"
              >
                تجربة حجز موعد
              </button>
              <button
                type="button"
                onClick={() =>
                  onSimulateMessage('بشحال التوصيل داخل مدينة بوزنيقة وواش كاين الدفع عند الاستلام؟')
                }
                className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-sky-50 hover:text-sky-700 text-gray-600 font-semibold transition cursor-pointer"
              >
                استفسار التوصيل
              </button>
            </div>

            <form onSubmit={handleSendSim} className="flex items-center gap-2">
              <input
                type="text"
                value={simMessage}
                onChange={(e) => setSimMessage(e.target.value)}
                placeholder="اكتب رسالة زبون تجريبية لاختبار تحليل البوت..."
                className="flex-1 px-3 py-2 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
              <button
                type="submit"
                className="px-3.5 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition shrink-0 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>إرسال</span>
              </button>
            </form>
          </div>
        </div>

        {/* Latest Automated Operations Log */}
        <div className="bg-white rounded-2xl p-5 lg:p-6 border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h2 className="text-base font-bold text-gray-900">سجل أحدث العمليات التلقائية</h2>
            <span className="text-xs font-bold text-brand-600">تحديث فوري</span>
          </div>

          {store.operations.length === 0 ? (
            <p className="text-xs text-gray-400 text-center py-12">
              لا توجد عمليات مسجلة بعد لهذا المتجر.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500">
                    <th className="pb-2.5 font-semibold">الزبون</th>
                    <th className="pb-2.5 font-semibold">النوع</th>
                    <th className="pb-2.5 font-semibold">التفاصيل</th>
                    <th className="pb-2.5 font-semibold">الحالة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {store.operations.map((op) => (
                    <tr key={op.id} className="hover:bg-slate-50/60 transition">
                      <td className="py-3 font-bold text-gray-800 whitespace-nowrap">
                        {op.customerName}
                      </td>
                      <td className="py-3 whitespace-nowrap">
                        <span
                          className={`px-2 py-0.5 rounded font-bold text-[11px] ${getOperationTypeStyle(
                            op.type
                          )}`}
                        >
                          {op.type}
                        </span>
                      </td>
                      <td className="py-3 text-gray-600">{op.details}</td>
                      <td className="py-3 whitespace-nowrap">
                        <span className={getOperationStatusStyle(op.status)}>{op.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
