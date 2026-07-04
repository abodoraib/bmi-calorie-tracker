// src/components/unified/WeightTrendChart.tsx
// Mobile-first weight trend visualization

import React from 'react';

interface WeightData {
  date: string;
  weight: number;
  bmi: number;
}

interface WeightTrendChartProps {
  data: WeightData[];
  heightCm: number;
}

function WeightTrendChart({ data, heightCm }: WeightTrendChartProps) {
  if (data.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Weight Trend</h3>
        <div className="text-center py-8">
          <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
          </svg>
          <p className="text-gray-500">No weight data yet</p>
          <p className="text-sm text-gray-400 mt-2">Log your weight to see trends</p>
        </div>
      </div>
    );
  }

  const minWeight = Math.min(...data.map(d => d.weight));
  const maxWeight = Math.max(...data.map(d => d.weight));
  const padding = 5;
  const chartHeight = 200;
  const chartWidth = 100; // percentage

  // Calculate points for SVG polyline
  const points = data.map((entry, index) => {
    const x = (index / (data.length - 1)) * 100;
    const range = maxWeight - minWeight || 1;
    const y = 100 - ((entry.weight - minWeight) / range) * 80 - 10;
    return `${x},${y}`;
  }).join(' ');

  const formatDate = (date: string) => {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const currentWeight = data[data.length - 1].weight;
  const startWeight = data[0].weight;
  const change = currentWeight - startWeight;
  const changePercent = (change / startWeight) * 100;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Weight Trend</h3>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center">
            <span className={`w-3 h-3 rounded-full mr-2 ${
              change < 0 ? 'bg-green-500' : change > 0 ? 'bg-red-500' : 'bg-gray-400'
            }`}></span>
            <span className="text-gray-600">
              {change < 0 ? 'Loss' : change > 0 ? 'Gain' : 'No change'}: 
              <span className="font-medium ml-1">
                {Math.abs(change).toFixed(1)} kg ({Math.abs(changePercent).toFixed(1)}%)
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="relative h-52 w-full mb-4">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Grid lines */}
          <line x1="0" y1="0" x2="100" y2="0" stroke="#e5e7eb" strokeWidth="0.5" />
          <line x1="0" y1="25" x2="100" y2="25" stroke="#e5e7eb" strokeWidth="0.5" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="#e5e7eb" strokeWidth="0.5" />
          <line x1="0" y1="75" x2="100" y2="75" stroke="#e5e7eb" strokeWidth="0.5" />
          <line x1="0" y1="100" x2="100" y2="100" stroke="#e5e7eb" strokeWidth="0.5" />

          {/* Area gradient */}
          <defs>
            <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          {/* Area fill */}
          <polygon points={`0,100 ${points} 100,100`} fill="url(#chartGradient)" />
          
          {/* Line */}
          <polyline points={points} fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          
          {/* Data points */}
          {data.map((entry, index) => {
            const x = (index / (data.length - 1)) * 100;
            const range = maxWeight - minWeight || 1;
            const y = 100 - ((entry.weight - minWeight) / range) * 80 - 10;
            
            return (
              <g key={index}>
                <circle cx={x} cy={y} r="3" fill="#3b82f6" />
                <title>{`${entry.date}: ${entry.weight} kg`}</title>
              </g>
            );
          })}
        </svg>
        
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-0 w-12 flex flex-col justify-between text-[10px] text-gray-500 py-2 pointer-events-none">
          <span>{maxWeight.toFixed(0)} kg</span>
          <span>{((minWeight + maxWeight) / 2).toFixed(0)} kg</span>
          <span>{minWeight.toFixed(0)} kg</span>
        </div>
        
        {/* X-axis labels */}
        <div className="absolute bottom-0 left-0 right-0 h-8 flex justify-between px-2 text-[10px] text-gray-500 pointer-events-none">
          <span>{formatDate(data[0].date)}</span>
          <span>{data.length > 2 ? formatDate(data[Math.floor(data.length / 2)].date) : ''}</span>
          <span>{formatDate(data[data.length - 1].date)}</span>
        </div>
      </div>

      {/* Weight Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b border-gray-200">
              <th className="pb-2 font-medium">Date</th>
              <th className="pb-2 font-medium text-right">Weight (kg)</th>
              <th className="pb-2 font-medium text-right">BMI</th>
              <th className="pb-2 font-medium text-right">Category</th>
            </tr>
          </thead>
          <tbody>
            {data.slice(-7).reverse().map((entry, index) => {
              let categoryColor = '#3b82f6';
              let categoryText = 'Underweight';
              const bmi = entry.bmi;
              if (bmi < 25) { categoryColor = '#10b981'; categoryText = 'Normal'; }
              else if (bmi < 30) { categoryColor = '#f59e0b'; categoryText = 'Overweight'; }
              else { categoryColor = '#ef4444'; categoryText = 'Obese'; }

              return (
                <tr key={index} className="border-b border-gray-100 last:border-0">
                  <td className="py-3 text-gray-900">{entry.date}</td>
                  <td className="py-3 text-right font-medium text-gray-900">{entry.weight}</td>
                  <td className="py-3 text-right text-gray-600">{entry.bmi}</td>
                  <td className="py-3 text-right">
                    <span className="px-2 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: `${categoryColor}20`, color: categoryColor }}>
                      {categoryText}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default WeightTrendChart;
