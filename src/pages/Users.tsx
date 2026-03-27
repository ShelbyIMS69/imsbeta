import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { 
  UserCog, UserPlus, Search, Edit2, Trash2, X, 
  Shield, Trophy, DollarSign, PieChart, TrendingUp, 
  Percent, ChevronUp, ChevronDown, Award, Medal
} from 'lucide-react';
import { type User, type Role } from '../types';

const Users: React.FC = () => {
  const { users, addUser, updateUser, deleteProduct, currentUser } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState<Partial<User>>({
    username: '',
    password: '',
    role: 'User',
  });

  // Calculate Rankings
  const rankedUsers = [...users].sort((a, b) => b.totalSales - a.totalSales);

  const filteredUsers = rankedUsers.filter(u => 
    u.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (user?: User) => {
    if (user) {
      setEditingUser(user);
      setFormData(user);
    } else {
      setEditingUser(null);
      setFormData({ username: '', password: '', role: 'User' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      updateUser(editingUser.id, formData);
    } else {
      addUser(formData);
    }
    setIsModalOpen(false);
  };

  const getRankBadge = (index: number) => {
    switch(index) {
      case 0: return <Award className="w-5 h-5 text-yellow-400" />;
      case 1: return <Medal className="w-5 h-5 text-slate-300" />;
      case 2: return <Medal className="w-5 h-5 text-amber-600" />;
      default: return <span className="text-xs font-black text-muted-foreground">#{index + 1}</span>;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white flex items-center">
            <UserCog className="w-8 h-8 mr-3 text-primary" />
            User Management
          </h1>
          <p className="text-muted-foreground mt-1 uppercase tracking-widest text-[10px] font-black">Authorized Access Only • Shelby Company Ltd.</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-2xl flex items-center space-x-2 font-black shadow-lg shadow-primary/25 transition-all active:scale-95"
        >
          <UserPlus className="w-5 h-5" />
          <span>Add User</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass border border-white/10 p-5 rounded-2xl flex items-center space-x-4">
          <div className="p-3 bg-primary/20 rounded-xl text-primary border border-primary/20">
            <Shield className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Total Staff</span>
            <span className="text-xl font-black text-white">{users.length}</span>
          </div>
        </div>
        <div className="glass border border-white/10 p-5 rounded-2xl flex items-center space-x-4">
          <div className="p-3 bg-yellow-500/20 rounded-xl text-yellow-400 border border-yellow-500/20">
            <Trophy className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Top Performer</span>
            <span className="text-xl font-black text-white truncate max-w-[120px]">{rankedUsers[0]?.username || 'N/A'}</span>
          </div>
        </div>
        <div className="glass border border-white/10 p-5 rounded-2xl flex items-center space-x-4">
          <div className="p-3 bg-green-500/20 rounded-xl text-green-400 border border-green-500/20">
            <Percent className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Avg Commission</span>
            <span className="text-xl font-black text-white">20%</span>
          </div>
        </div>
        <div className="glass border border-white/10 p-5 rounded-2xl flex items-center space-x-4">
          <div className="p-3 bg-blue-500/20 rounded-xl text-blue-400 border border-blue-500/20">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Active Month</span>
            <span className="text-xl font-black text-white">Mar 2026</span>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="glass border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-secondary/20">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Filter users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-background/50 border border-white/10 text-sm focus:ring-2 focus:ring-primary/50 outline-none transition-all placeholder:text-muted-foreground/50"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-secondary/40 border-b border-white/10">
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground w-16">Rank</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">User Profile</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Performance (Monthly)</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Commission & Tax</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground text-right">Nett Sales</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredUsers.map((user, index) => (
                <tr key={user.id} className="hover:bg-white/5 transition-all group">
                  <td className="px-8 py-6 text-center">
                    {getRankBadge(index)}
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-2xl bg-secondary/50 flex items-center justify-center border border-white/5 group-hover:border-primary/30 transition-colors">
                        <span className="text-lg font-black text-white/80">{user.username.charAt(0)}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-black text-white">{user.username}</span>
                        <div className="flex items-center mt-1">
                          <span className={`text-[8px] font-black uppercase px-1.5 py-0.5 rounded tracking-tighter ${
                            user.role === 'Admin' ? 'bg-primary/20 text-primary border border-primary/20' : 'bg-secondary/50 text-muted-foreground border border-white/10'
                          }`}>
                            {user.role}
                          </span>
                          <span className="text-[10px] text-muted-foreground font-bold ml-2">{user.month}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <div className="flex justify-between items-center mb-1 max-w-[150px]">
                        <span className="text-[10px] font-black text-muted-foreground uppercase tracking-tighter">Total Sales</span>
                        <span className="text-sm font-black text-white">${user.totalSales.toLocaleString()}</span>
                      </div>
                      <div className="w-full max-w-[150px] h-1.5 bg-secondary/50 rounded-full overflow-hidden border border-white/5">
                        <div 
                          className="h-full bg-primary rounded-full" 
                          style={{ width: `${Math.min((user.totalSales / (rankedUsers[0]?.totalSales || 1)) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="space-y-1">
                      <div className="flex justify-between items-center max-w-[180px]">
                        <span className="text-[10px] font-bold text-muted-foreground">Commission (20%)</span>
                        <span className="text-xs font-bold text-green-400">${user.totalCommission.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center max-w-[180px]">
                        <span className="text-[10px] font-bold text-muted-foreground">Author Tax (20%)</span>
                        <span className="text-xs font-bold text-orange-400">${user.totalAuthorTax.toLocaleString()}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <span className="text-lg font-black text-red-400">
                      -${Math.abs(user.nettSales).toLocaleString()}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-all">
                      <button 
                        onClick={() => handleOpenModal(user)}
                        className="p-2.5 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-all"
                        title="Edit User"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        disabled={user.id === 'admin-1' || user.username === currentUser?.username}
                        onClick={() => deleteProduct(user.id)}
                        className="p-2.5 rounded-xl bg-destructive/10 text-destructive hover:bg-destructive/20 transition-all disabled:opacity-20 disabled:cursor-not-allowed"
                        title="Delete User"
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

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
          <div className="glass w-full max-w-md rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center p-6 border-b border-white/10 bg-secondary/20">
              <h2 className="text-xl font-black flex items-center text-white uppercase tracking-tighter">
                {editingUser ? <Edit2 className="w-5 h-5 mr-3 text-primary" /> : <UserPlus className="w-5 h-5 mr-3 text-primary" />}
                {editingUser ? 'Edit User' : 'Create Staff Member'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 rounded-xl hover:bg-white/10 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Username</label>
                <input
                  type="text"
                  required
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="w-full px-5 py-4 rounded-2xl bg-secondary/30 border border-white/10 outline-none focus:ring-2 focus:ring-primary/50 text-white transition-all font-bold"
                  placeholder="Staff username"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Password</label>
                <input
                  type="password"
                  required={!editingUser}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-5 py-4 rounded-2xl bg-secondary/30 border border-white/10 outline-none focus:ring-2 focus:ring-primary/50 text-white transition-all font-bold"
                  placeholder={editingUser ? "Leave blank to keep same" : "••••••••"}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Access Role</label>
                <div className="grid grid-cols-2 gap-3">
                  {(['User', 'Admin'] as Role[]).map(role => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setFormData({ ...formData, role })}
                      className={`px-4 py-4 rounded-2xl border transition-all font-black text-xs uppercase tracking-widest ${
                        formData.role === role 
                          ? 'bg-primary border-primary text-primary-foreground shadow-lg shadow-primary/20' 
                          : 'bg-secondary/30 border-white/10 text-muted-foreground hover:bg-secondary/50'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-4 rounded-2xl bg-secondary/50 border border-white/10 font-black text-xs uppercase tracking-widest hover:bg-secondary transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-4 rounded-2xl bg-primary text-primary-foreground font-black text-xs uppercase tracking-widest shadow-xl shadow-primary/30 hover:bg-primary/90 transition-all active:scale-95"
                >
                  {editingUser ? 'Save Changes' : 'Confirm Hire'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;
