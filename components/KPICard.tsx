import React from 'react';
import { KPI } from '../types';

interface KPICardProps {
  data: KPI;
}

const KPICard: React.FC<KPICardProps> = ({ data }) => {
  return (
    <div className={`
      relative bg-surface-light border border-border-light rounded-xl p-5 
      shadow-sm hover:shadow-md transition-shadow group overflow-hidden
    `}>
      <div className="flex justify-between items-start mb-3">
        <p className="text-sm font-medium text-text-sub">{data.title}</p>
        <span className="material-symbols-outlined text-primary">
          {data.icon}
        </span>
      </div>
      <div className="flex items-end gap-2">
        <h3 className="text-2xl font-bold tracking-tight text-primary">
          {data.value}
        </h3>
        {data.subtext && (
          <span className="text-xs text-slate-400 mb-1.5 font-medium">{data.subtext}</span>
        )}
      </div>
    </div>
  );
};

export default KPICard;