import React, { useState } from 'react';
import {
  INITIAL_ACCOUNTS,
  INITIAL_PLATFORMS,
  INITIAL_CATEGORIES,
  INITIAL_SUBDIVISIONS,
  INITIAL_DEPARTMENTS,
  INITIAL_TASKS,
  INITIAL_INTEGRATIONS
} from './data/initialData';
import { SocialAccount, Platform, Category, Subdivision, DailyTask } from './types';
import { ViewerDashboard } from './components/viewer/ViewerDashboard';
import { AccountDetailView } from './components/viewer/AccountDetailView';
import { AdminPanel } from './components/admin/AdminPanel';
import { AdminPasswordModal } from './components/admin/AdminPasswordModal';
import {
  ShieldCheck,
  LayoutDashboard,
  ShieldAlert,
  Crown,
  ChevronDown,
  Sun,
  Moon
} from 'lucide-react';

export function App() {
  // Navigation State
  const [currentView, setCurrentView] = useState<'VIEWER' | 'ADMIN' | 'ACCOUNT_DETAIL'>('VIEWER');
  const [selectedAccount, setSelectedAccount] = useState<SocialAccount | null>(null);

  // User Role Switcher: 'admin' | 'viewer'
  const [userRole, setUserRole] = useState<'admin' | 'viewer'>('viewer');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState<boolean>(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);

  // Theme Mode: Dark (Default) vs Light
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>('dark');

  const toggleTheme = () => {
    setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // App Data State (initially loaded with exact 8 YouTube + 2 Instagram accounts from Excel)
  const [accounts, setAccounts] = useState<SocialAccount[]>(INITIAL_ACCOUNTS);
  const [platforms, setPlatforms] = useState<Platform[]>(INITIAL_PLATFORMS);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [subdivisions, setSubdivisions] = useState<Subdivision[]>(INITIAL_SUBDIVISIONS);
  const [tasks, setTasks] = useState<DailyTask[]>(INITIAL_TASKS);

  // Refresh State
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState('2026-11-29 10:15 AM');

  // Trigger simulated API data refresh
  const handleManualRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      // Simulate refreshed today metrics
      setAccounts((prev) =>
        prev.map((acc) => ({
          ...acc,
          lastRefreshedAt: new Date().toISOString(),
          todayViews: acc.todayViews !== null ? acc.todayViews + Math.floor(Math.random() * 45) : null
        }))
      );
      setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' (Live Synced)');
      setIsRefreshing(false);
    }, 900);
  };

  // Select Account to inspect internal detail page
  const handleSelectAccount = (account: SocialAccount) => {
    setSelectedAccount(account);
    setCurrentView('ACCOUNT_DETAIL');
  };

  // Admin Account Actions
  const handleSaveAccount = (account: SocialAccount) => {
    setAccounts((prev) => {
      const exists = prev.some((a) => a.id === account.id);
      if (exists) {
        return prev.map((a) => (a.id === account.id ? account : a));
      }
      return [account, ...prev];
    });
  };

  const handleDeleteAccount = (id: string) => {
    setAccounts((prev) => prev.filter((a) => a.id !== id));
  };

  const handleAddPlatform = (plat: Platform) => {
    setPlatforms((prev) => [...prev, plat]);
  };

  const handleAddCategory = (cat: Category) => {
    setCategories((prev) => [...prev, cat]);
  };

  const handleAddSubdivision = (sub: Subdivision) => {
    setSubdivisions((prev) => [...prev, sub]);
  };

  const handleAddTask = (task: DailyTask) => {
    setTasks((prev) => [task, ...prev]);
  };

  const handleImportAccounts = (imported: SocialAccount[]) => {
    setAccounts((prev) => [...imported, ...prev]);
  };

  return (
    <div className={`min-h-screen ${themeMode === 'light' ? 'light-mode' : 'bg-[var(--jet-black)]'} text-zinc-100 flex flex-col selection:bg-[var(--platinum-frosting)] selection:text-black transition-colors duration-300`}>
      {/* Top Global Navigation Bar */}
      <header className="sticky top-0 z-40 w-full border-b border-[var(--platinum-frosting)]/20 bg-[#0A090E]/90 backdrop-blur-md">
        <div className="w-full px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo / Brand */}
          <div
            onClick={() => setCurrentView('VIEWER')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[var(--platinum-frosting)] to-[#7E601C] p-0.5 shadow-[0_0_20px_-3px_rgba(228,190,105,0.3)]">
              <div className="h-full w-full rounded-[10px] bg-[#0A090E] flex items-center justify-center">
                <Crown className="w-5 h-5 text-[var(--platinum-frosting)] group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base tracking-wider text-zinc-100 gold-gradient-text uppercase">
                  AuraMetrics
                </span>
                <span className="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-widest bg-[var(--platinum-frosting)]/20 text-[var(--platinum-frosting)] border border-[var(--platinum-frosting)]/30">
                  Enterprise
                </span>
              </div>
              <p className="text-[10px] text-zinc-400 tracking-tight font-medium">Social Intelligence Suite</p>
            </div>
          </div>

          {/* Right: Theme Toggle & Clean Role Switcher */}
          <div className="flex items-center gap-2.5">
            {/* SUN / MOON THEME SWITCHER */}
            <button
              onClick={toggleTheme}
              title={themeMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-[var(--platinum-frosting)] hover:border-[var(--platinum-frosting)]/50 transition-all shadow-sm"
            >
              {themeMode === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-300 animate-in spin-in-90 duration-300" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-500 animate-in spin-in-90 duration-300" />
              )}
            </button>

            {/* Role Switcher (Viewer / Admin only) */}
            <div className="relative">
            <button
              onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
              className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-[var(--platinum-frosting)]/50 transition-all text-xs"
            >
              <div className={`flex h-6 w-6 items-center justify-center rounded-full font-extrabold text-[11px] ${
                userRole === 'admin'
                  ? 'bg-[var(--platinum-frosting)] text-black'
                  : 'bg-zinc-800 text-zinc-300'
              }`}>
                {userRole === 'admin' ? 'AD' : 'VW'}
              </div>
              <div className="text-left">
                <span className="block text-[11px] font-bold text-zinc-100 uppercase tracking-wider">
                  {userRole === 'admin' ? 'Admin' : 'Viewer'}
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
            </button>

            {/* Role Switcher Menu */}
            {isRoleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl bg-zinc-950 border border-zinc-800 shadow-2xl p-1.5 z-50 text-xs">
                <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-zinc-500 border-b border-zinc-800">
                  Switch Active Role
                </div>
                
                {/* 1. VIEWER */}
                <button
                  onClick={() => {
                    setUserRole('viewer');
                    setIsAdminAuthenticated(false);
                    setCurrentView('VIEWER');
                    setIsRoleDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg font-semibold flex items-center justify-between transition-colors ${
                    userRole === 'viewer'
                      ? 'bg-[var(--platinum-frosting)]/15 text-[var(--platinum-frosting)]'
                      : 'text-zinc-300 hover:bg-zinc-900'
                  }`}
                >
                  <span className="uppercase text-[11px]">Viewer</span>
                  {userRole === 'viewer' && <ShieldCheck className="w-3.5 h-3.5" />}
                </button>

                {/* 2. ADMIN */}
                <button
                  onClick={() => {
                    setIsRoleDropdownOpen(false);
                    if (isAdminAuthenticated) {
                      setUserRole('admin');
                      setCurrentView('ADMIN');
                    } else {
                      setIsPasswordModalOpen(true);
                    }
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg font-semibold flex items-center justify-between transition-colors ${
                    userRole === 'admin'
                      ? 'bg-[var(--platinum-frosting)]/15 text-[var(--platinum-frosting)]'
                      : 'text-zinc-300 hover:bg-zinc-900'
                  }`}
                >
                  <span className="uppercase text-[11px]">Admin</span>
                  {userRole === 'admin' && <ShieldCheck className="w-3.5 h-3.5" />}
                </button>
              </div>
            )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area: Responsive Full-Screen & Mobile Viewable */}
      <main className="flex-1 w-full px-3 sm:px-6 lg:px-8 py-6">
        {currentView === 'VIEWER' && (
          <ViewerDashboard
            accounts={accounts}
            platforms={platforms}
            categories={categories}
            subdivisions={subdivisions}
            departments={INITIAL_DEPARTMENTS}
            tasks={tasks}
            onSelectAccount={handleSelectAccount}
            onRefresh={handleManualRefresh}
            isRefreshing={isRefreshing}
            lastUpdated={lastUpdated}
          />
        )}

        {currentView === 'ACCOUNT_DETAIL' && selectedAccount && (
          <AccountDetailView
            account={selectedAccount}
            onBack={() => {
              setIsAdminAuthenticated(false);
              setUserRole('viewer');
              setCurrentView('VIEWER');
            }}
            onEditInAdmin={(acc) => {
              setIsPasswordModalOpen(true);
            }}
          />
        )}

        {currentView === 'ADMIN' && (
          <AdminPanel
            accounts={accounts}
            platforms={platforms}
            categories={categories}
            subdivisions={subdivisions}
            departments={INITIAL_DEPARTMENTS}
            tasks={tasks}
            integrations={INITIAL_INTEGRATIONS}
            onSaveAccount={handleSaveAccount}
            onDeleteAccount={handleDeleteAccount}
            onAddPlatform={handleAddPlatform}
            onAddCategory={handleAddCategory}
            onAddSubdivision={handleAddSubdivision}
            onAddTask={handleAddTask}
            onImportAccounts={handleImportAccounts}
            userRole={userRole}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 bg-[#07060A] py-6 text-center text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-[var(--platinum-frosting)] font-bold">AuraMetrics</span>
            <span>&bull; Production-grade Social Analytics</span>
          </div>
          <div className="flex items-center gap-3 text-zinc-400">
            <span>Palette: Jet Black (#0A090E) & Platinum Frosting (#E4BE69)</span>
          </div>
        </div>
      </footer>
      {/* Admin Password Gate Modal */}
      <AdminPasswordModal
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
        onSuccess={() => {
          setIsAdminAuthenticated(true);
          setUserRole('admin');
          setIsPasswordModalOpen(false);
          setCurrentView('ADMIN');
        }}
      />
    </div>
  );
}

export default App;
