import React, { useMemo } from 'react';
import { Gauge, Route, Truck } from 'lucide-react';

import type { SmartBin } from '../../types/bins';

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export default function ImpactMetrics({ bins }: { bins: SmartBin[] }) {
  const metrics = useMemo(() => {
    if (bins.length === 0) {
      return {
        fuelSaved: 0,
        tripReductionPct: 0,
        efficiencyImprovementPct: 0,
      };
    }

    const avgFill = bins.reduce((sum, b) => sum + b.fillLevel, 0) / bins.length;
    const priorityCount = bins.filter((b) => b.fillLevel > 80).length;
    const fullCount = bins.filter((b) => b.status === 'full').length;

    // Dummy but plausible "impact" derived only from current bin pressure.
    // More full/priority bins => better routing decisions => less wasted travel.
    const fuelSaved = Math.round(18 + priorityCount * 12 + fullCount * 22 + (avgFill / 100) * 18); // km (approx.)
    const tripReductionPct = clamp(Math.round(priorityCount * 8 + fullCount * 14 + (avgFill / 100) * 10), 0, 75);
    const efficiencyImprovementPct = clamp(Math.round(28 + (avgFill / 100) * 52 + priorityCount * 2), 0, 95);

    return {
      fuelSaved,
      tripReductionPct,
      efficiencyImprovementPct,
    };
  }, [bins]);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-gray-900">Impact Metrics</h3>
          <p className="text-sm text-gray-600">Estimated benefits from smarter routing</p>
        </div>
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-gray-50 border border-gray-100 text-sm font-semibold text-gray-700">
          Dummy (IoT simulated)
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-gray-100 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Truck className="w-5 h-5 text-emerald-600" />
            <p className="text-sm font-semibold text-gray-800">Fuel Saved</p>
          </div>
          <p className="text-2xl font-bold text-gray-900">{metrics.fuelSaved} km</p>
          <p className="text-xs text-gray-500 mt-1">Estimated from priority pressure</p>
        </div>

        <div className="rounded-xl border border-gray-100 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Route className="w-5 h-5 text-blue-600" />
            <p className="text-sm font-semibold text-gray-800">Trip Reduction</p>
          </div>
          <p className="text-2xl font-bold text-gray-900">{metrics.tripReductionPct}%</p>
          <p className="text-xs text-gray-500 mt-1">Fewer unnecessary collection runs</p>
        </div>

        <div className="rounded-xl border border-gray-100 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Gauge className="w-5 h-5 text-purple-600" />
            <p className="text-sm font-semibold text-gray-800">Efficiency</p>
          </div>
          <p className="text-2xl font-bold text-gray-900">{metrics.efficiencyImprovementPct}%</p>
          <p className="text-xs text-gray-500 mt-1">Improvement with optimized routing</p>
        </div>
      </div>
    </div>
  );
}

