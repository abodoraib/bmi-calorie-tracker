// src/components/dashboard/WeightTrendChart.tsx
// Simple line chart for weight trend visualization

import React, { useMemo } from 'react';

interface WeightDataPoint {
  date: string;
  weight: number;
  bmi: number;
}

interface WeightTrendChartProps {
  data: WeightDataPoint[];
  heightCm: number;
}

function WeightTrendChart({ data, heightCm }: WeightTrendChartProps) {
  const sortedData = useMemo(() => {
    return [...data].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [data]);

  if (sortedData.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Weight History</h3>
        <div className="h-64 flex items-center justify-center text-gray-500">
          No weight data available yet
        </div>
      </div>
    );
  }

  const weights = sortedData.map((d) => d.weight);
  const minWeight = Math.min(...weights) - 2;
  const maxWeight = Math.max(...weights) + 2;
  const weightRange = maxWeight - minWeight;

  const chartWidth = 800;
  const chartHeight = 300;
  const padding = 40;
  const graphWidth = chartWidth - padding * 2;
  const graphHeight = chartHeight - padding * 2;

  const points = sortedData.map((point, index) => {
    const x = padding + (index / (sortedData.length - 1)) * graphWidth;
    const y = padding + graphHeight - ((point.weight - minWeight) / weightRange) * graphHeight;
    return { x, y, weight: point.weight, date: point.date, bmi: point.bmi };
  });

  const pathData = points
    .map((point, index) => {
      if (index === 0) return `M ${point.x},${point.y}`;
      return `L ${point.x},${point.y}`;
    })
    .join(' ');

  const xLabels = useMemo(() => {
    if (sortedData.length <= 5) return sortedData.map((d) => d.date);
    const indices = [0, Math.floor(sortedData.length / 4), Math.floor(sortedData.length / 2), Math.floor(sortedData.length * 0.75), sortedData.length - 1];
    return indices.map((i) => sortedData[i].date);
  }, [sortedData]);

  const yLabels = useMemo(() => {
    const steps = 5;
    const stepSize = weightRange / steps;
    return Array.from({ length: steps + 1 }, (_, i) => (minWeight + i * stepSize).toFixed(1));
  }, [minWeight, weightRange]);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-6">Weight Trend</h3>
      
      <div className="relative w-full overflow-x-auto">
        <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto">
          <g className="grid-lines">
            {Array.from({ length: 5 }, (_, i) => {
              const y = padding + (i / 4) * graphHeight;
              return (
                <line key={i} x1={padding} y1={y} x2={chartWidth - padding} y2={y} stroke="#e5e7eb" strokeWidth="1" />
              );
            })}
          </g>

          <path d={pathData} fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

          {points.map((point, index) => (
            <g key={index} className="data-point">
              <circle cx={point.x} cy={point.y} r="6" className="fill-blue-500 stroke-white" strokeWidth="2" />
            </g>
          ))}

          <g className="x-axis" transform={`translate(0, ${chartHeight - padding})`}>
            <line x1={padding} y1={0} x2={chartWidth - padding} y2={0} stroke="#9ca3af" strokeWidth="2" />
            {xLabels.map((label, index) => {
              const xPos = padding + (index / (xLabels.length - 1)) * graphWidth;
              return (
                <text key={index} x={xPos} y="25" textAnchor="middle" className="text-xs fill-gray-600" fontSize="12">
                  {label}
                </text>
              );
            })}
          </g>

          <g className="y-axis" transform={`translate(${padding}, ${padding})`}>
            <line x1={0} y1={0} x2={0} y2={graphHeight} stroke="#9ca3af" strokeWidth="2" />
            {yLabels.map((label, index) => {
              const yPos = graphHeight - (index / (yLabels.length - 1)) * graphHeight;
              return (
                <text key={index} x="-10" y={yPos} textAnchor="end" alignmentBaseline="middle" className="text-xs fill-gray-600" fontSize="12">
                  {label}
                </text>
              );
            })}
          </g>

          <text x="-150" y="15" transform={`rotate(-90, -150, 15)`} textAnchor="middle" className="text-sm fill-gray-700 font-semibold" fontSize="12">
            Weight (kg)
          </text>
        </svg>
      </div>
    </div>
  );
}

export default WeightTrendChart;
