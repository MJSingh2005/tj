import React from 'react';

import type { SmartBin } from '../../types/bins';
import BinCard from './BinCard';

export default function BinsGrid({ bins }: { bins: SmartBin[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {bins.map((bin) => (
        <BinCard key={bin.id} bin={bin} />
      ))}
    </div>
  );
}

