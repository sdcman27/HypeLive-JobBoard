"use client"
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const data = {
  labels: ['iTunes', 'Last FM', 'Others', 'Apps'],
  datasets: [
    {
      data: [47, 13, 11, 29],
      backgroundColor: ['#0ea5e9', '#10b981', '#a855f7', '#f97316'],
      borderWidth: 2,
      borderColor: '#1f2937',
      cutout: '40%',
    },
  ],
};

const options = {
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#333',
      titleColor: '#fff',
      bodyColor: '#fff',
    },
  },
};

export default function TopVideoChart() {
  return (
    <section className='rounded-lg p-6 bg-[#2C2D31]'>
        <h2 className="text-primary font-semibold text-lg mb-4">Top 03 Video</h2>
    <div className=" sm:flex items-center">
      <div className="w-40 sm:mx-0 mx-auto">
        <Doughnut data={data} options={options} />
      </div>
      <div className="sm:ml-6 ml-auto sm:mt-0 mt-4">
        <ul className="space-y-4 text-sm text-gray-100">
          <li className="flex items-center">
            <div className='w-5 h-5 rounded-full border-2 border-[#39C3FD] relative mr-2'>
            <span className="inline-block bg-[#39C3FD] w-3 h-3 rounded-full absolute top-[2px] left-[2px]"></span>
            </div>
            47% iTunes
          </li>
          <li className="flex items-center">
          <div className='w-5 h-5 rounded-full border-2 border-[#32D1A6] relative mr-2'>
            <span className="inline-block w-3 h-3 bg-[#32D1A6] rounded-full absolute top-[2px] left-[2px]"></span>
            </div>
            13% Last FM
          </li>
          <li className="flex items-center">
          <div className='w-5 h-5 rounded-full border-2 border-[#C67CFB] relative mr-2'>
            <span className="inline-block w-3 h-3 bg-[#C67CFB] rounded-full absolute top-[2px] left-[2px]"></span>
            </div>
            11% Others
          </li>
          <li className="flex items-center">
          <div className='w-5 h-5 rounded-full border-2 border-[#FA9A49] relative mr-2'>
            <span className="inline-block w-3 h-3 bg-[#FA9A49] rounded-full absolute top-[2px] left-[2px]"></span>
        </div>
            29% Apps
          </li>
        </ul>
      </div>
    </div>
    </section>
  );
}
