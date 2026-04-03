import React from 'react';
import { Truck, MapPin } from 'lucide-react';

import type { SmartBin } from '../../types/bins';

export default function PriorityBins({ bins }: { bins: SmartBin[] }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 flex items-center justify-center">
            <Truck className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Priority Bins</h3>
            <p className="text-sm text-gray-600">Bins above 80% fill for collection planning</p>
          </div>
        </div>
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200 text-sm font-semibold">
          {bins.length} bin{bins.length === 1 ? '' : 's'}
        </span>
      </div>

      {bins.length === 0 ? (
        <div className="text-center py-6">
          <p className="text-gray-600">No priority bins right now. Your system is under control.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {bins.map((bin, idx) => (
            <div
              key={bin.id}
              className={`flex items-start justify-between gap-4 p-4 rounded-xl border ${
                idx === 0 ? 'border-red-200 bg-red-50/40' : 'border-gray-100 hover:bg-gray-50'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-white border border-red-200 flex items-center justify-center text-sm font-bold text-red-700">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-900 truncate">{bin.id}</p>
                    <p className="text-sm text-gray-600 truncate">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        {bin.location}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <p className="text-sm text-gray-600">Estimated window</p>
                <p className="text-lg font-bold text-red-700">T+{idx + 1}0 min</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

