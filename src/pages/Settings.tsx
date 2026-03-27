import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { 
  Settings as SettingsIcon, 
  Globe, 
  Image, 
  Shield, 
  Bell, 
  Database,
  Save,
  Check,
  CreditCard,
  DollarSign,
  Languages,
  User,
  LogOut,
  ChevronRight
} from 'lucide-react';

const Settings: React.FC = () => {
  const { settings, updateSettings, currentUser, logout } = useStore();
  const [formData, setFormData] = useState(settings);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const menuItems = [
    { id: 'general', label: 'General Settings', icon: Globe },
    { id: 'appearance', label: 'Appearance', icon: Image },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'billing', label: 'Billing & Currency', icon: CreditCard },
    { id: 'backup', label: 'Backup & Restore', icon: Database },
  ];

  const [activeTab, setActiveTab] = useState('general');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white flex items-center">
            <SettingsIcon className="w-8 h-8 mr-3 text-primary" />
            System Settings
          </h1>
          <p className="text-muted-foreground mt-1 uppercase tracking-widest text-[10px] font-black">Configure your inventory control environment • Shelby Company Ltd.</p>
        </div>
        <button
          onClick={handleSave}
          className={`px-8 py-3 rounded-2xl flex items-center space-x-2 font-black shadow-lg transition-all active:scale-95 uppercase tracking-wider text-sm ${
            isSaved ? 'bg-green-500 text-white' : 'bg-primary text-primary-foreground shadow-primary/25 hover:bg-primary/90'
          }`}
        >
          {isSaved ? <Check className="w-5 h-5" /> : <Save className="w-5 h-5" />}
          <span>{isSaved ? 'Settings Saved' : 'Save Changes'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-1 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl transition-all duration-300 group ${
                activeTab === item.id 
                  ? 'bg-primary text-primary-foreground font-black shadow-xl shadow-primary/20' 
                  : 'bg-secondary/20 border border-white/5 text-muted-foreground hover:bg-secondary/40'
              }`}
            >
              <div className="flex items-center space-x-4">
                <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-primary-foreground' : 'text-primary/70'}`} />
                <span className="text-xs uppercase tracking-widest font-black">{item.label}</span>
              </div>
              <ChevronRight className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ${activeTab === item.id ? 'text-primary-foreground' : 'text-muted-foreground'}`} />
            </button>
          ))}

          <div className="pt-8 border-t border-white/5 mt-8">
            <div className="p-4 bg-destructive/10 rounded-2xl border border-destructive/20">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-destructive/20 rounded-lg text-destructive">
                  <User className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-destructive uppercase tracking-widest">Account</span>
                  <span className="text-xs font-black text-white">{currentUser?.username}</span>
                </div>
              </div>
              <button
                onClick={logout}
                className="w-full py-3 rounded-xl bg-destructive text-destructive-foreground text-[10px] font-black uppercase tracking-widest hover:bg-destructive/90 transition-all flex items-center justify-center space-x-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout Session</span>
              </button>
            </div>
          </div>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3 glass border border-white/10 p-10 rounded-[2.5rem] bg-gradient-to-br from-secondary/20 to-transparent min-h-[600px]">
          {activeTab === 'general' && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="space-y-2">
                <h3 className="text-xl font-black text-white uppercase tracking-tighter italic">General Configuration</h3>
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest opacity-60">Manage your business identification and regional formats.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">System Currency</label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <select
                      value={formData.currency}
                      onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                      className="w-full pl-11 pr-4 py-4 rounded-2xl bg-background/50 border border-white/10 focus:ring-2 focus:ring-primary/50 outline-none transition-all font-black text-xs uppercase tracking-widest appearance-none"
                    >
                      <option value="USD">United States Dollar ($)</option>
                      <option value="EUR">Euro (€)</option>
                      <option value="GBP">British Pound (£)</option>
                      <option value="JPY">Japanese Yen (¥)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">System Language</label>
                  <div className="relative">
                    <Languages className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <select
                      className="w-full pl-11 pr-4 py-4 rounded-2xl bg-background/50 border border-white/10 focus:ring-2 focus:ring-primary/50 outline-none transition-all font-black text-xs uppercase tracking-widest appearance-none"
                    >
                      <option value="en">English (US)</option>
                      <option value="fr">French</option>
                      <option value="de">German</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="pt-10 border-t border-white/5 space-y-6">
                <div className="space-y-2">
                  <h4 className="text-sm font-black text-white uppercase tracking-widest">Company Logo</h4>
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest opacity-60">Displayed on login and invoice headers.</p>
                </div>
                <div className="flex items-center space-x-8 p-6 bg-secondary/10 rounded-3xl border border-white/5 border-dashed">
                  <div className="w-32 h-32 rounded-2xl bg-background/80 flex items-center justify-center p-4 shadow-inner border border-white/10">
                    <img 
                      src={formData.logo} 
                      alt="Current Logo" 
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/128?text=SHELBY';
                      }}
                    />
                  </div>
                  <div className="flex-1 space-y-4">
                    <button className="px-6 py-3 rounded-xl bg-secondary/50 border border-white/10 text-[10px] font-black uppercase tracking-widest hover:bg-secondary transition-all flex items-center space-x-2">
                      <Image className="w-4 h-4 text-primary" />
                      <span>Upload New Logo</span>
                    </button>
                    <p className="text-[8px] font-bold text-muted-foreground uppercase tracking-tighter">Recommended: 512x512px • PNG or SVG format</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab !== 'general' && (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4 animate-in fade-in zoom-in duration-300">
              <div className="p-6 bg-secondary/20 rounded-full border border-white/5">
                <SettingsIcon className="w-12 h-12 text-primary/30 animate-spin-slow" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-tighter italic">Coming Soon</h3>
              <p className="text-xs font-black text-muted-foreground uppercase tracking-widest max-w-xs opacity-60">This module is currently under development for BETA 2 release.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
