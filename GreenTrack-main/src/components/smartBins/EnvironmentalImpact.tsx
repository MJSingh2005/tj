import React, { useMemo } from 'react';
import { Leaf, Fuel, TrendingDown } from 'lucide-react';

import type { SmartBin } from '../../types/bins';

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export default function EnvironmentalImpact({ bins }: { bins: SmartBin[] }) {
  const metrics = useMemo(() => {
    if (bins.length === 0) {
      return {
        fuelSavedKm: 0,
        tripReductionPct: 0,
        co2SavedKg: 0,
      };
    }

    const avgFill = bins.reduce((sum, b) => sum + b.fillLevel, 0) / bins.length;
    const priorityCount = bins.filter((b) => b.fillLevel > 80).length;
    const fullCount = bins.filter((b) => b.status === 'full').length;

    // Match the same dummy logic as ImpactMetrics so values stay consistent.
    const fuelSavedKm = Math.round(18 + priorityCount * 12 + fullCount * 22 + (avgFill / 100) * 18);
    const tripReductionPct = clamp(Math.round(priorityCount * 8 + fullCount * 14 + (avgFill / 100) * 10), 0, 75);
    const co2SavedKg = Math.round(fuelSavedKm * 2.6);

    return { fuelSavedKm, tripReductionPct, co2SavedKg };
  }, [bins]);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-gray-900">Environmental Impact</h3>
          <p className="text-sm text-gray-600">Estimated savings from optimized collections</p>
        </div>
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-gray-50 border border-gray-100 text-xs font-semibold text-gray-700">
          CO2 formula: fuel × 2.6
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-gray-100 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Leaf className="w-5 h-5 text-emerald-600" />
            <p className="text-sm font-semibold text-gray-800">CO2 Saved</p>
          </div>
          <p className="text-2xl font-bold text-gray-900">{metrics.co2SavedKg} kg</p>
          <p className="text-xs text-gray-500 mt-1">Calculated from fuel reduction</p>
        </div>

        <div className="rounded-xl border border-gray-100 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Fuel className="w-5 h-5 text-blue-600" />
            <p className="text-sm font-semibold text-gray-800">Fuel Saved</p>
          </div>
          <p className="text-2xl font-bold text-gray-900">{metrics.fuelSavedKm} km</p>
          <p className="text-xs text-gray-500 mt-1">From priority pressure + fill level</p>
        </div>

        <div className="rounded-xl border border-gray-100 p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-5 h-5 text-purple-600" />
            <p className="text-sm font-semibold text-gray-800">Trip Reduction</p>
          </div>
          <p className="text-2xl font-bold text-gray-900">{metrics.tripReductionPct}%</p>
          <p className="text-xs text-gray-500 mt-1">Less travel, fewer unnecessary runs</p>
        </div>
      </div>
    </div>
  );
}

