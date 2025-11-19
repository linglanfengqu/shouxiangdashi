import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, Tooltip } from 'recharts';
import { MountEnergy } from '../types';

interface ChartProps {
  data: MountEnergy[];
}

const Chart: React.FC<ChartProps> = ({ data }) => {
  // Map API names to shorter Chinese/English labels if needed, but data usually comes with name
  const formattedData = data.map(d => ({
    subject: d.name.split(' ')[0], // Take first part (e.g. "木星丘")
    A: d.value,
    fullMark: 100,
  }));

  return (
    <div className="w-full h-[300px] bg-stone-50 rounded-lg p-4 border border-stone-200">
      <h4 className="text-center text-stone-500 text-xs font-serif mb-2 uppercase tracking-widest">Energy Distribution · 能量分布</h4>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={formattedData}>
          <PolarGrid stroke="#d6d3d1" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#57534e', fontSize: 12, fontFamily: 'Noto Serif SC' }} />
          <Radar
            name="Energy"
            dataKey="A"
            stroke="#8b5cf6" // Violet color for spiritual energy
            fill="#a78bfa"
            fillOpacity={0.4}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#fff', border: '1px solid #e7e5e4', fontFamily: 'Noto Serif SC' }}
            itemStyle={{ color: '#78716c' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Chart;