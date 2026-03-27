import React, { useState, useEffect, useMemo } from 'react';
import { useStore } from '../store/useStore';
import { 
  Plus, Search, Edit2, Trash2, Eye, Download, X, 
  ShoppingCart, Trash, UserPlus, Calculator, 
  Percent, Hash, Info, ChevronDown, Check,
  CreditCard, Calendar, Clock
} from 'lucide-react';
import { Invoice, InvoiceItem, Product, Customer } from '../types';
import { PRODUCT_VARIATIONS, VariationSet } from '../utils/variations';
import * as XLSX from 'xlsx';

const Invoices: React.FC = () => {
  const { 
    invoices, products, customers, addInvoice, updateInvoice, deleteInvoice, addCustomer 
  } = useStore();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingInvoice, setViewingInvoice] = useState<Invoice | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Form State
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [customerSearch, setCustomerSearch] = useState('');
  const [lineItems, setLineItems] = useState<InvoiceItem[]>([]);
  const [taxPercent, setTaxPercent] = useState(0);
  const [isDME, setIsDME] = useState(false);
  const [useVariation, setUseVariation] = useState(false);
  const [selectedVariation, setSelectedVariation] = useState<string>('');

  const filteredInvoices = invoices.filter(inv => 
    inv.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inv.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(customerSearch.toLowerCase())
  );

  // Totals Calculation
  const subtotal = useMemo(() => 
    lineItems.reduce((acc, item) => acc + item.total, 0)
  , [lineItems]);

  const taxAmount = useMemo(() => 
    (subtotal * taxPercent) / 100
  , [subtotal, taxPercent]);

  const totalAmount = useMemo(() => {
    const baseTotal = subtotal + taxAmount;
    if (isDME) {
      return baseTotal * 0.2; // Subtotal minus 80% is 20%
    }
    return baseTotal;
  }, [subtotal, taxAmount, isDME]);

  // Handle Variation Change
  useEffect(() => {
    if (useVariation && selectedVariation) {
      const variation = PRODUCT_VARIATIONS.find(v => v.name === selectedVariation);
      if (variation) {
        const newItems: InvoiceItem[] = variation.items.map(vItem => {
          const product = products.find(p => p.name === vItem.productName);
          const price = product?.itemPrice || 0;
          return {
            productId: product?.id || 'temp-' + Math.random(),
            productName: vItem.productName,
            description: product?.description || '',
            quantity: vItem.quantity,
            unitPrice: price,
            serialNumber: '',
            total: vItem.quantity * price
          };
        });
        setLineItems(newItems);
      }
    }
  }, [useVariation, selectedVariation, products]);

  const handleAddItem = (product: Product) => {
    const newItem: InvoiceItem = {
      productId: product.id,
      productName: product.name,
      description: product.description,
      quantity: 1,
      unitPrice: product.itemPrice,
      serialNumber: '',
      total: product.itemPrice
    };
    setLineItems([...lineItems, newItem]);
  };

  const updateItem = (index: number, updates: Partial<InvoiceItem>) => {
    const newItems = [...lineItems];
    const updatedItem = { ...newItems[index], ...updates };
    updatedItem.total = updatedItem.quantity * updatedItem.unitPrice;
    newItems[index] = updatedItem;
    setLineItems(newItems);
  };

  const removeItem = (index: number) => {
    setLineItems(lineItems.filter((_, i) => i !== index));
  };

  const handleSaveInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const customer = customers.find(c => c.id === selectedCustomerId);
    if (!customer || lineItems.length === 0) return;

    const invoiceData: Partial<Invoice> = {
      customerId: selectedCustomerId,
      customerName: customer.name,
      items: lineItems,
      subtotal,
      taxPercent,
      taxAmount,
      totalAmount,
      isDME,
      variationName: useVariation ? selectedVariation : undefined,
    };

    addInvoice(invoiceData);
    setIsModalOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setSelectedCustomerId('');
    setCustomerSearch('');
    setLineItems([]);
    setTaxPercent(0);
    setIsDME(false);
    setUseVariation(false);
    setSelectedVariation('');
  };

  const downloadDatasheet = () => {
    const data = invoices.map(inv => ({
      'Invoice No': inv.invoiceNo,
      'Date': new Date(inv.date).toLocaleDateString(),
      'Customer': inv.customerName,
      'Subtotal': inv.subtotal,
      'Tax %': inv.taxPercent,
      'Total Amount': inv.totalAmount,
      'Created By': inv.createdBy
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Invoices");
    XLSX.writeFile(wb, "Invoices_Report.xlsx");
  };

  const handleAddCustomer = () => {
    const name = prompt('Enter new customer name:');
    if (name) {
      addCustomer({ name });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Invoices</h1>
          <p className="text-muted-foreground mt-1">Generate and manage billing for your clients.</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={downloadDatasheet}
            className="bg-secondary hover:bg-secondary/80 text-foreground px-4 py-2.5 rounded-xl flex items-center space-x-2 font-bold transition-all border border-white/10"
          >
            <Download className="w-5 h-5" />
            <span>Export Datasheet</span>
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2.5 rounded-xl flex items-center space-x-2 font-bold shadow-lg shadow-primary/25 transition-all"
          >
            <Plus className="w-5 h-5" />
            <span>Create Invoice</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="glass border border-white/10 p-4 rounded-2xl">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by customer or invoice no..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-secondary/30 border border-white/10 text-sm focus:ring-2 focus:ring-primary/50 outline-none transition-all placeholder:text-muted-foreground/50"
          />
        </div>
      </div>

      {/* Invoices Table */}
      <div className="glass border border-white/10 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-secondary/50 border-b border-white/10">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Invoice No</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Date</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Customer</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Total Amount</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Status</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-muted-foreground text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredInvoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <span className="font-mono text-primary font-bold">{inv.invoiceNo}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-white text-sm">{new Date(inv.date).toLocaleDateString()}</span>
                      <span className="text-xs text-muted-foreground">{new Date(inv.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium text-white">{inv.customerName}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-lg font-bold ${inv.isDME ? 'text-orange-400' : 'text-green-400'}`}>
                      ${inv.totalAmount.toLocaleString()}
                    </span>
                    {inv.isDME && <span className="ml-2 text-[10px] bg-orange-500/10 text-orange-500 px-1.5 py-0.5 rounded font-bold uppercase">DME</span>}
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded-lg bg-green-500/10 text-green-500 text-[10px] font-bold uppercase tracking-wider border border-green-500/20">
                      Paid
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => setViewingInvoice(inv)}
                        className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                        title="View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => deleteInvoice(inv.id)}
                        className="p-2 rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Invoice Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
          <div className="glass w-full max-w-6xl h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col border border-white/10 animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center p-6 border-b border-white/10 bg-secondary/20">
              <div>
                <h2 className="text-2xl font-bold flex items-center text-white">
                  <Plus className="w-6 h-6 mr-3 text-primary" />
                  Create New Invoice
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5 uppercase tracking-widest font-semibold">Automatic ID: INV-{Date.now().toString().slice(-6)}</p>
              </div>
              <button onClick={() => { setIsModalOpen(false); resetForm(); }} className="p-2 rounded-xl hover:bg-white/10 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSaveInvoice} className="flex-1 overflow-hidden flex flex-col">
              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Customer Selection */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-primary uppercase tracking-widest flex items-center">
                      <Users className="w-4 h-4 mr-2" />
                      Customer Details
                    </h3>
                    <div className="relative group">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                      <input
                        type="text"
                        placeholder="Search customers..."
                        value={customerSearch}
                        onChange={(e) => setCustomerSearch(e.target.value)}
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-secondary/30 border border-white/10 focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                      />
                    </div>
                    <div className="max-h-40 overflow-y-auto border border-white/5 rounded-2xl bg-secondary/10 p-2 space-y-1">
                      {filteredCustomers.map(c => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setSelectedCustomerId(c.id)}
                          className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-all flex items-center justify-between ${
                            selectedCustomerId === c.id 
                              ? 'bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/20' 
                              : 'hover:bg-white/5 text-muted-foreground'
                          }`}
                        >
                          <span>{c.name}</span>
                          {selectedCustomerId === c.id && <Check className="w-4 h-4" />}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={handleAddCustomer}
                      className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-2xl bg-secondary/50 border border-white/10 text-xs font-bold hover:bg-secondary transition-colors"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>Add New Customer</span>
                    </button>
                  </div>

                  {/* Variation Settings */}
                  <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-primary uppercase tracking-widest flex items-center">
                        <Calculator className="w-4 h-4 mr-2" />
                        Invoice Configuration
                      </h3>
                      <div className="flex items-center space-x-4">
                        <label className="flex items-center space-x-2 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={useVariation}
                            onChange={(e) => setUseVariation(e.target.checked)}
                            className="w-5 h-5 rounded-lg bg-secondary/50 border-white/10 text-primary focus:ring-primary/50"
                          />
                          <span className="text-sm font-bold text-muted-foreground group-hover:text-white transition-colors">Use Product Variation</span>
                        </label>
                        <label className="flex items-center space-x-2 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={isDME}
                            onChange={(e) => setIsDME(e.target.checked)}
                            className="w-5 h-5 rounded-lg bg-secondary/50 border-white/10 text-orange-500 focus:ring-orange-500/50"
                          />
                          <span className="text-sm font-bold text-muted-foreground group-hover:text-orange-400 transition-colors">DME (80% Off)</span>
                        </label>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {useVariation && (
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest ml-1">Select Variation Set</label>
                          <div className="relative">
                            <select
                              value={selectedVariation}
                              onChange={(e) => setSelectedVariation(e.target.value)}
                              className="w-full pl-4 pr-10 py-3.5 rounded-2xl bg-secondary/30 border border-white/10 appearance-none focus:ring-2 focus:ring-primary/50 outline-none transition-all text-sm font-bold"
                            >
                              <option value="">Choose a set...</option>
                              {PRODUCT_VARIATIONS.map(v => (
                                <option key={v.name} value={v.name}>{v.name}</option>
                              ))}
                            </select>
                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-muted-foreground" />
                          </div>
                        </div>
                      )}
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest ml-1">Tax Rate (%)</label>
                        <div className="relative">
                          <Percent className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={taxPercent}
                            onChange={(e) => setTaxPercent(Number(e.target.value))}
                            className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-secondary/30 border border-white/10 focus:ring-2 focus:ring-primary/50 outline-none transition-all text-sm font-bold"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Line Items */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-primary uppercase tracking-widest flex items-center">
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Line Items
                    </h3>
                    <div className="relative group w-64">
                      <Plus className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                      <select
                        onChange={(e) => {
                          const p = products.find(prod => prod.id === e.target.value);
                          if (p) handleAddItem(p);
                          e.target.value = "";
                        }}
                        className="w-full pl-10 pr-4 py-2 rounded-xl bg-primary/10 border border-primary/20 text-primary text-xs font-bold focus:ring-2 focus:ring-primary/50 outline-none transition-all cursor-pointer appearance-none hover:bg-primary/20"
                      >
                        <option value="">Add Individual Product...</option>
                        {products.map(p => (
                          <option key={p.id} value={p.id} disabled={p.stock <= 0}>
                            {p.name} (${p.itemPrice}) {p.stock <= 0 ? '(Out of Stock)' : ''}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="glass border border-white/10 rounded-2xl overflow-hidden shadow-inner">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-secondary/40 border-b border-white/10">
                          <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Product</th>
                          <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground w-24 text-center">Qty</th>
                          <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground w-32">Unit Price</th>
                          <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Serial Number</th>
                          <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground w-32 text-right">Total</th>
                          <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground w-16 text-right"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {lineItems.map((item, index) => (
                          <tr key={index} className="hover:bg-white/5 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex flex-col">
                                <span className="text-sm font-bold text-white">{item.productName}</span>
                                <span className="text-[10px] text-muted-foreground line-clamp-1">{item.description}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <input
                                type="number"
                                min="1"
                                value={item.quantity}
                                onChange={(e) => updateItem(index, { quantity: Number(e.target.value) })}
                                className="w-16 px-2 py-1.5 rounded-lg bg-secondary/30 border border-white/10 text-center text-sm font-bold focus:ring-1 focus:ring-primary outline-none"
                              />
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center text-sm font-bold text-white/80">
                                <span className="mr-1 opacity-50">$</span>
                                <input
                                  type="number"
                                  min="0"
                                  step="0.01"
                                  value={item.unitPrice}
                                  onChange={(e) => updateItem(index, { unitPrice: Number(e.target.value) })}
                                  className="w-20 bg-transparent border-none p-0 focus:ring-0 outline-none font-bold"
                                />
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="relative group">
                                <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                <input
                                  type="text"
                                  placeholder="Serial No."
                                  value={item.serialNumber}
                                  onChange={(e) => updateItem(index, { serialNumber: e.target.value })}
                                  className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-secondary/30 border border-white/10 text-xs focus:ring-1 focus:ring-primary outline-none transition-all"
                                />
                              </div>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <span className="text-sm font-bold text-white">${item.total.toLocaleString()}</span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <button
                                type="button"
                                onClick={() => removeItem(index)}
                                className="p-1.5 rounded-lg hover:bg-destructive/20 text-destructive transition-colors"
                              >
                                <Trash className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                        {lineItems.length === 0 && (
                          <tr>
                            <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground italic text-sm">
                              No items added yet. Use variations or add individual products.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Summary Footer */}
              <div className="p-8 border-t border-white/10 bg-secondary/20 flex flex-col md:flex-row justify-between items-end md:items-center gap-6">
                <div className="flex space-x-8">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Subtotal</span>
                    <span className="text-2xl font-bold text-white/90">${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Tax ({taxPercent}%)</span>
                    <span className="text-2xl font-bold text-white/90">${taxAmount.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-6">
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">Total Amount Due</span>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-4xl font-black text-primary">${totalAmount.toLocaleString()}</span>
                      {isDME && <span className="text-sm font-bold text-orange-400 animate-pulse">DME APPLIED</span>}
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={!selectedCustomerId || lineItems.length === 0}
                    className="px-10 py-5 rounded-2xl bg-primary text-primary-foreground font-black text-lg shadow-2xl shadow-primary/40 hover:bg-primary/90 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider"
                  >
                    Confirm & Save
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Invoice Modal */}
      {viewingInvoice && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white text-black w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 flex flex-col">
            {/* Professional Invoice Header */}
            <div className="p-10 border-b-2 border-slate-100 flex justify-between items-start bg-slate-50/50">
              <div className="flex flex-col items-center justify-center space-y-2">
                <img 
                  src="/logo.png" 
                  alt="Shelby Company Logo" 
                  className="w-32 h-32 object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/128?text=SHELBY';
                  }}
                />
                <div className="text-center">
                  <h2 className="text-xl font-black tracking-tighter uppercase italic">Shelby Company Ltd.</h2>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Birmingham • Est. 2020</p>
                </div>
              </div>
              <div className="text-right space-y-1">
                <h1 className="text-4xl font-black uppercase tracking-tighter text-slate-800">Invoice</h1>
                <div className="pt-4 flex flex-col space-y-1">
                  <div className="flex justify-end space-x-2 text-sm">
                    <span className="font-bold text-slate-400 uppercase tracking-widest text-xs">Number</span>
                    <span className="font-black text-slate-900">{viewingInvoice.invoiceNo}</span>
                  </div>
                  <div className="flex justify-end space-x-2 text-sm">
                    <span className="font-bold text-slate-400 uppercase tracking-widest text-xs">Date</span>
                    <span className="font-bold text-slate-700">{new Date(viewingInvoice.date).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 p-10 space-y-10 overflow-y-auto">
              <div className="grid grid-cols-2 gap-20">
                <div className="space-y-3">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100 pb-2">Billed To</h3>
                  <div className="space-y-1">
                    <p className="text-2xl font-black text-slate-900">{viewingInvoice.customerName}</p>
                    <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">ID: {viewingInvoice.customerId.toUpperCase()}</p>
                  </div>
                </div>
                <div className="space-y-3 text-right">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100 pb-2">Salesperson</h3>
                  <p className="text-xl font-bold text-slate-800">{viewingInvoice.createdBy}</p>
                </div>
              </div>

              <div className="space-y-4">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b-2 border-slate-900">
                      <th className="py-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">Description</th>
                      <th className="py-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 text-center">Qty</th>
                      <th className="py-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 text-right">Unit Price</th>
                      <th className="py-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 text-right">Serial No.</th>
                      <th className="py-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {viewingInvoice.items.map((item, idx) => (
                      <tr key={idx}>
                        <td className="py-5">
                          <p className="font-black text-slate-900">{item.productName}</p>
                          <p className="text-xs font-bold text-slate-400">{item.description}</p>
                        </td>
                        <td className="py-5 text-center font-bold text-slate-700">{item.quantity}</td>
                        <td className="py-5 text-right font-bold text-slate-700">${item.unitPrice.toLocaleString()}</td>
                        <td className="py-5 text-right font-mono text-xs font-bold text-slate-500">{item.serialNumber || '—'}</td>
                        <td className="py-5 text-right font-black text-slate-900">${item.total.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-end">
                <div className="w-64 space-y-3">
                  <div className="flex justify-between text-sm font-bold text-slate-500">
                    <span>Subtotal</span>
                    <span>${viewingInvoice.subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-slate-500">
                    <span>Tax ({viewingInvoice.taxPercent}%)</span>
                    <span>${viewingInvoice.taxAmount.toLocaleString()}</span>
                  </div>
                  {viewingInvoice.isDME && (
                    <div className="flex justify-between text-xs font-black text-orange-600 uppercase italic">
                      <span>DME Adjustment</span>
                      <span>-80%</span>
                    </div>
                  )}
                  <div className="pt-4 border-t-2 border-slate-900 flex justify-between items-center">
                    <span className="text-sm font-black uppercase tracking-widest">Total</span>
                    <span className="text-3xl font-black text-slate-900">${viewingInvoice.totalAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-10 bg-slate-900 text-white flex justify-between items-center">
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-50">Authorized Signature</p>
                <p className="text-xl font-serif italic font-bold">Shelby Company Ltd.</p>
              </div>
              <div className="flex space-x-4">
                <button 
                  onClick={() => window.print()}
                  className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold transition-all flex items-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Print PDF</span>
                </button>
                <button 
                  onClick={() => setViewingInvoice(null)}
                  className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-black transition-all hover:bg-primary/90"
                >
                  Close Invoice
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Invoices;
