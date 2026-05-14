import { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';
import chartData from '../../data/chartData.json';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const TABS = [
  { key: '14', label: '14 Days' },
  { key: '30', label: '30 Days' },
  { key: 'quarter', label: 'Quarter' },
];

const OPTIONS = {
  responsive: true,
  plugins: {
    legend: {
      position: 'bottom',
      labels: { usePointStyle: true, pointStyle: 'rect', font: { family: 'DM Sans', size: 12 }, color: '#3D3D3D', padding: 20 },
    },
    tooltip: { backgroundColor: '#1A1A1A', titleFont: { family: 'DM Sans', size: 12 }, bodyFont: { family: 'DM Sans', size: 12 }, padding: 12, cornerRadius: 8 },
  },
  scales: {
    x: { grid: { display: false }, ticks: { font: { family: 'DM Sans', size: 11 }, color: '#8A8A8A' } },
    y: { grid: { color: '#F0F0F0' }, ticks: { font: { family: 'DM Sans', size: 11 }, color: '#8A8A8A' }, beginAtZero: true },
  },
};

export default function OccupancyChart() {
  const [tab, setTab] = useState('14');
  const d = chartData[tab];
  const data = {
    labels: d.labels,
    datasets: [
      { label: 'Arrivals',   data: d.arrivals,   backgroundColor: '#7B4A1E', borderRadius: 5, borderSkipped: false },
      { label: 'Departures', data: d.departures, backgroundColor: '#4BBFE0', borderRadius: 5, borderSkipped: false },
    ],
  };

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <div className="chart-title">Occupancy Trends</div>
          <div className="chart-sub">Daily breakdown of arrivals vs departures over the last 14 days.</div>
        </div>
        <div className="chart-tabs">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              className={'chart-tab' + (tab === t.key ? ' active' : '')}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <Bar data={data} options={OPTIONS} height={110} />
    </div>
  );
}
