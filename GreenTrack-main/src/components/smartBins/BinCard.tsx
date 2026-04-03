import React from 'react';
import { MapPin, ThermometerSun } from 'lucide-react';

import type { SmartBin } from '../../types/bins';
import BinProgressBar from './BinProgressBar';

export default function BinCard({ bin }: { bin: SmartBin }) {
  const isCritical = bin.fillLevel > 80;

  const cardClass = isCritical
    ? 'border-red-200 bg-red-50/30'
    : bin.status === 'medium'
      ? 'border-amber-200 bg-amber-50/30'
      : 'border-green-200 bg-green-50/30';

  const iconClass = isCritical ? 'text-red-600' : bin.status === 'medium' ? 'text-amber-600' : 'text-emerald-700';

  return (
    <div
      className={`rounded-2xl p-4 border shadow-sm hover:shadow-md transition-shadow ${cardClass}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className={`w-9 h-9 rounded-xl bg-white border flex items-center justify-center ${isCritical ? 'border-red-200' : bin.status === 'medium' ? 'border-amber-200' : 'border-green-200'}`}>
              <ThermometerSun className={`w-5 h-5 ${iconClass}`} />
            </span>
            <div className="min-w-0">
              <p className="font-semibold text-gray-900 truncate">{bin.id}</p>
              <p className="text-sm text-gray-600 truncate">{bin.location}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span
            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold border ${
              isCritical
                ? 'text-red-700 bg-red-50 border-red-200'
                : bin.status === 'medium'
                  ? 'text-amber-700 bg-amber-50 border-amber-200'
                  : 'text-emerald-700 bg-emerald-50 border-emerald-200'
            }`}
          >
            {bin.status === 'empty' ? 'Empty' : bin.status === 'medium' ? 'Medium' : 'Full'}
          </span>
          <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
            <MapPin className="w-3.5 h-3.5" />
            <span>Realtime</span>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <BinProgressBar fillLevel={bin.fillLevel} status={bin.status} />
      </div>
    </div>
  );
}

