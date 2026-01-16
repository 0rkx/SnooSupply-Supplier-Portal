import React, { useState } from 'react';
import { Order } from '../types';

interface OrderQueueProps {
  orders: Order[];
}

const OrderQueue: React.FC<OrderQueueProps> = ({ orders }) => {
  const [activeTab, setActiveTab] = useState<'Pending' | 'Processing' | 'Dispatched'>('Pending');

  // Strict filtering based on tab
  const filteredOrders = orders.filter(o => o.status === activeTab);

  const getGradeColor = (grade: 'A' | 'B' | 'C') => {
    switch(grade) {
      case 'A': return 'bg-green-100 text-green-700 border-green-200';
      case 'B': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'C': return 'bg-orange-100 text-orange-700 border-orange-200';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="bg-surface-light border border-border-light rounded-xl shadow-sm overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="px-6 pt-6 pb-2">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-primary flex items-center gap-2">
            Incoming Orders
          </h2>
          <button className="text-sm text-text-sub hover:text-primary font-medium transition-colors">View All</button>
        </div>
        
        {/* Tabs */}
        <div className="flex gap-6 border-b border-border-light">
          {(['Pending', 'Processing', 'Dispatched'] as const).map((tab) => {
            const isActive = activeTab === tab;
            const count = orders.filter(o => o.status === tab).length;
            
            return (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`
                  pb-3 border-b-2 text-sm px-1 transition-colors whitespace-nowrap flex items-center gap-2
                  ${isActive 
                    ? 'border-primary text-primary font-bold' 
                    : 'border-transparent text-text-sub hover:text-text-main font-medium'}
                `}
              >
                {tab} 
                <span className={`
                  text-[10px] font-bold px-1.5 py-0.5 rounded-full
                  ${isActive 
                    ? 'bg-primary text-white' 
                    : 'bg-slate-100 text-slate-500'}
                `}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="bg-slate-50/50 border-b border-border-light text-xs uppercase tracking-wider text-text-sub font-semibold">
              <th className="px-6 py-4 w-[100px]">ID</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Product Details</th>
              <th className="px-6 py-4 text-center">Status</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-light">
            {filteredOrders.length > 0 ? filteredOrders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50 transition-colors group">
                <td className="px-6 py-4">
                  <span className="font-mono text-xs font-medium text-text-sub">{order.id}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`size-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-xs border border-slate-200`}>
                      {order.customerInitials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-text-main">{order.customerName}</p>
                      <p className="text-xs text-text-sub">{order.customerType}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-start gap-2">
                     <span className={`
                      shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded border 
                      ${getGradeColor(order.qualityGrade)}
                    `}>
                      {order.qualityGrade}
                    </span>
                    <div>
                      <p className="text-sm text-text-main font-medium">{order.itemsSummary}</p>
                      <p className="text-xs text-text-sub">{order.itemsSubtitle}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold border border-slate-200`}>
                    <span className="material-symbols-outlined text-[14px] text-primary">
                      {order.status === 'Dispatched' ? 'check_circle' : 'schedule'}
                    </span> 
                    {order.timer}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-primary hover:bg-primary/5 text-xs font-bold py-1.5 px-3 rounded border border-transparent hover:border-primary/20 transition-all whitespace-nowrap">
                    View
                  </button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-text-sub">
                  No {activeTab.toLowerCase()} orders.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderQueue;