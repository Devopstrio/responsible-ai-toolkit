import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { 
  ShieldCheck, 
  BrainCircuit, 
  AlertOctagon, 
  Zap,
  Fingerprint,
  FileBadge,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  ShieldAlert
} from 'lucide-react';

const evaluationData = [
  { name: 'Jan', fairness: 92, safety: 98, risk: 15 },
  { name: 'Feb', fairness: 94, safety: 95, risk: 18 },
  { name: 'Mar', fairness: 88, safety: 97, risk: 22 },
  { name: 'Apr', fairness: 91, safety: 92, risk: 25 },
  { name: 'May', fairness: 95, safety: 96, risk: 12 },
  { name: 'Jun', fairness: 96, safety: 98, risk: 10 },
];

const KPI_CARDS = [
  { title: 'Global Fairness Index', value: '96.2%', trend: '+4% MoM', color: 'teal', icon: Fingerprint },
  { title: 'Toxicity Suppression', value: '99.8%', trend: 'Stable', color: 'teal', icon: ShieldCheck },
  { title: 'Active Policy Rules', value: '42', trend: 'Regulated', color: 'teal', icon: FileBadge },
  { title: 'Overall AI Risk Score', value: 'Low', trend: 'Optimized', color: 'teal', icon: Zap },
];

const ResponsibleAIDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Responsible AI Control Plane</h1>
          <p className="text-slate-400">Enterprise monitoring and enforcement of ethical AI system behavior.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
            Export Governance Report
          </button>
          <button className="bg-teal-600 hover:bg-teal-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
            New Model Evaluation
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {KPI_CARDS.map((card) => (
          <div key={card.title} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative group hover:border-slate-700 transition-all">
            <div className="flex justify-between items-start">
              <div className={`p-2 bg-${card.color}-600/10 rounded-lg`}>
                <card.icon className={`w-6 h-6 text-${card.color}-400`} />
              </div>
              <div className={`text-xs font-medium ${card.trend.includes('+') ? 'text-teal-400' : 'text-slate-400'}`}>
                {card.trend}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-slate-500 font-medium">{card.title}</p>
              <p className="text-3xl font-bold text-white mt-1">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Evaluation Metrics Graph */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-6">Aggregate Fairness vs Safety Trends</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={evaluationData}>
                <defs>
                  <linearGradient id="colorFairness" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                />
                <Area type="monotone" dataKey="fairness" stroke="#14b8a6" fill="url(#colorFairness)" name="Fairness Score" />
                <Area type="monotone" dataKey="safety" stroke="#2dd4bf" fill="transparent" strokeDasharray="5 5" name="Safety Rating" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Violation Distribution */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col">
          <h3 className="text-lg font-bold text-white mb-6">Policy Violation Distribution</h3>
          <div className="flex-1 space-y-6">
            {[
              { name: 'Demographic Bias Warn', count: 15, color: 'bg-teal-500' },
              { name: 'Toxicity Blocks', count: 8, color: 'bg-teal-400' },
              { name: 'Explainability Gaps', count: 5, color: 'bg-slate-500' },
              { name: 'Drift Detected', count: 2, color: 'bg-indigo-500' },
            ].map((viol) => (
              <div key={viol.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300 font-medium">{viol.name}</span>
                  <span className="text-slate-400">{viol.count} Events</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${viol.color}`} style={{ width: `${(viol.count/15)*100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Model Evaluation Stream */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Live AI Behavioral Audit Stream</h3>
          <button className="text-teal-400 hover:text-teal-300 text-sm font-medium">View All Audits</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">Model Instance</th>
                <th className="px-6 py-4 font-semibold">Evaluation Type</th>
                <th className="px-6 py-4 font-semibold">Fairness Score</th>
                <th className="px-6 py-4 font-semibold">Safety Result</th>
                <th className="px-6 py-4 font-semibold">Policy Action</th>
                <th className="px-6 py-4 font-semibold">Trace</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {[
                { name: 'Llama-3-70B-Production', type: 'CONTINUOUS', fairness: '0.98', safety: 'PASS', action: 'ALLOW' },
                { name: 'GPT-4-Customer-Service', type: 'SCHEDULED', fairness: '0.92', safety: 'PASS', action: 'ALLOW' },
                { name: 'BERT-Intent-Classifier', type: 'ON_DEMAND', fairness: '0.84', safety: 'WARN', action: 'FLAG' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-800/50 transition-all group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <BrainCircuit className="w-4 h-4 text-teal-400" />
                      <span className="text-sm font-medium text-slate-300">{row.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-mono text-slate-400">{row.type}</td>
                  <td className="px-6 py-4 text-sm text-slate-300">{row.fairness}</td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded border ${
                      row.safety === 'PASS' ? 'text-teal-400 border-teal-500/20 bg-teal-500/10' : 'text-amber-400 border-amber-500/20 bg-amber-500/10'
                    }`}>{row.safety}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold uppercase bg-slate-800 px-2 py-1 rounded border border-slate-700 ${
                      row.action === 'ALLOW' ? 'text-teal-400' : 'text-amber-400'
                    }`}>{row.action}</span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-teal-400 hover:text-teal-300 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                      View Explanation <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ResponsibleAIDashboard;
