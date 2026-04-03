export type BinStatus = 'empty' | 'medium' | 'full';

export interface SmartBin {
  id: string;
  location: string;
  fillLevel: number; // 0-100
  status: BinStatus;
}

export interface BinAlert {
  id: string;
  binId: string;
  location: string;
  fillLevel: number;
  timestamp: string;
  severity: 'warning' | 'critical';
}

export interface BinHistoryPoint {
  timestamp: string;
  avgFillLevel: number;
  fullBinCount: number;
}

