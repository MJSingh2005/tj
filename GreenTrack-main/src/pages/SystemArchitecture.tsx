import React from 'react';
import { motion } from 'framer-motion';
import {
  Box,
  Signal,
  Database,
  LayoutDashboard,
  ArrowRight,
  ArrowDown,
  Cpu,
  Network,
} from 'lucide-react';

type Step = {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  accentClass: string;
};

const steps: Step[] = [
  {
    title: 'Smart Bins (IoT Devices)',
    description: 'Ultrasonic sensors + NodeMCU stream fill levels in near real time.',
    icon: Box,
    accentClass: 'from-emerald-500 to-emerald-600',
  },
  {
    title: 'Data Transmission',
    description: 'Simulated real-time data flow (replace with MQTT/HTTP for hardware).',
    icon: Signal,
    accentClass: 'from-sky-500 to-blue-600',
  },
  {
    title: 'Backend Processing',
    description: 'Normalize, store, and compute bin status + alert rules centrally.',
    icon: Database,
    accentClass: 'from-purple-500 to-indigo-600',
  },
  {
    title: 'Dashboard Visualization',
    description: 'UI renders bins, alerts, and analytics using live updates.',
    icon: LayoutDashboard,
    accentClass: 'from-amber-500 to-orange-600',
  },
];

export default function SystemArchitecture() {
  return (
    <div className="space-y-6 pb-20 lg:pb-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">System Architecture</h1>
            <p className="text-gray-600 max-w-2xl">
              A complete end-to-end flow—from smart bin sensors to centralized monitoring and dashboard insights.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 rounded-xl border border-gray-100 bg-gray-50 px-3 py-2">
            <Network className="w-5 h-5 text-green-600" />
            <span className="text-sm font-semibold text-gray-800">Live flow diagram</span>
          </div>
        </div>
      </motion.div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">End-to-End Data Flow</h2>
            <p className="text-sm text-gray-600">Connected steps with icons and arrows</p>
          </div>
        </div>

        {/* Diagram */}
        <div className="relative">
          <div className="flex flex-col md:flex-row md:items-stretch gap-4">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <React.Fragment key={step.title}>
                  <div
                    className={`flex-1 rounded-2xl border border-gray-100 p-4 ${
                      idx === 1
                        ? 'bg-sky-50/50'
                        : idx === 2
                          ? 'bg-purple-50/50'
                          : idx === 3
                            ? 'bg-amber-50/50'
                            : 'bg-emerald-50/50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${step.accentClass} flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base font-semibold text-gray-900">{step.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                      </div>
                    </div>
                  </div>

                  {/* Arrow between steps */}
                  {idx < steps.length - 1 && (
                    <div className="hidden md:flex w-10 items-center justify-center shrink-0">
                      <ArrowRight className="w-6 h-6 text-gray-300" />
                    </div>
                  )}
                  {idx < steps.length - 1 && (
                    <div className="flex md:hidden items-center justify-center">
                      <ArrowDown className="w-6 h-6 text-gray-300" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/30 p-4">
          <p className="text-sm text-emerald-900 font-semibold">
            Currently using simulated IoT data; architecture supports real hardware integration.
          </p>
        </div>
      </div>
    </div>
  );
}

