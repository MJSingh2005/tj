import React, { useMemo } from 'react';
import { Bar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';

import type { BinHistoryPoint } from '../../types/bins';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend);

export default function BinsAnalytics({
  history,
  fullBinCount,
}: {
  history: BinHistoryPoint[];
  fullBinCount: number;
}) {
  const labels = useMemo(() => {
    return history.map((p) => new Date(p.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  }, [history]);

  const avgFillData = useMemo(() => history.map((p) => p.avgFillLevel), [history]);
  const fullCountData = useMemo(() => history.map((p) => p.fullBinCount), [history]);

  const lineData = useMemo(
    () => ({
      labels,
      datasets: [
        {
          label: 'Avg fill level (%)',
          data: avgFillData,
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.15)',
          tension: 0.35,
          fill: true,
          pointRadius: 2,
        },
      ],
    }),
    [labels, avgFillData]
  );

  const barData = useMemo(
    () => ({
      labels,
      datasets: [
        {
          label: 'Full bins count',
          data: fullCountData,
          backgroundColor: 'rgba(239, 68, 68, 0.25)',
          borderColor: 'rgba(239, 68, 68, 0.9)',
          borderWidth: 1,
          borderRadius: 8,
        },
      ],
    }),
    [labels, fullCountData]
  );

  const commonOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { enabled: true },
      },
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: 'rgba(0,0,0,0.05)' } },
      },
    }),
    []
  );

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Analytics</h3>
          <p className="text-sm text-gray-600">Simple trends from simulated IoT sensors</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">Full bins now</p>
          <p className="text-2xl font-bold text-red-600">{fullBinCount}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-gray-100 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-gray-800">Fill level trend</span>
            <span className="text-xs text-green-600 font-semibold">
              Avg: {history.length ? history[history.length - 1].avgFillLevel : 0}%
            </span>
          </div>
          <div className="h-56">
            <Line data={lineData as any} options={commonOptions as any} />
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-gray-800">Full bin count</span>
            <span className="text-xs text-red-600 font-semibold">
              Latest: {history.length ? history[history.length - 1].fullBinCount : 0}
            </span>
          </div>
          <div className="h-56">
            <Bar data={barData as any} options={commonOptions as any} />
          </div>
        </div>
      </div>
    </div>
  );
}

