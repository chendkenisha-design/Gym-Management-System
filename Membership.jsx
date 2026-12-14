import React, { useState } from "react";
import Button from "../components/Button";
import Toast from "../components/Toast";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Sparkles, Zap, Shield } from "lucide-react";

export default function Membership() {
  const [toast, setToast] = useState(null);
  const notify = (title, message) => { 
    setToast({ title, message }); 
    setTimeout(() => setToast(null), 3200); 
  };

  const plans = [
    {
      name: "Monthly",
      price: "$49",
      period: "/month",
      icon: <Sparkles className="text-pink-400" size={24} />,
      features: ["Access to gym equipment", "1 AI Workout Plan", "Basic Trainer Support"],
      recommended: false,
    },
    {
      name: "Quarterly",
      price: "$129",
      period: "/3 months",
      icon: <Zap className="text-amber-400" size={24} />,
      features: ["Everything in Monthly", "Weekly AI Plan Updates", "1-on-1 Trainer Session/mo", "Priority Support"],
      recommended: true,
    },
    {
      name: "Yearly",
      price: "$399",
      period: "/year",
      icon: <Shield className="text-emerald-400" size={24} />,
      features: ["Everything in Quarterly", "Unlimited AI Updates", "Free Diet Consultations", "Guest Passes"],
      recommended: false,
    }
  ];

  const handleSelect = (planName) => {
    notify("Plan Selected", `You selected the ${planName} plan. Admin has been notified.`);
  };

  return (
    <div className="min-h-screen p-4 py-10">
      <div className="max-w-6xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white mb-6 transition-colors font-medium">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Membership Plans</h1>
          <p className="text-slate-300 mt-4 text-lg">Choose the perfect plan to reach your fitness goals.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div key={plan.name} className={`relative rounded-panel glass p-8 flex flex-col transition-all hover:scale-[1.02] ${plan.recommended ? "border-pink-500/50 shadow-[0_0_30px_-5px_rgba(236,72,153,0.3)]" : "border-white/10 hover:border-white/20"}`}>
              {plan.recommended && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-pink-500 to-violet-500 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                  MOST POPULAR
                </div>
              )}
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 shadow-inner">
                  {plan.icon}
                </div>
                <h3 className="text-2xl font-bold">{plan.name}</h3>
              </div>
              <div className="mb-6">
                <span className="text-5xl font-extrabold">{plan.price}</span>
                <span className="text-slate-400 text-sm ml-1 font-medium">{plan.period}</span>
              </div>
              <ul className="flex-1 space-y-4 mb-8">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={18} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <Button 
                onClick={() => handleSelect(plan.name)} 
                variant={plan.recommended ? "primary" : "secondary"}
                className={`w-full py-3 ${plan.recommended ? "bg-gradient-to-r from-pink-500 to-violet-500 hover:from-pink-400 hover:to-violet-400 border-none" : ""}`}
              >
                Choose {plan.name}
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-20 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold">Compare Membership Details</h2>
            <p className="text-slate-400 mt-2">A comprehensive breakdown of everything included.</p>
          </div>
          <div className="rounded-panel glass border border-white/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10 text-slate-300">
                    <th className="p-4 font-semibold uppercase tracking-wider">Feature</th>
                    <th className="p-4 font-semibold uppercase tracking-wider text-center">Monthly</th>
                    <th className="p-4 font-semibold uppercase tracking-wider text-center">Quarterly</th>
                    <th className="p-4 font-semibold uppercase tracking-wider text-center">Yearly</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="p-4">24/7 Gym Access</td>
                    <td className="p-4 text-center"><CheckCircle2 className="text-emerald-400 inline" size={18}/></td>
                    <td className="p-4 text-center"><CheckCircle2 className="text-emerald-400 inline" size={18}/></td>
                    <td className="p-4 text-center"><CheckCircle2 className="text-emerald-400 inline" size={18}/></td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="p-4">Groq AI Workout Plan</td>
                    <td className="p-4 text-center">1 per month</td>
                    <td className="p-4 text-center">Weekly Updates</td>
                    <td className="p-4 text-center">Unlimited Updates</td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="p-4">1-on-1 Personal Training</td>
                    <td className="p-4 text-center text-slate-500">-</td>
                    <td className="p-4 text-center">1 Session / mo</td>
                    <td className="p-4 text-center">2 Sessions / mo</td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="p-4">Group Fitness Classes</td>
                    <td className="p-4 text-center text-slate-500">-</td>
                    <td className="p-4 text-center"><CheckCircle2 className="text-emerald-400 inline" size={18}/></td>
                    <td className="p-4 text-center"><CheckCircle2 className="text-emerald-400 inline" size={18}/></td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="p-4">Free Diet Consultations</td>
                    <td className="p-4 text-center text-slate-500">-</td>
                    <td className="p-4 text-center text-slate-500">-</td>
                    <td className="p-4 text-center"><CheckCircle2 className="text-emerald-400 inline" size={18}/></td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="p-4">Guest Passes</td>
                    <td className="p-4 text-center">No</td>
                    <td className="p-4 text-center">1 per Quarter</td>
                    <td className="p-4 text-center">2 per Month</td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="p-4">Locker & Towel Service</td>
                    <td className="p-4 text-center text-slate-500">-</td>
                    <td className="p-4 text-center text-slate-500">-</td>
                    <td className="p-4 text-center"><CheckCircle2 className="text-emerald-400 inline" size={18}/></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
