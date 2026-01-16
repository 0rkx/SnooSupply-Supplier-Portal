import React from 'react';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, onToggle }) => {
  return (
    <aside className={`${isCollapsed ? 'w-[80px]' : 'w-[260px]'} h-screen bg-white border-r border-border-light fixed left-0 top-0 flex flex-col z-50 transition-all duration-300 ease-in-out`}>
      {/* Logo Area */}
      <div className={`h-16 flex items-center border-b border-border-light transition-all ${isCollapsed ? 'justify-center px-0' : 'justify-between px-6'}`}>
        <div className={`flex items-center gap-2 text-primary overflow-hidden ${isCollapsed ? 'justify-center' : ''}`}>
          <span className="material-symbols-outlined text-[28px] shrink-0">rocket_launch</span>
          <div className={`flex items-baseline gap-1 transition-opacity duration-200 ${isCollapsed ? 'opacity-0 w-0 hidden' : 'opacity-100'}`}>
            <span className="font-bold text-xl tracking-tight text-primary whitespace-nowrap">SnooSupply</span>
            <span className="text-xs text-text-sub font-medium whitespace-nowrap">merchant</span>
          </div>
        </div>
        
        <button onClick={onToggle} className={`text-text-sub hover:text-primary transition-colors ${isCollapsed ? 'hidden' : 'block'}`}>
             <span className="material-symbols-outlined">first_page</span>
        </button>
      </div>
      
      {isCollapsed && (
          <button onClick={onToggle} className="w-full flex justify-center py-2 text-text-sub hover:text-primary border-b border-border-light/50">
            <span className="material-symbols-outlined">last_page</span>
          </button>
      )}

      {/* Navigation */}
      <nav className={`flex-1 py-6 space-y-1 overflow-y-auto ${isCollapsed ? 'px-2' : 'px-3'}`}>
        {/* Dashboard Link */}
        <a href="#" className={`flex items-center gap-3 py-2.5 text-primary bg-primary/5 rounded-lg font-medium overflow-hidden whitespace-nowrap ${isCollapsed ? 'justify-center px-0' : 'px-3'}`}>
          <span className="material-symbols-outlined shrink-0" title="Dashboard">dashboard</span>
          <span className={`transition-opacity duration-200 ${isCollapsed ? 'opacity-0 w-0 hidden' : 'opacity-100'}`}>Dashboard</span>
        </a>
        
        {/* Orders Link */}
        <a href="#" className={`flex items-center gap-3 py-2.5 text-text-sub hover:text-text-main hover:bg-slate-50 rounded-lg font-medium transition-colors overflow-hidden whitespace-nowrap ${isCollapsed ? 'justify-center px-0' : 'px-3'}`}>
          <div className="relative">
             <span className="material-symbols-outlined shrink-0" title="Orders">shopping_basket</span>
             {isCollapsed && <span className="absolute -top-1 -right-1 size-2 bg-primary rounded-full ring-1 ring-white"></span>}
          </div>
          <span className={`flex-1 transition-opacity duration-200 ${isCollapsed ? 'opacity-0 w-0 hidden' : 'opacity-100'}`}>Orders</span>
          {!isCollapsed && <span className="bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">3</span>}
        </a>
        
        {/* Ingredients Link */}
         <a href="#" className={`flex items-center gap-3 py-2.5 text-text-sub hover:text-text-main hover:bg-slate-50 rounded-lg font-medium transition-colors overflow-hidden whitespace-nowrap ${isCollapsed ? 'justify-center px-0' : 'px-3'}`}>
          <span className="material-symbols-outlined shrink-0" title="Ingredients">inventory_2</span>
          <span className={`transition-opacity duration-200 ${isCollapsed ? 'opacity-0 w-0 hidden' : 'opacity-100'}`}>Ingredients</span>
        </a>

        {/* Reviews Link */}
         <a href="#" className={`flex items-center gap-3 py-2.5 text-text-sub hover:text-text-main hover:bg-slate-50 rounded-lg font-medium transition-colors overflow-hidden whitespace-nowrap ${isCollapsed ? 'justify-center px-0' : 'px-3'}`}>
          <span className="material-symbols-outlined shrink-0" title="Reviews">star</span>
          <span className={`transition-opacity duration-200 ${isCollapsed ? 'opacity-0 w-0 hidden' : 'opacity-100'}`}>Reviews</span>
        </a>

        {/* Payouts Link */}
         <a href="#" className={`flex items-center gap-3 py-2.5 text-text-sub hover:text-text-main hover:bg-slate-50 rounded-lg font-medium transition-colors overflow-hidden whitespace-nowrap ${isCollapsed ? 'justify-center px-0' : 'px-3'}`}>
          <span className="material-symbols-outlined shrink-0" title="Payouts">payments</span>
          <span className={`transition-opacity duration-200 ${isCollapsed ? 'opacity-0 w-0 hidden' : 'opacity-100'}`}>Payouts</span>
        </a>
        
        <div className={`pt-6 pb-2 ${isCollapsed ? 'hidden' : 'block'}`}>
          <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Settings</p>
        </div>
        {isCollapsed && <div className="h-4"></div>}

        {/* Store Profile */}
        <a href="#" className={`flex items-center gap-3 py-2.5 text-text-sub hover:text-text-main hover:bg-slate-50 rounded-lg font-medium transition-colors overflow-hidden whitespace-nowrap ${isCollapsed ? 'justify-center px-0' : 'px-3'}`}>
            <span className="material-symbols-outlined shrink-0" title="Store Profile">store</span>
            <span className={`transition-opacity duration-200 ${isCollapsed ? 'opacity-0 w-0 hidden' : 'opacity-100'}`}>Store Profile</span>
        </a>

        {/* Preferences */}
        <a href="#" className={`flex items-center gap-3 py-2.5 text-text-sub hover:text-text-main hover:bg-slate-50 rounded-lg font-medium transition-colors overflow-hidden whitespace-nowrap ${isCollapsed ? 'justify-center px-0' : 'px-3'}`}>
            <span className="material-symbols-outlined shrink-0" title="Preferences">settings</span>
            <span className={`transition-opacity duration-200 ${isCollapsed ? 'opacity-0 w-0 hidden' : 'opacity-100'}`}>Preferences</span>
        </a>

      </nav>

      {/* User Profile */}
      <div className={`p-4 border-t border-border-light transition-all ${isCollapsed ? 'px-2' : 'px-4'}`}>
        <div className={`flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors ${isCollapsed ? 'justify-center' : ''}`}>
          <div className="size-10 rounded-full bg-slate-200 overflow-hidden border border-border-light shrink-0">
             <img 
                className="w-full h-full object-cover" 
                alt="Profile" 
                src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=100&q=80"
              />
          </div>
          <div className={`flex-1 min-w-0 transition-opacity duration-200 ${isCollapsed ? 'opacity-0 w-0 hidden' : 'opacity-100'}`}>
            <p className="text-sm font-bold text-text-main truncate">Fresh Farms QA</p>
            <p className="text-xs text-text-sub truncate">Premium Vendor</p>
          </div>
          <span className={`material-symbols-outlined text-text-sub ${isCollapsed ? 'hidden' : 'block'}`}>expand_more</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;