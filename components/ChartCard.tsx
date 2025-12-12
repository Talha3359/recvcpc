'use client';

import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ChartCardProps {
  title: string;
  value: string;
  change: string;
  data: Array<{ name: string; value: number }>;
  index: number;
}

export default function ChartCard({ title, value, change, data, index }: ChartCardProps) {
  const isPositive = change.startsWith('+');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-2xl shadow-card p-6 lg:p-8"
    >
      <div className="mb-6">
        <h3 className="text-lg text-brand-darkGray mb-2">{title}</h3>
        <div className="flex items-baseline space-x-3">
          <span className="text-3xl lg:text-4xl font-bold text-brand-text">{value}</span>
          <span className={`text-lg font-semibold ${isPositive ? 'text-brand-green' : 'text-red-600'}`}>
            {change}
          </span>
        </div>
      </div>

      <div className="h-48 lg:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis 
              dataKey="name" 
              stroke="#9CA3AF" 
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#9CA3AF" 
              style={{ fontSize: '12px' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#0047BB" 
              strokeWidth={3}
              dot={{ fill: '#0047BB', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
