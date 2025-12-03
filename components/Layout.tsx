import React, { useState } from 'react';
import { LayoutDashboard, Package, FileText, PieChart, Wallet, Menu, ChevronDown, ChevronRight, ShoppingCart, Receipt, Users, RefreshCw, WifiOff, FileCheck2, Calculator, Landmark } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSales } from '../context/SalesContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentRates, ratesLoading, ratesError, refreshRates } = useSales();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSalesMenuOpen, setIsSalesMenuOpen] = useState(true);
  const [isAccountingMenuOpen, setIsAccountingMenuOpen] = useState(true);

  // Helper to determine if a path is active
  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800 font-sans overflow-hidden print:h-auto print:overflow-visible print:block">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white shadow-xl print:hidden">
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <Wallet className="w-8 h-8 text-blue-400" />
            <div>
              <h1 className="text-xl font-bold tracking-tight">KOBİ Sys</h1>
              <p className="text-xs text-slate-400">Ticari Yönetim</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {/* Dashboard */}
          <button
            onClick={() => navigate('/')}
            className={`flex items-center w-full gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
              location.pathname === '/' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <LayoutDashboard size={20} />
            <span className="font-medium">Panel</span>
          </button>

          {/* Stock */}
          <button
            onClick={() => navigate('/stock')}
            className={`flex items-center w-full gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
              isActive('/stock') ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Package size={20} />
            <span className="font-medium">Stok Yönetimi</span>
          </button>

          {/* Sales Dropdown */}
          <div className="space-y-1">
            <button
              onClick={() => setIsSalesMenuOpen(!isSalesMenuOpen)}
              className={`flex items-center justify-between w-full gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                isActive('/sales') && !isActive('/sales/reconciliation') ? 'text-white bg-slate-800' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <ShoppingCart size={20} />
                <span className="font-medium">Satışlar</span>
              </div>
              {isSalesMenuOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </button>
            
            {isSalesMenuOpen && (
              <div className="pl-12 space-y-1">
                <button
                   onClick={() => navigate('/sales/quotes')}
                   className={`flex items-center w-full gap-2 px-2 py-2 rounded-lg text-sm transition-colors ${
                     isActive('/sales/quotes') || location.pathname.includes('/quote') ? 'text-blue-400 font-medium' : 'text-slate-400 hover:text-white'
                   }`}
                >
                   <FileText size={16} /> Teklifler
                </button>
                <button
                   onClick={() => navigate('/sales/orders')}
                   className={`flex items-center w-full gap-2 px-2 py-2 rounded-lg text-sm transition-colors ${
                     isActive('/sales/orders') || location.pathname.includes('/order') ? 'text-blue-400 font-medium' : 'text-slate-400 hover:text-white'
                   }`}
                >
                   <Package size={16} /> Siparişler
                </button>
                <button
                   onClick={() => navigate('/sales/invoices')}
                   className={`flex items-center w-full gap-2 px-2 py-2 rounded-lg text-sm transition-colors ${
                     isActive('/sales/invoices') || location.pathname.includes('/invoice') ? 'text-blue-400 font-medium' : 'text-slate-400 hover:text-white'
                   }`}
                >
                   <Receipt size={16} /> Faturalar
                </button>
                <button
                   onClick={() => navigate('/sales/customers')}
                   className={`flex items-center w-full gap-2 px-2 py-2 rounded-lg text-sm transition-colors ${
                     isActive('/sales/customers') ? 'text-blue-400 font-medium' : 'text-slate-400 hover:text-white'
                   }`}
                >
                   <Users size={16} /> Müşteriler
                </button>
              </div>
            )}
          </div>

          {/* Accounting Dropdown */}
          <div className="space-y-1">
            <button
              onClick={() => setIsAccountingMenuOpen(!isAccountingMenuOpen)}
              className={`flex items-center justify-between w-full gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                isActive('/accounting') ? 'text-white bg-slate-800' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Calculator size={20} />
                <span className="font-medium">Muhasebe</span>
              </div>
              {isAccountingMenuOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </button>
            
            {isAccountingMenuOpen && (
              <div className="pl-12 space-y-1">
                <button
                   onClick={() => navigate('/accounting/banks')}
                   className={`flex items-center w-full gap-2 px-2 py-2 rounded-lg text-sm transition-colors ${
                     isActive('/accounting/banks') ? 'text-blue-400 font-medium' : 'text-slate-400 hover:text-white'
                   }`}
                >
                   <Landmark size={16} /> Bankalar & Kasalar
                </button>
                <button
                   onClick={() => navigate('/sales/reconciliation')}
                   className={`flex items-center w-full gap-2 px-2 py-2 rounded-lg text-sm transition-colors ${
                     isActive('/sales/reconciliation') ? 'text-blue-400 font-medium' : 'text-slate-400 hover:text-white'
                   }`}
                >
                   <FileCheck2 size={16} /> Mutabakat
                </button>
              </div>
            )}
          </div>

          {/* Reports */}
          <button
            onClick={() => navigate('/reports')}
            className={`flex items-center w-full gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
              isActive('/reports') ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <PieChart size={20} />
            <span className="font-medium">Raporlar & FIFO</span>
          </button>
        </nav>
        
        {/* FX Rates Widget */}
        <div className="p-4 bg-slate-800/50">
            <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-400">TCMB Döviz Satış</span>
                <button onClick={refreshRates} className={`text-slate-400 hover:text-white ${ratesLoading ? 'animate-spin' : ''}`} title="Yenile">
                    <RefreshCw size={12} />
                </button>
            </div>
            {ratesError ? (
                <div className="text-xs text-red-400 flex items-center gap-1">
                    <WifiOff size={12} /> Bağlantı Hatası
                </div>
            ) : currentRates ? (
                <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-300">USD</span>
                        <span className="font-mono font-bold text-emerald-400">{currentRates.USD.toFixed(4)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-300">EUR</span>
                        <span className="font-mono font-bold text-emerald-400">{currentRates.EUR.toFixed(4)}</span>
                    </div>
                    <div className="text-[10px] text-slate-500 text-right mt-1">
                        {currentRates.date}
                    </div>
                </div>
            ) : (
                <div className="text-xs text-slate-500">Yükleniyor...</div>
            )}
        </div>

        <div className="p-4 border-t border-slate-700">
          <div className="bg-slate-800 rounded-lg p-3">
            <p className="text-xs text-slate-400 mb-1">Aktif Kullanıcı</p>
            <p className="text-sm font-semibold">Admin (Self-Hosted)</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden print:h-auto print:overflow-visible print:block">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 shadow-sm z-10 print:hidden">
           <div className="flex items-center gap-2">
            <Wallet className="w-6 h-6 text-blue-600" />
            <span className="font-bold text-lg text-slate-900">KOBİ Sys</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <Menu className="text-slate-600" />
          </button>
        </header>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
           <div className="md:hidden absolute top-16 left-0 w-full bg-slate-900 text-white z-20 shadow-xl border-t border-slate-700 p-4 print:hidden">
             <nav className="space-y-4">
                <button onClick={() => { navigate('/'); setIsMobileMenuOpen(false); }} className="block w-full text-left py-2">Panel</button>
                <button onClick={() => { navigate('/stock'); setIsMobileMenuOpen(false); }} className="block w-full text-left py-2">Stok</button>
                <div className="border-l-2 border-slate-700 pl-4 space-y-2">
                   <p className="text-xs text-slate-500 uppercase">Satışlar</p>
                   <button onClick={() => { navigate('/sales/quotes'); setIsMobileMenuOpen(false); }} className="block w-full text-left text-sm text-slate-300">Teklifler</button>
                   <button onClick={() => { navigate('/sales/orders'); setIsMobileMenuOpen(false); }} className="block w-full text-left text-sm text-slate-300">Siparişler</button>
                   <button onClick={() => { navigate('/sales/invoices'); setIsMobileMenuOpen(false); }} className="block w-full text-left text-sm text-slate-300">Faturalar</button>
                   <button onClick={() => { navigate('/sales/customers'); setIsMobileMenuOpen(false); }} className="block w-full text-left text-sm text-slate-300">Müşteriler</button>
                </div>
                <div className="border-l-2 border-slate-700 pl-4 space-y-2">
                   <p className="text-xs text-slate-500 uppercase">Muhasebe</p>
                   <button onClick={() => { navigate('/accounting/banks'); setIsMobileMenuOpen(false); }} className="block w-full text-left text-sm text-slate-300">Bankalar & Kasalar</button>
                   <button onClick={() => { navigate('/sales/reconciliation'); setIsMobileMenuOpen(false); }} className="block w-full text-left text-sm text-slate-300">Mutabakat</button>
                </div>
                <button onClick={() => { navigate('/reports'); setIsMobileMenuOpen(false); }} className="block w-full text-left py-2">Raporlar</button>
             </nav>
           </div>
        )}

        <main className="flex-1 overflow-y-auto p-4 md:p-8 print:p-0 print:overflow-visible print:h-auto">
          <div className="max-w-7xl mx-auto print:max-w-none print:w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;