import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';

import type { BinAlert, BinHistoryPoint, BinStatus, SmartBin } from '../types/bins';

interface BinContextType {
  bins: SmartBin[];
  priorityBins: SmartBin[];
  alerts: BinAlert[];
  history: BinHistoryPoint[];
  lastUpdated: string;
  fullBinCount: number;
  dismissAlert: (alertId: string) => void;
  clearAlerts: () => void;
}

const BinContext = createContext<BinContextType | undefined>(undefined);

const ALERT_THRESHOLD = 80;
const TICK_MS = 4000;
const ALERT_COOLDOWN_MS = 15000;
const HISTORY_POINTS = 30;

function computeStatus(fillLevel: number): BinStatus {
  if (fillLevel > ALERT_THRESHOLD) return 'full';
  if (fillLevel > 30) return 'medium';
  return 'empty';
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function createInitialBins(): SmartBin[] {
  const seed = [
    { id: 'B-101', location: 'Connaught Place, Central Delhi', fillLevel: 22 },
    { id: 'B-102', location: 'Saket, South Delhi', fillLevel: 45 },
    { id: 'B-103', location: 'Noida Sector 62, UP', fillLevel: 66 },
    { id: 'B-104', location: 'Indiranagar, Bengaluru', fillLevel: 18 },
    { id: 'B-105', location: 'MG Road, Bengaluru', fillLevel: 58 },
    { id: 'B-106', location: 'Hitech City, Hyderabad', fillLevel: 79 },
    { id: 'B-107', location: 'BTM Layout, Bengaluru', fillLevel: 35 },
    { id: 'B-108', location: 'Banjara Hills, Hyderabad', fillLevel: 12 },
  ];

  // Add small random offset so it feels live on first load.
  return seed.map((b) => {
    const offset = Math.round((Math.random() - 0.5) * 10);
    const fillLevel = clamp(b.fillLevel + offset, 0, 100);
    return { id: b.id, location: b.location, fillLevel, status: computeStatus(fillLevel) };
  });
}

function computeHistoryPoint(bins: SmartBin[]): BinHistoryPoint {
  const avgFillLevel = bins.reduce((sum, b) => sum + b.fillLevel, 0) / Math.max(1, bins.length);
  const fullBinCount = bins.filter((b) => b.status === 'full').length;
  return {
    timestamp: new Date().toISOString(),
    avgFillLevel: Math.round(avgFillLevel * 10) / 10,
    fullBinCount,
  };
}

export function BinProvider({ children }: { children: React.ReactNode }) {
  const initialBins = useMemo(() => createInitialBins(), []);
  const [bins, setBins] = useState<SmartBin[]>(initialBins);
  const [alerts, setAlerts] = useState<BinAlert[]>([]);
  const [history, setHistory] = useState<BinHistoryPoint[]>(() => [computeHistoryPoint(initialBins)]);
  const [lastUpdated, setLastUpdated] = useState<string>(() => new Date().toISOString());

  const binsRef = useRef<SmartBin[]>(initialBins);
  const lastAlertByBinIdRef = useRef<Record<string, string>>({});

  // Keep the ref in sync for interval computations.
  useEffect(() => {
    binsRef.current = bins;
  }, [bins]);

  const priorityBins = useMemo(() => bins.filter((b) => b.fillLevel > ALERT_THRESHOLD), [bins]);
  const fullBinCount = useMemo(() => bins.filter((b) => b.status === 'full').length, [bins]);

  const dismissAlert = (alertId: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== alertId));
  };

  const clearAlerts = () => {
    setAlerts([]);
  };

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      const prevBins = binsRef.current;
      const nextBins = prevBins.map((bin) => {
        // Simulate fill level drift.
        const delta = Math.random() * 10 - 1.5; // -1.5 .. 8.5
        const fillLevel = clamp(Math.round((bin.fillLevel + delta) * 10) / 10, 0, 100);
        return { ...bin, fillLevel, status: computeStatus(fillLevel) };
      });

      binsRef.current = nextBins;
      setBins(nextBins);
      setLastUpdated(new Date().toISOString());

      const now = Date.now();
      const newAlerts: BinAlert[] = [];

      nextBins.forEach((bin) => {
        if (bin.fillLevel <= ALERT_THRESHOLD) return;

        const lastAlertTs = lastAlertByBinIdRef.current[bin.id];
        const canAlert = !lastAlertTs || now - new Date(lastAlertTs).getTime() > ALERT_COOLDOWN_MS;
        if (!canAlert) return;

        lastAlertByBinIdRef.current[bin.id] = new Date(now).toISOString();

        const severity = bin.fillLevel > 95 ? 'critical' : 'warning';
        newAlerts.push({
          id: `alert-${bin.id}-${now}`,
          binId: bin.id,
          location: bin.location,
          fillLevel: Math.round(bin.fillLevel),
          timestamp: new Date(now).toISOString(),
          severity,
        });
      });

      if (newAlerts.length > 0) {
        setAlerts((prev) => [...newAlerts.reverse(), ...prev].slice(0, 12));
        newAlerts.forEach((alert) => {
          const label = alert.severity === 'critical' ? 'Critical' : 'Alert';
          toast(`${label}: Bin ${alert.binId} is at ${alert.fillLevel}%`, { icon: '🚨' });
        });
      }

      setHistory((prev) => {
        const nextPoint = computeHistoryPoint(nextBins);
        const merged = [...prev, nextPoint];
        return merged.length > HISTORY_POINTS ? merged.slice(-HISTORY_POINTS) : merged;
      });
    }, TICK_MS);

    return () => window.clearInterval(intervalId);
  }, []);

  const value = useMemo<BinContextType>(
    () => ({
      bins,
      priorityBins,
      alerts,
      history,
      lastUpdated,
      fullBinCount,
      dismissAlert,
      clearAlerts,
    }),
    [bins, priorityBins, alerts, history, lastUpdated, fullBinCount]
  );

  return <BinContext.Provider value={value}>{children}</BinContext.Provider>;
}

export function useBins() {
  const context = useContext(BinContext);
  if (context === undefined) {
    throw new Error('useBins must be used within a BinProvider');
  }
  return context;
}

