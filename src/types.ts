export type NavTab =
  | 'dashboard'
  | 'orders'
  | 'products'
  | 'marketing'
  | 'coupons'
  | 'customers'
  | 'store-design'
  | 'analytics'
  | 'billing'
  | 'whatsapp-bot'
  | 'settings';

export type OrderStatus = 'جديدة' | 'قيد التحضير' | 'في التوصيل' | 'مكتملة' | 'ملغاة';

export interface OrderItem {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  itemsSummary: string;
  totalMad: number;
  status: OrderStatus;
  source: 'واتساب البوت' | 'المتجر الإلكتروني';
  createdAt: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  priceMad: number;
  stock: number;
  soldCount: number;
  active: boolean;
  image?: string;
}

export interface OfferRule {
  id: string;
  title: string;
  triggerProduct: string;
  upsellProduct: string;
  discountPercent: number;
  conversions: number;
  active: boolean;
}

export interface CouponItem {
  id: string;
  code: string;
  discountLabel: string;
  usageCount: number;
  maxUsage: number;
  expiresAt: string;
  active: boolean;
}

export interface CustomerItem {
  id: string;
  name: string;
  phone: string;
  neighborhood: string;
  ordersCount: number;
  totalSpentMad: number;
  lastOrderAt: string;
  tag: 'عميل دائم' | 'طلبية حديثة' | 'قيد المتابعة';
}

export interface BotOperationLog {
  id: string;
  customerName: string;
  type: 'طلبية' | 'موعد' | 'استفسار';
  details: string;
  status: 'مسجلة' | 'مؤكد' | 'قيد المتابعة' | 'تم الرد';
  time: string;
}

export interface BotChatMessage {
  id: string;
  sender: 'customer' | 'bot' | 'system';
  senderLabel: string;
  text: string;
  timestamp: string;
}

export interface BotBehaviorSettings {
  autoReply: boolean;
  extractOrders: boolean;
  bookAppointments: boolean;
  customerFollowup: boolean;
}

export interface BotMetrics {
  analyzedMessages: number;
  sortedOrders: number;
  bookedAppointments: number;
  followedUpCustomers: number;
}

export interface InvoiceItem {
  id: string;
  reference: string;
  date: string;
  description: string;
  amountMad: number;
  status: 'مدفوعة' | 'مكتملة' | 'معلقة';
}

export interface StoreDesignConfig {
  accentColor: string;
  announcementText: string;
  deliveryFeeMad: number;
  freeDeliveryThresholdMad: number;
  showWhatsAppFloatingBtn: boolean;
}

export interface StoreProfile {
  id: string;
  name: string;
  slug: string;
  categoryLabel: string;
  city: string;
  avatarLetter: string;
  avatarColorClass: string;
  active: boolean;
  availableBalanceMad: number;
  dueBalanceMad: number;
  whatsappPhone: string;
  botEnabled: boolean;
  botSettings: BotBehaviorSettings;
  botMetrics: BotMetrics;
  chatHistory: BotChatMessage[];
  operations: BotOperationLog[];
  orders: OrderItem[];
  products: ProductItem[];
  offers: OfferRule[];
  coupons: CouponItem[];
  customers: CustomerItem[];
  invoices: InvoiceItem[];
  design: StoreDesignConfig;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  unread: boolean;
  type: 'order' | 'wallet' | 'bot';
}
