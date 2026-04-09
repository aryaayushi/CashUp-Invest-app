import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const ProjectionChart = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="w-full h-48 mt-4 bg-gray-900 p-2 rounded-xl">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.5}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="year" stroke="#9ca3af" fontSize={10} tickLine={false} axisLine={false} />
          <YAxis stroke="#9ca3af" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value/1000}k`} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#f3f4f6', fontSize: '12px' }}
            formatter={(value) => [`₹${value.toLocaleString()}`, '']}
          />
          <Area type="monotone" dataKey="value" name="Est. Value" stroke="#4f46e5" fillOpacity={1} fill="url(#colorValue)" />
          <Area type="monotone" dataKey="invested" name="Invested" stroke="#10b981" fillOpacity={1} fill="url(#colorInvested)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProjectionChart;
