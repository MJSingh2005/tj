import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Check, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const plans = [
  {
    id: 'basic',
    name: 'Basic',
    install: 499,
    monthly: 129,
    recommended: false,
    color: 'from-blue-500 to-sky-600',
    features: ['Smart bin dashboard', 'Real-time fill monitoring', 'Community challenges access'],
  },
  {
    id: 'smart',
    name: 'Smart',
    install: 799,
    monthly: 249,
    recommended: true,
    color: 'from-green-500 to-emerald-600',
    features: ['Priority bin route planning', 'Alerts & notifications panel', 'Analytics charts + trends'],
  },
  {
    id: 'premium',
    name: 'Premium',
    install: 999,
    monthly: 399,
    recommended: false,
    color: 'from-purple-500 to-pink-600',
    features: ['Advanced analytics (simplified)', 'Faster alert routing (mock)', 'Premium support'],
  },
] as const;

export default function Pricing() {
  const navigate = useNavigate();

  const choosePlan = (planId: string) => {
    const plan = plans.find((p) => p.id === planId);
    if (!plan) return;

    toast.success(`Chosen plan: ${plan.name}`);
    // Keep it mocked and non-destructive; navigate to dashboard for continuity.
    navigate('/');
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Subscription Plans</h1>
        <p className="text-gray-600">
          Choose how you want to manage bins, alerts, and analytics. (Simulated UI)
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: plan.recommended ? 0.1 : 0 }}
            className={`rounded-2xl p-6 shadow-sm border ${
              plan.recommended ? 'border-green-300 bg-green-50/40' : 'border-gray-100 bg-white'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">{plan.name}</h2>
                <p className="text-sm text-gray-600">
                  Installation: <span className="font-medium">₹{plan.install}</span>
                </p>
              </div>
              {plan.recommended ? (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 text-green-800 border border-green-200 text-sm font-semibold">
                  <Sparkles className="w-4 h-4" />
                  Recommended
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gray-50 text-gray-700 border border-gray-100 text-sm font-semibold">
                  <Star className="w-4 h-4 text-gray-400" />
                  Standard
                </span>
              )}
            </div>

            <div className="mb-4">
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold text-gray-900">₹{plan.monthly}</span>
                <span className="text-gray-600 pb-1">/month</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Simulated subscription pricing</p>
            </div>

            <div className={`p-4 rounded-xl border bg-gradient-to-r ${plan.color} text-white/95`}>
              <div className="font-medium mb-3">What you get</div>
              <div className="space-y-2">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-white">
                    <span className="w-6 h-6 rounded-full bg-white/20 inline-flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </span>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => choosePlan(plan.id)}
              className={`mt-6 w-full py-3 rounded-xl font-semibold transition-colors ${
                plan.recommended
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-gray-900 hover:bg-gray-800 text-white'
              }`}
            >
              Choose Plan
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

