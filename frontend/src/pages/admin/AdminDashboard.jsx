import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, MessageSquare, ArrowLeft, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

export default function AdminDashboard() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Products', path: '/admin/products', icon: Package },
    { name: 'Orders', path: '/admin/orders', icon: ShoppingCart },
    { name: 'Live Chat', path: '/admin/chat', icon: MessageSquare },
  ];

  return (
    <div className="admin-shell flex h-screen flex-col bg-canvas font-sans text-foreground overflow-hidden md:flex-row">
      
      {/* Sidebar Navigation */}
      <aside className="w-full shrink-0 border-b border-border bg-surface-raised flex relative z-20 md:w-64 md:flex-col md:border-b-0 md:border-r">
        <div className="hidden p-6 border-b border-border md:block">
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-primary">JontroHaat</p>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight">Commerce desk</h2>
          <p className="mt-2 text-xs text-foreground-muted">Inventory, orders and support</p>
        </div>
        
        <nav className="flex flex-1 gap-1 overflow-x-auto p-2 md:mt-4 md:block md:space-y-2 md:overflow-y-auto md:p-4">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`flex shrink-0 items-center gap-2 px-3 py-2 rounded-xl transition font-medium group relative overflow-hidden md:px-4 md:py-3 ${
                  isActive 
                    ? 'text-primary bg-primary-soft border border-primary/20'
                    : 'text-foreground-muted hover:text-foreground hover:bg-surface-muted'
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-primary" />
                )}
                <Icon className="w-5 h-5" /><span className="hidden sm:inline">{link.name}</span>
              </Link>
            );
          })}
        </nav>
        
        {/* Footer of Sidebar */}
        <div className="hidden p-6 border-t border-border md:block">
          <button onClick={toggleTheme} className="mb-4 flex items-center gap-2 text-sm text-foreground-muted hover:text-foreground">{theme === 'dark' ? <Sun className="size-4"/> : <Moon className="size-4"/>} Toggle theme</button>
          <Link to="/" className="flex items-center text-sm text-gray-500 hover:text-brand-300 transition-colors font-medium group">
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> 
            Back to Storefront
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 relative sm:p-6 lg:p-8">
        {/* Abstract background glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-haunt-500/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <Outlet />
        </div>
      </main>
      
    </div>
  );
}
