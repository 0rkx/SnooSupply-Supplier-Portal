import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import KPICard from './components/KPICard';
import OrderQueue from './components/OrderQueue';
import StockStatus from './components/StockStatus';
import TopSelling from './components/TopSelling';
import { KPIS, ORDERS, PRODUCTS, INVENTORY_STATS } from './constants';

const App: React.FC = () => {
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-background-light">
      <Sidebar 
        isCollapsed={isSidebarCollapsed} 
        onToggle={() => setSidebarCollapsed(!isSidebarCollapsed)} 
      />
      
      <main className={`flex-1 p-8 transition-all duration-300 ease-in-out ${isSidebarCollapsed ? 'ml-[80px]' : 'ml-[260px]'}`}>
        <div className="max-w-[1400px] mx-auto">
          {/* Header */}
          <div className="mb-8 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-text-main">Dashboard</h1>
              <p className="text-text-sub mt-1">Welcome back, Fresh Farms QA</p>
            </div>
            <div className="flex items-center gap-3">
               <span className="text-xs font-medium text-text-sub bg-white border border-border-light px-3 py-1.5 rounded-lg shadow-sm">Last updated: Just now</span>
            </div>
          </div>

          {/* KPI Strip */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {KPIS.map((kpi, index) => (
              <KPICard key={index} data={kpi} />
            ))}
          </section>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column: Live Order Queue (2/3 width) */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <OrderQueue orders={ORDERS} />
            </div>

            {/* Right Column: Inventory Insights (1/3 width) */}
            <div className="lg:col-span-1 flex flex-col gap-6">
              <StockStatus stats={INVENTORY_STATS} />
              <TopSelling products={PRODUCTS} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;