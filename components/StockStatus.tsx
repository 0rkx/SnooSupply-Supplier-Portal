import React from 'react';
import { InventoryStats } from '../types';

interface StockStatusProps {
  stats: InventoryStats;
}

const StockStatus: React.FC<StockStatusProps> = ({ stats }) => {
  return (
    <div className="bg-surface-light border border-border-light rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-primary">Inventory Health</h3>
      </div>

      <div className="space-y-4">
        {/* Summary Bars */}
        <div className="space-y-3 pt-2">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-medium text-text-sub">Available (Grade A)</span>
              <span className="font-bold text-text-main">{stats.healthy}%</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-slate-800 rounded-full" 
                style={{ width: `${stats.healthy}%` }}
              ></div>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-medium text-text-sub">Low Stock</span>
              <span className="font-bold text-text-main">{stats.low}%</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-slate-400 rounded-full" 
                style={{ width: `${stats.low}%` }}
              ></div>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-medium text-text-sub">Out of Stock</span>
              <span className="font-bold text-text-main">{stats.out}%</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full" 
                style={{ width: `${stats.out}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockStatus;