import { ResponsiveContainer, Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';

export const StatsChart = ({ data }) => (
  <div className="h-72 rounded-lg border border-slate-800 bg-slate-950/70 p-4">
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.4} />
            <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
        <XAxis dataKey="name" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" />
        <Tooltip contentStyle={{ background: '#020617', border: '1px solid #334155' }} />
        <Area type="monotone" dataKey="papel" stroke="#22d3ee" fill="url(#paper)" />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);
