
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: '10:00', price: 150.2, signal: null },
  { name: '10:15', price: 152.4, signal: null },
  { name: '10:30', price: 151.8, signal: 'BUY' },
  { name: '10:45', price: 155.1, signal: null },
  { name: '11:00', price: 158.3, signal: null },
  { name: '11:15', price: 157.5, signal: null },
  { name: '11:30', price: 161.2, signal: 'SELL' },
  { name: '11:45', price: 159.4, signal: null },
  { name: '12:00', price: 164.8, signal: null },
  { name: '12:15', price: 168.2, signal: 'BUY' },
  { name: '12:30', price: 172.5, signal: null },
  { name: '12:45', price: 171.1, signal: null },
  { name: '13:00', price: 175.4, signal: null },
];

const ChartPreview: React.FC = () => {
  return (
    <div className="w-full h-[300px] md:h-[450px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00C853" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#00C853" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
          <XAxis 
            dataKey="name" 
            stroke="rgba(255,255,255,0.2)" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
            dy={10}
          />
          <YAxis 
            hide={true}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
            itemStyle={{ color: '#00C853' }}
          />
          <Area 
            type="monotone" 
            dataKey="price" 
            stroke="#00C853" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorPrice)" 
            animationDuration={2000}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChartPreview;
