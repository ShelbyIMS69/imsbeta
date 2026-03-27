import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { 
  ScanLine, Search, Download, Filter, 
  Hash, Calendar, User, Shield, Package,
  ArrowUpRight, Clock, ChevronRight
} from 'lucide-react';
import * as XLSX from 'xlsx';

const SerialNumberTracking: React.FC = () => {
  const { serialNumbers } = useStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSerials = serialNumbers.filter(s => 
    s.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.weaponType.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.salesperson.toLowerCase().includes(searchTerm.toLowerCase())
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const downloadSerialDatasheet = () => {
    const data = filteredSerials.map(s => ({
      'Date': new Date(s.date).toLocaleDateString(),
      'Customer': s.customerName,
      'Weapon Type': s.weaponType,
      'Serial Number': s.serialNumber,
      'Salesperson': s.salesperson
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Serial Numbers");
    XLSX.writeFile(wb, `Serial_Tracking_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white flex items-center">
            <ScanLine className="w-8 h-8 mr-3 text-primary" />
            Serial Number Tracking
          </h1>
          <p className="text-muted-foreground mt-1 uppercase tracking-widest text-[10px] font-black">Secure Weapon Inventory Registry • Shelby Company Ltd.</p>
        </div>
        <button
          onClick={downloadSerialDatasheet}
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-2xl flex items-center space-x-2 font-black shadow-lg shadow-primary/25 transition-all active:scale-95 uppercase tracking-wider text-sm"
        >
          <Download className="w-5 h-5" />
          <span>Export Registry</span>
        </button>
      </div>

      {/* Registry Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass border border-white/10 p-5 rounded-2xl flex items-center space-x-4">
          <div className="p-3 bg-primary/20 rounded-xl text-primary border border-primary/20">
            <Shield className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Total Registered</span>
            <span className="text-xl font-black text-white">{serialNumbers.length}</span>
          </div>
        </div>
        <div className="glass border border-white/10 p-5 rounded-2xl flex items-center space-x-4">
          <div className="p-3 bg-blue-500/20 rounded-xl text-blue-400 border border-blue-500/20">
            <Package className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Most Tracked</span>
            <span className="text-xl font-black text-white">Pistol MK II</span>
          </div>
        </div>
        <div className="glass border border-white/10 p-5 rounded-2xl flex items-center space-x-4">
          <div className="p-3 bg-green-500/20 rounded-xl text-green-400 border border-green-500/20">
            <Clock className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Last Entry</span>
            <span className="text-xl font-black text-white">Today</span>
          </div>
        </div>
        <div className="glass border border-white/10 p-5 rounded-2xl flex items-center space-x-4">
          <div className="p-3 bg-orange-500/20 rounded-xl text-orange-400 border border-orange-500/20">
            <User className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Unique Owners</span>
            <span className="text-xl font-black text-white">
              {new Set(serialNumbers.map(s => s.customerName)).size}
            </span>
          </div>
        </div>
      </div>

      {/* Registry Table */}
      <div className="glass border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 bg-secondary/20">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search serials, customers, weapons..."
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
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Serial Number</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Weapon Type</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Owner / Customer</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Registered By</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredSerials.map((serial) => (
                <tr key={serial.id} className="hover:bg-white/5 transition-all group">
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 text-primary">
                        <Hash className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-white font-black tracking-widest text-base group-hover:text-primary transition-colors">
                        {serial.serialNumber}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white/90">{serial.weaponType}</span>
                      <span className="text-[10px] font-black uppercase text-muted-foreground tracking-tighter mt-1 flex items-center">
                        <Package className="w-3 h-3 mr-1" />
                        Classified Weaponry
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-secondary/50 flex items-center justify-center text-[10px] font-black text-muted-foreground border border-white/5">
                        {serial.customerName.charAt(0)}
                      </div>
                      <span className="text-sm font-bold text-white/90">{serial.customerName}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground font-bold">
                      <User className="w-3.5 h-3.5" />
                      <span>{serial.salesperson}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex flex-col items-end">
                      <span className="text-sm font-bold text-white">{new Date(serial.date).toLocaleDateString()}</span>
                      <span className="text-[10px] font-black uppercase text-muted-foreground tracking-tighter mt-0.5">
                        {new Date(serial.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredSerials.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center">
                      <div className="w-20 h-20 rounded-full bg-secondary/30 flex items-center justify-center mb-4">
                        <ScanLine className="w-10 h-10 text-muted-foreground/20" />
                      </div>
                      <h3 className="text-xl font-bold text-white/50">No serial numbers tracked</h3>
                      <p className="text-muted-foreground/60 text-sm mt-1 max-w-xs mx-auto">Weapon serial numbers will appear here automatically after an invoice is created.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SerialNumberTracking;
