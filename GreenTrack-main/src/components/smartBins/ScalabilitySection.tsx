import React from 'react';
import { Network, Building2, ShieldCheck, Cpu, Building, Server } from 'lucide-react';

export default function ScalabilitySection() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-gray-900">Scalability & Future Scope</h3>
          <p className="text-sm text-gray-600 mt-1">Designed to evolve from simulation to real deployments.</p>
        </div>
        <div className="shrink-0 inline-flex items-center px-3 py-1 rounded-full bg-gray-50 border border-gray-100 text-xs font-semibold text-gray-700">
          <ShieldCheck className="w-4 h-4 mr-2 text-green-600" />
          Ready for production
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-gray-100 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Cpu className="w-5 h-5 text-emerald-600" />
            <h4 className="font-semibold text-gray-900">Real IoT Integration</h4>
          </div>
          <p className="text-sm text-gray-600">
            Swap simulation with ultrasonic sensors + NodeMCU (or similar) to stream live fill levels.
          </p>
        </div>

        <div className="rounded-xl border border-gray-100 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Network className="w-5 h-5 text-blue-600" />
            <h4 className="font-semibold text-gray-900">City-wide Deployment</h4>
          </div>
          <p className="text-sm text-gray-600">
            Support multiple zones and centralized monitoring dashboards for fleet + alert management.
          </p>
        </div>

        <div className="rounded-xl border border-gray-100 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Building className="w-5 h-5 text-purple-600" />
            <h4 className="font-semibold text-gray-900">Government Integration</h4>
          </div>
          <p className="text-sm text-gray-600">
            Integrate reporting and APIs with municipal corporation workflows for verification and audit trails.
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/30 p-4">
        <p className="text-sm text-emerald-900 font-semibold">Currently using simulated IoT data; designed for real-world deployment.</p>
      </div>
    </div>
  );
}

