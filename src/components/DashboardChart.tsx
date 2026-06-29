import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { chartData } from '../data/mockData';
import { useTranslation } from 'react-i18next';

type ChartType = 'line' | 'bar';

const DashboardChart: React.FC = () => {
  const { t } = useTranslation();
  const [chartType, setChartType] = useState<ChartType>('line');

  return (
    <div className="p-5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">{t('dashboard.growthOverview')}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('dashboard.growthSubtitle')}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setChartType('line')} className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${chartType === 'line' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
            {t('dashboard.line')}
          </button>
          <button onClick={() => setChartType('bar')} className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${chartType === 'bar' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
            {t('dashboard.bar')}
          </button>
        </div>
      </div>
      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'line' ? (
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
              <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" />
              <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '12px', color: '#F9FAFB', fontSize: '13px' }} />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#3B82F6" strokeWidth={2.5} dot={{ fill: '#3B82F6', r: 3 }} name="Revenue ($)" />
              <Line type="monotone" dataKey="users" stroke="#8B5CF6" strokeWidth={2.5} dot={{ fill: '#8B5CF6', r: 3 }} name="Users" />
            </LineChart>
          ) : (
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
              <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" />
              <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '12px', color: '#F9FAFB', fontSize: '13px' }} />
              <Legend />
              <Bar dataKey="revenue" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Revenue ($)" />
              <Bar dataKey="users" fill="#8B5CF6" radius={[4, 4, 0, 0]} name="Users" />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DashboardChart;