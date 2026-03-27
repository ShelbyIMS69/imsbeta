export type Role = 'Admin' | 'User';

export interface User {
  id: string;
  username: string;
  password?: string;
  role: Role;
  totalSales: number;
  totalCommission: number; // 20%
  totalAuthorTax: number; // 20%
  nettSales: number; // (commission + tax) - totalSales
  month: string; // MM-YYYY
}

export interface Product {
  id: string;
  name: string;
  stock: number;
  itemPrice: number;
  stockOut: number;
  description: string;
  status: 'In Stock' | 'Out of Stock';
  totalSales: number; // Based on invoice and Stock Out
}

export interface Customer {
  id: string;
  name: string;
  itemsPurchased: string[]; // List of product names
  totalSales: number;
}

export interface InvoiceItem {
  productId: string;
  productName: string;
  description: string;
  quantity: number;
  unitPrice: number;
  serialNumber: string;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceNo: string;
  customerId: string;
  customerName: string;
  items: InvoiceItem[];
  subtotal: number;
  taxPercent: number;
  taxAmount: number;
  totalAmount: number;
  isDME: boolean; // Dirty Money Exchange
  date: string; // ISO string
  createdBy: string; // User Name
  variationName?: string;
}

export interface SerialNumberRecord {
  id: string;
  customerName: string;
  weaponType: string;
  serialNumber: string;
  date: string;
  salesperson: string;
}

export interface Settings {
  currency: string;
  logo: string;
}
