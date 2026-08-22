import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface TouristFlowChartProps {
  data?: { time: string; count: number; capacityLimit: number }[];
}

export const TouristFlowChart: React.FC<TouristFlowChartProps> = ({ data }) => {
  const chartData = data || [
    { time: '06:00', count: 1200, capacityLimit: 5000 },
    { time: '09:00', count: 3200, capacityLimit: 5000 },
    { time: '12:00', count: 5100, capacityLimit: 5000 },
    { time: '15:00', count: 6200, capacityLimit: 5000 },
    { time: '18:00', count: 4800, capacityLimit: 5000 },
    { time: '21:00', count: 2200, capacityLimit: 5000 }
  ];

  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00F2FE" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#00F2FE" stopOpacity={0.0} />
            </linearGradient>
            <linearGradient id="colorLimit" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#EF4444" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#EF4444" stopOpacity={0.0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
          <XAxis dataKey="time" stroke="#64748B" fontSize={11} tickLine={false} />
          <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0F172A',
              borderColor: '#334155',
              borderRadius: '12px',
              color: '#F8FAFC',
              fontSize: '12px'
            }}
          />

          <Area
            type="monotone"
            dataKey="count"
            name="Tourist Arrivals"
            stroke="#00F2FE"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorCount)"
          />

          <Area
            type="monotone"
            dataKey="capacityLimit"
            name="Ecological Carrying Limit"
            stroke="#EF4444"
            strokeWidth={2}
            strokeDasharray="4 4"
            fillOpacity={1}
            fill="url(#colorLimit)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
