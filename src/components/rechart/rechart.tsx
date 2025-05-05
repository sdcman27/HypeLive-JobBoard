"use client"
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ChartOptions, ChartData } from 'chart.js';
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
  maintainAspectRatio: false,  // ✅ allow custom height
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
        stepSize: 5000,  // ✅ custom step to control grid interval
      },
      grid: { color: '#444' },
    },
  },
};

const labels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const data: ChartData<'line'> = {
  labels,
  datasets: [
    {
      label: 'Expenses',
      data: [10000, 12000, 11000, 15000, 9000, 13000, 11000],
      borderColor: '#F9226B',
      backgroundColor: '#ec4899',
      tension: 0.4,
      fill: false,
    },
    {
      label: 'Album Sales',
      data: [7000, 16000, 12000, 14000, 15000, 9000, 16000],
      borderColor: '#21BABB',
      backgroundColor: '#22d3ee',
      tension: 0.4,
      fill: false,
    },
  ],
};

export default function RevenueChart() {
    const [selectedRange, setSelectedRange] = React.useState('Weekly');

    return (
      <div className="bg-[#2C2D31] rounded-lg p-4 pb-16" style={{ height: '250px' }}>
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-primary text-lg font-semibold">Revenue</h2>
          <select
            value={selectedRange}
            onChange={(e) => setSelectedRange(e.target.value)}
            className="bg-[#2C2D31] text-white text-sm rounded px-2 py-1 focus:outline-none"
          >
            <option>Daily</option>
            <option>Weekly</option>
            <option>Monthly</option>
            <option>Yearly</option>
          </select>
        </div>
        <Line data={data} options={options} />
      </div>
    );
  }
