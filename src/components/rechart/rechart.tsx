'use client';

import { useApplicationsAnalytics } from '@/lib/hooks/useDashboard';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
  ChartData,
} from 'chart.js';
import React from 'react';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const options: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        color: '#fff',
        usePointStyle: true,
        pointStyle: 'circle',
        boxWidth: 30,
      },
      align: 'end',
      position: 'top',
    },
    tooltip: {
      backgroundColor: '#333',
      titleColor: '#fff',
      bodyColor: '#fff',
    },
  },
  scales: {
    x: {
      ticks: { color: '#fff' },
      grid: { color: '#444' },
    },
    y: {
      ticks: {
        color: '#fff',
        callback: (value: number | string) => `${Number(value) / 1000}k`,
        stepSize: 5000,
      },
      grid: { color: '#444' },
    },
  },
};

// Define valid ranges and their keys
type Range = 'Weekly' | 'Monthly' | 'Yearly';
type DataKey = 'week' | 'month' | 'year';
const rangeToKeyMap: Record<Range, DataKey> = {
  Weekly: 'week',
  Monthly: 'month',
  Yearly: 'year',
};

export default function RevenueChart() {
  const [selectedRange, setSelectedRange] = React.useState<Range>('Weekly');
  const { data: analyticData, isLoading, isError } = useApplicationsAnalytics();

  if (isLoading) return <p>Loading...</p>;
  if (isError || !analyticData) return <p>Failed to load analytics.</p>;

  const dataKey = rangeToKeyMap[selectedRange]; // now TypeScript knows it's valid
  const chartData  = analyticData[dataKey] ?? [];

  const labels = chartData.map((entry) => entry.date);
  const completed = chartData.map((entry) => Number(entry.completed));
  const open = chartData.map((entry) => Number(entry.open));

  const data: ChartData<'line'> = {
    labels,
    datasets: [
      {
        label: 'Contracts Completed',
        data: completed,
        borderColor: '#F9226B',
        backgroundColor: '#ec4899',
        tension: 0.4,
        fill: false,
      },
      {
        label: 'Contracts in Progress',
        data: open,
        borderColor: '#21BABB',
        backgroundColor: '#22d3ee',
        tension: 0.4,
        fill: false,
      },
    ],
  };

  return (
    <div className="bg-[#2C2D31] rounded-lg p-4 pb-16" style={{ height: '250px' }}>
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-primary text-lg font-semibold">Revenue</h2>
        <select
          value={selectedRange}
          onChange={(e) => setSelectedRange(e.target.value as Range)}
          className="bg-[#2C2D31] text-white text-sm rounded px-2 py-1 focus:outline-none"
        >
          <option value="Weekly">Weekly</option>
          <option value="Monthly">Monthly</option>
          <option value="Yearly">Yearly</option>
        </select>
      </div>
      <Line data={data} options={options} />
    </div>
  );
}
