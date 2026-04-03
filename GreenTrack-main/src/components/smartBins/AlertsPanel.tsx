import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

import type { BinAlert } from '../../types/bins';

export default function AlertsPanel({
  alerts,
  onDismiss,
  onClear,
}: {
  alerts: BinAlert[];
  onDismiss: (alertId: string) => void;
  onClear: () => void;
}) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Bin Alerts</h3>
            <p className="text-sm text-gray-600">Triggered when bins cross 80% fill</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200 text-sm font-semibold">
            {alerts.length}
          </span>
          <button
            type="button"
            onClick={onClear}
            disabled={alerts.length === 0}
            className="px-3 py-1.5 text-sm rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Clear
          </button>
        </div>
      </div>

      {alerts.length === 0 ? (
        <div className="text-center py-6">
          <p className="text-gray-600">No active alerts. System is stable.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {alerts.slice(0, 6).map((alert) => {
            const isCritical = alert.severity === 'critical';
            return (
              <div
                key={alert.id}
                className={`p-4 rounded-xl border ${
                  isCritical ? 'border-red-200 bg-red-50/50' : 'border-amber-200 bg-amber-50/40'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border ${
                          isCritical
                            ? 'bg-red-50 text-red-700 border-red-200'
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}
                      >
                        {isCritical ? 'Critical' : 'Warning'}
                      </span>
                      <span className={isCritical ? 'text-red-700 font-semibold' : 'text-amber-700 font-semibold'}>
                        {alert.binId}
                      </span>
                      <span className="text-sm text-gray-600">({alert.fillLevel}%)</span>
                    </div>
                    <p className="mt-2 text-sm text-gray-600 truncate">{alert.location}</p>
                    <p className="mt-1 text-xs text-gray-500">
                      {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDismiss(alert.id)}
                    className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700"
                    aria-label="Dismiss alert"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

