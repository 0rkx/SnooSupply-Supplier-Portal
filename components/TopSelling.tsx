import React from 'react';
import { Product } from '../types';

interface TopSellingProps {
  products: Product[];
}

const TopSelling: React.FC<TopSellingProps> = ({ products }) => {
  return (
    <div className="bg-surface-light border border-border-light rounded-xl p-0 shadow-sm overflow-hidden flex-1 flex flex-col">
      <div className="p-6 border-b border-border-light">
        <h3 className="text-lg font-bold text-primary">Top Ingredients</h3>
      </div>
      
      <div className="p-0 flex-1">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-xs font-semibold text-text-sub uppercase">
            <tr>
              <th className="px-6 py-3 font-medium">Item</th>
              <th className="px-6 py-3 font-medium text-right">Sold</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-light">
            {products.map((product) => (
              <tr key={product.id} className="group hover:bg-slate-50 transition-colors">
                <td className="px-6 py-3">
                  <div className="flex items-center gap-3">
                    <div className="size-9 rounded-lg bg-slate-100 overflow-hidden shrink-0 border border-border-light">
                      <img 
                        className="w-full h-full object-cover" 
                        alt={product.name} 
                        src={product.image}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-text-main truncate max-w-[120px]">{product.name}</p>
                      <p className={`text-xs font-medium ${product.stockStatus === 'Out of Stock' ? 'text-primary' : 'text-slate-500'}`}>
                        {product.stockStatus}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3 text-right">
                  <span className="text-sm font-bold text-text-main">{product.soldCount}</span>
                  <span className="text-xs text-slate-400 block">{product.unit}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-4 border-t border-border-light text-center mt-auto">
        <button className="text-xs font-bold text-primary hover:text-primary-hover uppercase tracking-wider">
          View Report
        </button>
      </div>
    </div>
  );
};

export default TopSelling;