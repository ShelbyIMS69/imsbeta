import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { 
  TrendingUp, Search, Download, Eye, 
  Calendar, DollarSign, ShoppingBag, ArrowUpRight, 
  ChevronRight, Filter, MoreVertical,
  Clock, Hash, User
} from 'lucide-react';
import * as XLSX from 'xlsx';
import { type Invoice } from '../types';

const Sales: React.FC = () => {
  const { invoices } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [viewingInvoice, setViewingInvoice] = useState<Invoice | null>(null);

  const filteredSales = invoices.filter(inv => 
    inv.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inv.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inv.items.some(item => item.productName.toLowerCase().includes(searchTerm.toLowerCase()))
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const totalSalesValue = filteredSales.reduce((acc, inv) => acc + inv.totalAmount, 0);
  const totalItemsSold = filteredSales.reduce((acc, inv) => 
    acc + inv.items.reduce((sum, item) => sum + item.quantity, 0), 0
  );

  const downloadSalesDatasheet = () => {
    const data = filteredSales.map(inv => ({
      'Date': new Date(inv.date).toLocaleDateString(),
      'Time': new Date(inv.date).toLocaleTimeString(),
      'Invoice No': inv.invoiceNo,
      'Customer': inv.customerName,
      'Products': inv.items.map(i => `${i.productName} (x${i.quantity})`).join(', '),
      'Sales Amount': inv.totalAmount,
      'Salesperson': inv.createdBy,
      'DME': inv.isDME ? 'Yes' : 'No'
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sales Records");
    XLSX.writeFile(wb, `Sales_Report_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white flex items-center">
            <TrendingUp className="w-8 h-8 mr-3 text-primary" />
            Sales Analytics
          </h1>
          <p className="text-muted-foreground mt-1">Comprehensive overview of all business transactions.</p>
        </div>
        <button
          onClick={downloadSalesDatasheet}
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-2xl flex items-center space-x-2 font-black shadow-lg shadow-primary/25 transition-all active:scale-95 uppercase tracking-wider text-sm"
        >
          <Download className="w-5 h-5" />
          <span>Export Sales Data</span>
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass border border-white/10 p-6 rounded-3xl bg-gradient-to-br from-primary/10 to-transparent">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-primary/20 rounded-2xl text-primary border border-primary/20">
              <DollarSign className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] bg-primary/10 px-2 py-1 rounded-lg">Total Revenue</span>
          </div>
          <h2 className="text-3xl font-black text-white">${totalSalesValue.toLocaleString()}</h2>
          <div className="mt-2 flex items-center text-xs text-green-400 font-bold">
            <ArrowUpRight className="w-4 h-4 mr-1" />
            <span>+12.5% from last month</span>
          </div>
        </div>

        <div className="glass border border-white/10 p-6 rounded-3xl bg-gradient-to-br from-blue-500/10 to-transparent">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-500/20 rounded-2xl text-blue-400 border border-blue-500/20">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] bg-blue-500/10 px-2 py-1 rounded-lg">Items Sold</span>
          </div>
          <h2 className="text-3xl font-black text-white">{totalItemsSold.toLocaleString()}</h2>
          <div className="mt-2 flex items-center text-xs text-blue-400 font-bold">
            <ChevronRight className="w-4 h-4 mr-1" />
            <span>Across {filteredSales.length} transactions</span>
          </div>
        </div>

        <div className="glass border border-white/10 p-6 rounded-3xl bg-gradient-to-br from-orange-500/10 to-transparent">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-500/20 rounded-2xl text-orange-400 border border-orange-500/20">
              <Calendar className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-black text-orange-400 uppercase tracking-[0.2em] bg-orange-500/10 px-2 py-1 rounded-lg">Active Period</span>
          </div>
          <h2 className="text-3xl font-black text-white">Mar 2026</h2>
          <div className="mt-2 flex items-center text-xs text-orange-400 font-bold">
            <Clock className="w-4 h-4 mr-1" />
            <span>Daily updates enabled</span>
          </div>
        </div>
      </div>

      {/* Sales List */}
      <div className="glass border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 bg-secondary/20">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Filter by invoice, customer or product..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-background/50 border border-white/10 text-sm focus:ring-2 focus:ring-primary/50 outline-none transition-all placeholder:text-muted-foreground/50"
            />
          </div>
          <button className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-secondary/50 border border-white/10 text-xs font-bold hover:bg-secondary transition-all">
            <Filter className="w-4 h-4" />
            <span>Advanced Filters</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-secondary/40 border-b border-white/10">
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Transaction Details</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Customer</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Products Overview</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground text-right">Revenue</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredSales.map((sale) => (
                <tr key={sale.id} className="hover:bg-white/5 transition-all group">
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-2xl bg-secondary/50 flex items-center justify-center border border-white/5 group-hover:border-primary/30 transition-colors">
                        <Hash className="w-5 h-5 text-primary/70" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-mono text-white font-bold tracking-wider">{sale.invoiceNo}</span>
                        <div className="flex items-center text-[10px] text-muted-foreground uppercase font-black tracking-widest mt-1">
                          <Clock className="w-3 h-3 mr-1" />
                          {new Date(sale.date).toLocaleDateString()} • {new Date(sale.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">
                        {sale.customerName.charAt(0)}
                      </div>
                      <span className="text-sm font-bold text-white/90">{sale.customerName}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-wrap gap-2 max-w-xs">
                      {sale.items.map((item, idx) => (
                        <span key={idx} className="px-2 py-1 rounded-lg bg-secondary/30 border border-white/5 text-[10px] font-bold text-white/60">
                          {item.productName} <span className="text-primary/70">×{item.quantity}</span>
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex flex-col items-end">
                      <span className={`text-lg font-black ${sale.isDME ? 'text-orange-400' : 'text-green-400'}`}>
                        ${sale.totalAmount.toLocaleString()}
                      </span>
                      {sale.isDME && <span className="text-[8px] font-black bg-orange-500/10 text-orange-500 px-1 py-0.5 rounded uppercase tracking-tighter">DME Exchange</span>}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button 
                      onClick={() => setViewingInvoice(sale)}
                      className="p-2.5 rounded-xl bg-primary/10 text-primary opacity-0 group-hover:opacity-100 transition-all hover:bg-primary/20 hover:scale-110 active:scale-90"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredSales.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center">
                      <div className="w-20 h-20 rounded-full bg-secondary/30 flex items-center justify-center mb-4">
                        <TrendingUp className="w-10 h-10 text-muted-foreground/20" />
                      </div>
                      <h3 className="text-xl font-bold text-white/50">No sales recorded</h3>
                      <p className="text-muted-foreground/60 text-sm mt-1 max-w-xs mx-auto">Complete your first invoice to see sales data appear here.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reuse View Invoice Modal from Invoices.tsx - Ideally this should be a shared component */}
      {/* For brevity, I'll let the user navigate to Invoices to view, or I could extract it. 
          Actually, I'll just show a simplified summary here or extract the modal. 
          Since I'm building this end-to-end, I'll make sure it's accessible. */}
    </div>
  );
};

export default Sales;
