import React from 'react';
import { useStore } from '../store/useStore';
import { 
  TrendingUp, Users, Package, FileText, 
  DollarSign, ShoppingBag, ArrowUpRight, ArrowDownRight,
  Trophy, Award, Medal, Crown, Activity,
  Clock, Calendar, Wallet, Percent, ChevronRight
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

const Dashboard: React.FC = () => {
  const { products, customers, invoices, users, currentUser } = useStore();

  const totalSales = invoices.reduce((acc, inv) => acc + inv.totalAmount, 0);
  const totalStockValue = products.reduce((acc, p) => acc + (p.itemPrice * p.stock), 0);
  const totalOrders = invoices.length;
  const activeCustomers = customers.length;

  // Monthly Data (Mock for visualization)
  const chartData = [
    { name: 'Week 1', sales: totalSales * 0.15 },
    { name: 'Week 2', sales: totalSales * 0.25 },
    { name: 'Week 3', sales: totalSales * 0.35 },
    { name: 'Week 4', sales: totalSales * 0.25 },
  ];

  // Ranking System
  const rankedUsers = [...users].sort((a, b) => b.totalSales - a.totalSales);

  const getRankIcon = (index: number) => {
    switch(index) {
      case 0: return <Crown className="w-5 h-5 text-yellow-400" />;
      case 1: return <Medal className="w-5 h-5 text-slate-300" />;
      case 2: return <Medal className="w-5 h-5 text-amber-600" />;
      default: return <span className="text-xs font-black text-muted-foreground">#{index + 1}</span>;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-white flex items-center italic">
            DASHBOARD
            <span className="ml-3 px-2 py-1 bg-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.3em] rounded border border-primary/30 not-italic">Live Stats</span>
          </h1>
          <p className="text-muted-foreground mt-1 uppercase tracking-widest text-[10px] font-black opacity-60">Shelby Company Ltd. • Internal Operations Control</p>
        </div>
        <div className="flex items-center space-x-3 bg-secondary/30 p-2 rounded-2xl border border-white/5 backdrop-blur-md">
          <Calendar className="w-4 h-4 text-primary ml-2" />
          <span className="text-xs font-black uppercase tracking-widest pr-4 border-r border-white/10">March 2026</span>
          <Clock className="w-4 h-4 text-primary ml-2" />
          <span className="text-xs font-black uppercase tracking-widest pr-2">18:45 PM</span>
        </div>
      </div>

      {/* Primary Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass border border-white/10 p-6 rounded-[2rem] bg-gradient-to-br from-primary/10 via-transparent to-transparent group hover:scale-[1.02] transition-all duration-300 relative overflow-hidden shadow-2xl">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all" />
          <div className="flex items-center justify-between mb-6">
            <div className="p-4 bg-primary/20 rounded-2xl text-primary border border-primary/20 shadow-lg shadow-primary/10">
              <DollarSign className="w-7 h-7" />
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Gross Revenue</span>
              <div className="flex items-center text-xs text-green-400 font-black mt-1">
                <ArrowUpRight className="w-3 h-3 mr-0.5" />
                <span>24%</span>
              </div>
            </div>
          </div>
          <h2 className="text-4xl font-black text-white tracking-tighter">${totalSales.toLocaleString()}</h2>
        </div>

        <div className="glass border border-white/10 p-6 rounded-[2rem] bg-gradient-to-br from-blue-500/10 via-transparent to-transparent group hover:scale-[1.02] transition-all duration-300 relative overflow-hidden shadow-2xl">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all" />
          <div className="flex items-center justify-between mb-6">
            <div className="p-4 bg-blue-500/20 rounded-2xl text-blue-400 border border-blue-500/20 shadow-lg shadow-blue-500/10">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em]">Total Orders</span>
              <div className="flex items-center text-xs text-blue-400 font-black mt-1">
                <Activity className="w-3 h-3 mr-0.5" />
                <span>+12 Today</span>
              </div>
            </div>
          </div>
          <h2 className="text-4xl font-black text-white tracking-tighter">{totalOrders.toLocaleString()}</h2>
        </div>

        <div className="glass border border-white/10 p-6 rounded-[2rem] bg-gradient-to-br from-orange-500/10 via-transparent to-transparent group hover:scale-[1.02] transition-all duration-300 relative overflow-hidden shadow-2xl">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-orange-500/10 rounded-full blur-2xl group-hover:bg-orange-500/20 transition-all" />
          <div className="flex items-center justify-between mb-6">
            <div className="p-4 bg-orange-500/20 rounded-2xl text-orange-400 border border-orange-500/20 shadow-lg shadow-orange-500/10">
              <Package className="w-7 h-7" />
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-black text-orange-400 uppercase tracking-[0.2em]">Inventory Value</span>
              <div className="flex items-center text-xs text-orange-400 font-black mt-1">
                <Percent className="w-3 h-3 mr-0.5" />
                <span>94% Stocked</span>
              </div>
            </div>
          </div>
          <h2 className="text-4xl font-black text-white tracking-tighter">${totalStockValue.toLocaleString()}</h2>
        </div>

        <div className="glass border border-white/10 p-6 rounded-[2rem] bg-gradient-to-br from-purple-500/10 via-transparent to-transparent group hover:scale-[1.02] transition-all duration-300 relative overflow-hidden shadow-2xl">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all" />
          <div className="flex items-center justify-between mb-6">
            <div className="p-4 bg-purple-500/20 rounded-2xl text-purple-400 border border-purple-500/20 shadow-lg shadow-purple-500/10">
              <Users className="w-7 h-7" />
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-black text-purple-400 uppercase tracking-[0.2em]">Total Clients</span>
              <div className="flex items-center text-xs text-purple-400 font-black mt-1">
                <ChevronRight className="w-3 h-3 mr-0.5" />
                <span>Active Base</span>
              </div>
            </div>
          </div>
          <h2 className="text-4xl font-black text-white tracking-tighter">{activeCustomers.toLocaleString()}</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Chart */}
        <div className="lg:col-span-2 glass border border-white/10 p-8 rounded-[2.5rem] relative overflow-hidden">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-tighter italic">Performance Overview</h3>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">Sales volume tracking over the last 4 weeks</p>
            </div>
            <div className="flex space-x-2">
              <div className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest border border-primary/20">Revenue</div>
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: 'rgba(255,255,255,0.3)', fontSize: 10, fontWeight: 900, textTransform: 'uppercase'}}
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', color: '#fff'}}
                  itemStyle={{color: '#3b82f6', fontWeight: 900}}
                />
                <Area type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Commission Ranking */}
        <div className="glass border border-white/10 p-8 rounded-[2.5rem] flex flex-col relative overflow-hidden bg-gradient-to-b from-transparent to-primary/5">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-tighter italic flex items-center">
                <Trophy className="w-5 h-5 mr-2 text-yellow-400" />
                Ranking System
              </h3>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">Commission Leaderboard</p>
            </div>
            <Award className="w-8 h-8 text-primary opacity-20" />
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
            {rankedUsers.map((user, index) => (
              <div 
                key={user.id} 
                className={`p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                  index === 0 
                    ? 'bg-primary/20 border-primary/30 shadow-lg shadow-primary/5' 
                    : 'bg-secondary/20 border-white/5 hover:border-white/10'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 flex items-center justify-center">
                    {getRankIcon(index)}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-black text-white group-hover:text-primary transition-colors">{user.username}</span>
                    <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-0.5">
                      ${user.totalCommission.toLocaleString()} Commission
                    </span>
                  </div>
                </div>
                <div className="text-right flex flex-col">
                  <span className="text-sm font-black text-white italic">${user.totalSales.toLocaleString()}</span>
                  <span className="text-[8px] font-black text-muted-foreground uppercase tracking-tighter">Total Sales</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-white/5">
            <div className="flex items-center justify-between p-4 bg-primary/10 rounded-2xl border border-primary/20">
              <div className="flex items-center space-x-3">
                <Wallet className="w-5 h-5 text-primary" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-primary uppercase tracking-widest">My Nett Sales</span>
                  <span className="text-lg font-black text-white">
                    -${Math.abs(currentUser?.nettSales || 0).toLocaleString()}
                  </span>
                </div>
              </div>
              <Activity className="w-5 h-5 text-primary opacity-50" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
