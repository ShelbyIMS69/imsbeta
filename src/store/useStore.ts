import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type User, type Product, type Customer, type Invoice, type SerialNumberRecord, type Settings, type Role } from '../types';

interface IMSState {
  currentUser: User | null;
  users: User[];
  products: Product[];
  customers: Customer[];
  invoices: Invoice[];
  serialNumbers: SerialNumberRecord[];
  settings: Settings;

  // Auth actions
  login: (username: string, password: string) => boolean;
  logout: () => void;

  // User actions
  addUser: (user: Partial<User>) => void;
  updateUser: (id: string, user: Partial<User>) => void;
  deleteUser: (id: string) => void;

  // Product actions
  addProduct: (product: Partial<Product>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addStock: (id: string, amount: number) => void;

  // Customer actions
  addCustomer: (customer: Partial<Customer>) => void;
  updateCustomer: (id: string, customer: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;

  // Invoice actions
  addInvoice: (invoice: Partial<Invoice>) => void;
  updateInvoice: (id: string, invoice: Partial<Invoice>) => void;
  deleteInvoice: (id: string) => void;

  // Serial Number actions
  addSerialNumber: (record: Partial<SerialNumberRecord>) => void;

  // Settings actions
  updateSettings: (settings: Partial<Settings>) => void;
}

export const useStore = create<IMSState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      users: [
        {
          id: 'admin-1',
          username: 'PabloShelby',
          password: '00000000',
          role: 'Admin',
          totalSales: 0,
          totalCommission: 0,
          totalAuthorTax: 0,
          nettSales: 0,
          month: '03-2026',
        },
      ],
      products: [
        { id: 'p1', name: 'Pistol MK II', stock: 50, itemPrice: 500, stockOut: 0, description: 'Standard tactical sidearm', status: 'In Stock', totalSales: 0 },
        { id: 'p2', name: 'Mini SMG', stock: 30, itemPrice: 1200, stockOut: 0, description: 'Compact submachine gun', status: 'In Stock', totalSales: 0 },
        { id: 'p3', name: 'Assault Rifle MK II', stock: 20, itemPrice: 3500, stockOut: 0, description: 'High-powered assault rifle', status: 'In Stock', totalSales: 0 },
        { id: 'p4', name: 'Armor', stock: 100, itemPrice: 200, stockOut: 0, description: 'Standard ballistic vest', status: 'In Stock', totalSales: 0 },
        { id: 'p5', name: 'Heavy Armor', stock: 50, itemPrice: 500, stockOut: 0, description: 'Reinforced tactical armor', status: 'In Stock', totalSales: 0 },
        { id: 'p6', name: 'Pistol Ammo', stock: 1000, itemPrice: 10, stockOut: 0, description: '9mm rounds', status: 'In Stock', totalSales: 0 },
        { id: 'p7', name: 'SMG Ammo', stock: 1000, itemPrice: 15, stockOut: 0, description: '.45 ACP rounds', status: 'In Stock', totalSales: 0 },
        { id: 'p8', name: 'Rifle Ammo', stock: 1000, itemPrice: 25, stockOut: 0, description: '5.56mm rounds', status: 'In Stock', totalSales: 0 },
      ],
      customers: [
        { id: 'c1', name: 'John Doe', itemsPurchased: [], totalSales: 0 },
        { id: 'c2', name: 'Jane Smith', itemsPurchased: [], totalSales: 0 },
      ],
      invoices: [],
      serialNumbers: [],
      settings: {
        currency: 'USD',
        logo: '/logo.png',
      },

      login: (username, password) => {
        const user = get().users.find(
          (u) => u.username === username && u.password === password
        );
        if (user) {
          set({ currentUser: user });
          return true;
        }
        return false;
      },

      logout: () => set({ currentUser: null }),

      addUser: (user) => {
        const newUser: User = {
          id: Math.random().toString(36).substr(2, 9),
          username: '',
          password: '',
          role: 'User',
          totalSales: 0,
          totalCommission: 0,
          totalAuthorTax: 0,
          nettSales: 0,
          month: new Date().toLocaleDateString('en-GB', { month: '2-digit', year: 'numeric' }).replace('/', '-'),
          ...user,
        };
        set((state) => ({ users: [...state.users, newUser] }));
      },

      updateUser: (id, user) => {
        set((state) => ({
          users: state.users.map((u) => (u.id === id ? { ...u, ...user } : u)),
        }));
      },

      deleteUser: (id) => {
        set((state) => ({ users: state.users.filter((u) => u.id !== id) }));
      },

      addProduct: (product) => {
        const newProduct: Product = {
          id: Math.random().toString(36).substr(2, 9),
          name: '',
          stock: 0,
          itemPrice: 0,
          stockOut: 0,
          description: '',
          status: 'In Stock',
          totalSales: 0,
          ...product,
        };
        set((state) => ({ products: [...state.products, newProduct] }));
      },

      updateProduct: (id, product) => {
        set((state) => ({
          products: state.products.map((p) => (p.id === id ? { ...p, ...product } : p)),
        }));
      },

      deleteProduct: (id) => {
        set((state) => ({ products: state.products.filter((p) => p.id !== id) }));
      },

      addStock: (id, amount) => {
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, stock: p.stock + amount, status: (p.stock + amount) > 0 ? 'In Stock' : 'Out of Stock' } : p
          ),
        }));
      },

      addCustomer: (customer) => {
        const newCustomer: Customer = {
          id: Math.random().toString(36).substr(2, 9),
          name: '',
          itemsPurchased: [],
          totalSales: 0,
          ...customer,
        };
        set((state) => ({ customers: [...state.customers, newCustomer] }));
      },

      updateCustomer: (id, customer) => {
        set((state) => ({
          customers: state.customers.map((c) => (c.id === id ? { ...c, ...customer } : c)),
        }));
      },

      deleteCustomer: (id) => {
        set((state) => ({ customers: state.customers.filter((c) => c.id !== id) }));
      },

      addInvoice: (invoice) => {
        const newInvoice: Invoice = {
          id: Math.random().toString(36).substr(2, 9),
          invoiceNo: `INV-${Date.now()}`,
          customerId: '',
          customerName: '',
          items: [],
          subtotal: 0,
          taxPercent: 0,
          taxAmount: 0,
          totalAmount: 0,
          isDME: false,
          date: new Date().toISOString(),
          createdBy: get().currentUser?.username || 'Unknown',
          ...invoice,
        };

        // Update Products Stock and Total Sales
        set((state) => {
          const updatedProducts = state.products.map((p) => {
            const item = newInvoice.items.find((i) => i.productId === p.id);
            if (item) {
              const newStock = p.stock - item.quantity;
              return {
                ...p,
                stock: newStock,
                stockOut: p.stockOut + item.quantity,
                totalSales: p.totalSales + item.total,
                status: newStock > 0 ? 'In Stock' : 'Out of Stock' as any,
              };
            }
            return p;
          });

          // Update Customer Total Sales and itemsPurchased
          const updatedCustomers = state.customers.map((c) => {
            if (c.id === newInvoice.customerId) {
              return {
                ...c,
                totalSales: c.totalSales + newInvoice.totalAmount,
                itemsPurchased: Array.from(new Set([...c.itemsPurchased, ...newInvoice.items.map(i => i.productName)])),
              };
            }
            return c;
          });

          // Update User Total Sales, Commission, Author Tax, Nett Sales
          const updatedUsers = state.users.map((u) => {
            if (u.username === newInvoice.createdBy) {
              const newTotalSales = u.totalSales + newInvoice.totalAmount;
              const commission = newTotalSales * 0.2;
              const authorTax = newTotalSales * 0.2;
              return {
                ...u,
                totalSales: newTotalSales,
                totalCommission: commission,
                totalAuthorTax: authorTax,
                nettSales: (commission + authorTax) - newTotalSales,
              };
            }
            return u;
          });

          // Add Serial Numbers to Tracking
          const newSerialRecords: SerialNumberRecord[] = newInvoice.items
            .filter(i => i.serialNumber)
            .map(i => ({
              id: Math.random().toString(36).substr(2, 9),
              customerName: newInvoice.customerName,
              weaponType: i.productName,
              serialNumber: i.serialNumber,
              date: newInvoice.date,
              salesperson: newInvoice.createdBy,
            }));

          return {
            invoices: [...state.invoices, newInvoice],
            products: updatedProducts,
            customers: updatedCustomers,
            users: updatedUsers,
            serialNumbers: [...state.serialNumbers, ...newSerialRecords],
          };
        });
      },

      updateInvoice: (id, invoice) => {
        // Simple update for now, ideally should reverse effects of old invoice first
        set((state) => ({
          invoices: state.invoices.map((i) => (i.id === id ? { ...i, ...invoice } : i)),
        }));
      },

      deleteInvoice: (id) => {
        set((state) => ({
          invoices: state.invoices.filter((i) => i.id !== id),
        }));
      },

      addSerialNumber: (record) => {
        const newRecord: SerialNumberRecord = {
          id: Math.random().toString(36).substr(2, 9),
          customerName: '',
          weaponType: '',
          serialNumber: '',
          date: new Date().toISOString(),
          salesperson: '',
          ...record,
        };
        set((state) => ({ serialNumbers: [...state.serialNumbers, newRecord] }));
      },

      updateSettings: (settings) => {
        set((state) => ({ settings: { ...state.settings, ...settings } }));
      },
    }),
    {
      name: 'ims-storage',
    }
  )
);
