
import React from 'react';
import { MountainData } from '../types';
import { MapPin, Clock, Snowflake, Ticket, AlertTriangle, ExternalLink } from 'lucide-react';

interface Props {
  mountain: MountainData;
}

export const MountainCard: React.FC<Props> = ({ mountain }) => {
  const isHeavyTraffic = mountain.trafficStatus.toLowerCase().includes('heavy') || 
                         mountain.trafficStatus.toLowerCase().includes('delay');

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col h-full group">
      <div className="relative h-32 bg-slate-900 overflow-hidden">
        <img 
          src={`https://picsum.photos/seed/${mountain.name}/600/300`} 
          alt={mountain.name}
          className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
        <div className="absolute bottom-4 left-5">
          <h3 className="text-xl font-bold text-white font-heading tracking-wider">{mountain.name}</h3>
          <div className="flex items-center text-slate-300 text-xs mt-1">
            <MapPin className="w-3 h-3 mr-1" />
            {mountain.distance} from you
          </div>
        </div>
        <div className="absolute top-4 right-4 bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter">
          {mountain.snowReport.status || 'Active'}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-blue-50 p-3 rounded-xl border border-blue-100">
            <div className="flex items-center text-blue-600 text-xs font-semibold uppercase tracking-wider mb-1">
              <Snowflake className="w-3 h-3 mr-1" />
              Snow
            </div>
            <div className="text-slate-900 font-bold text-lg leading-none">
              {mountain.snowReport.baseDepth}" <span className="text-xs font-normal text-slate-500">base</span>
            </div>
            <div className="text-blue-500 text-[10px] font-medium mt-1">
              +{mountain.snowReport.newSnow24h}" (24h)
            </div>
          </div>
          
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
            <div className="flex items-center text-slate-600 text-xs font-semibold uppercase tracking-wider mb-1">
              <Clock className="w-3 h-3 mr-1" />
              Travel
            </div>
            <div className="text-slate-900 font-bold text-lg leading-none">
              {mountain.travelTime}
            </div>
            <div className="text-slate-500 text-[10px] font-medium mt-1 uppercase">
              Current Est.
            </div>
          </div>
        </div>

        <div className="space-y-3 flex-1">
          <div className="flex items-start gap-3">
            <div className="bg-emerald-50 p-2 rounded-lg">
              <Ticket className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-tight">Lift Ticket Price</p>
              <p className="text-slate-700 font-semibold text-sm">{mountain.ticketPrice}</p>
            </div>
          </div>

          <div className={`p-3 rounded-xl border flex items-start gap-3 ${isHeavyTraffic ? 'bg-amber-50 border-amber-100' : 'bg-slate-50 border-slate-100'}`}>
            <AlertTriangle className={`w-4 h-4 mt-0.5 ${isHeavyTraffic ? 'text-amber-600' : 'text-slate-400'}`} />
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-tight">Traffic Report</p>
              <p className={`text-xs font-medium ${isHeavyTraffic ? 'text-amber-800' : 'text-slate-600'}`}>
                {mountain.trafficStatus}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex justify-between items-center">
          <a 
            href={mountain.websiteUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center transition-colors"
          >
            Official Website <ExternalLink className="w-3 h-3 ml-1" />
          </a>
        </div>
      </div>
    </div>
  );
};
