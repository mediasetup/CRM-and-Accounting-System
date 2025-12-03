export enum Status {
  DRAFT = 'Taslak',
  PENDING = 'Beklemede',
  APPROVED = 'Onaylandı',
  SHIPPED = 'Sevk Edildi',
  PARTIAL = 'Kısmi Sevk',
  INVOICED = 'Faturalandı',
  PARTIAL_PAID = 'Kısmi Ödeme',
  PAID = 'Ödendi',
  CANCELLED = 'İptal',
  SUSPENDED = 'Askıda',
  REJECTED = 'Reddedildi'
}

export enum DocType {
  QUOTE = 'Teklif',
  ORDER = 'Sipariş',
  INVOICE = 'Fatura'
}

export enum ItemStatus {
  WAITING = 'Bekliyor',
  PREPARING = 'Hazırlanıyor',
  SHIPPED = 'Sevk Edildi',
  DELIVERED = 'Teslim Edildi'
}

export type Currency = 'TRY' | 'USD' | 'EUR';

export interface Account {
  id: string;
  name: string;
  type: 'CASH' | 'BANK'; // Kasa veya Banka
  currency: Currency;
  balance: number;
  iban?: string;
  bankName?: string;
  branch?: string;
}

export interface Transaction {
    id: string;
    accountId: string;
    date: string;
    amount: number; // Positive = In, Negative = Out
    type: 'PAYMENT' | 'COLLECTION' | 'TRANSFER' | 'DEPOSIT' | 'WITHDRAWAL';
    description: string;
    relatedId?: string; // ID of Payment, Invoice, or related Transaction
    balanceAfter: number; // Snapshot of balance after transaction
}

export interface Category {
  id: string;
  name: string;
  description?: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  stock: number;
  price: number;
  currency: Currency; // NEW: Product base currency
  cost: number; // For FIFO analysis
  category: string;
  lastRestockDate: string;
  trackStock?: boolean;
  unit?: string;
  vatRate?: number;
  barcode?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  taxNo: string;
  taxOffice?: string;
  address?: string;
  phone?: string;
  city?: string;
  district?: string;
  postCode?: string;
  isLegalEntity?: boolean; // True = Kurumsal, False = Bireysel
}

export interface Payment {
  id: string;
  customerId: string;
  docId?: string; // Link to specific invoice
  accountId: string; // Which account received the money
  date: string;
  amount: number; // The amount paid in the Payment Currency
  currency: Currency; // TRY, USD, EUR
  exchangeRate: number; // Conversion rate to base currency (TRY) at time of payment
  processingRate?: number; // The rate used to convert Payment Currency -> Invoice Currency (for cross-currency settlement)
  description?: string;
  type: 'COLLECTION'; // Tahsilat
  method: 'BANK' | 'CASH' | 'CHECK';
}

export interface Reconciliation {
  id: string;
  customerId: string;
  date: string; // Date of reconciliation action
  periodStart: string;
  periodEnd: string;
  balance: number;
  status: 'AGREED' | 'NOT_AGREED';
  note?: string;
  createdAt: string;
}

export interface LineItem {
  id?: string; // Unique ID for the line item itself
  productId: string; // Empty string if custom product
  productName: string;
  sku?: string; // Added SKU for display priority
  description?: string; // Product description or custom note
  deliveryNote?: string; // Flexible delivery note (e.g. "3 in stock, 2 later")
  quantity: number;
  unit?: string; // Adet, Kg, Saat etc.
  shippedQuantity?: number; // For partial shipment
  deliveryDate?: string; // Structured date (kept for Orders)
  balanceDeadline?: string; // Termin date for the REMAINING balance
  itemStatus?: ItemStatus;
  unitPrice: number;
  taxRate: number; // Percentage (e.g., 20)
  discount: number; // Percentage (0-100)
  total: number;
}

export interface Document {
  id: string;
  title?: string; // Teklif İsmi
  type: DocType;
  customer: Customer;
  date: string;
  createdAt?: string; // ISO Timestamp for history logging
  paymentDueDate?: string; // Vade Tarihi
  items: LineItem[];
  totalAmount: number;
  currency: Currency;
  exchangeRate?: number; // TCMB rate at the time of creation
  status: Status;
  relatedDocId?: string; // Link Quote -> Order -> Invoice
  notes?: string;
  terms?: string; // Teklif Koşulları
}

export interface SalesMetrics {
  totalRevenue: number;
  pendingOrdersCount: number;
  lowStockCount: number;
  monthlySales: { name: string; value: number }[];
}