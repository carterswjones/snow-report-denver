
import React from 'react';

export const Skeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden animate-pulse">
      <div className="h-48 bg-slate-200"></div>
      <div className="p-5 space-y-4">
        <div className="h-6 bg-slate-200 rounded w-3/4"></div>
        <div className="grid grid-cols-2 gap-4">
          <div className="h-10 bg-slate-200 rounded"></div>
          <div className="h-10 bg-slate-200 rounded"></div>
        </div>
        <div className="h-20 bg-slate-200 rounded"></div>
      </div>
    </div>
  );
};
