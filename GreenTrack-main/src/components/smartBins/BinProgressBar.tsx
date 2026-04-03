import React from 'react';

import type { BinStatus } from '../../types/bins';

export default function BinProgressBar({
  fillLevel,
  status,
}: {
  fillLevel: number;
  status: BinStatus;
}) {
  const isFull = status === 'full';

  const barClass = isFull
    ? 'bg-gradient-to-r from-red-500 to-red-600'
    : status === 'medium'
      ? 'bg-gradient-to-r from-amber-500 to-orange-500'
      : 'bg-gradient-to-r from-green-500 to-emerald-600';

  const trackClass = isFull ? 'border-red-200' : status === 'medium' ? 'border-amber-200' : 'border-green-200';

  return (
    <div className="w-full">
      <div className={`h-2.5 rounded-full bg-gray-100 border ${trackClass} overflow-hidden`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ${barClass}`}
          style={{ width: `${fillLevel}%` }}
        />
      </div>
      <div className="mt-2 flex items-center justify-between text-xs text-gray-600">
        <span>{status === 'empty' ? 'Empty' : status === 'medium' ? 'Medium' : 'Full'}</span>
        <span className={isFull ? 'text-red-600 font-semibold' : 'text-gray-700 font-semibold'}>
          {Math.round(fillLevel)}%
        </span>
      </div>
    </div>
  );
}

