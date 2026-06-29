import React from 'react';
import { DollarSign, Users, TrendingUp, Clock } from 'lucide-react';
import { kpiData } from '../data/mockData';
import type { KPICard } from '../data/mockData';

const iconMap: Record<string, React.FC<{ className?: string }>> = { DollarSign, Users, TrendingUp, Clock };

const KPICardComponent: React.FC<{ card: KPICard }> = ({ card }) => {
  const IconComponent = iconMap[card.icon] || DollarSign;
  return (
    <div className="p-5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl hover:shadow-lg transition-all duration-300">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950/50 rounded-xl flex items-center justify-center">
          <IconComponent className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${
          card.changeType === 'positive' ? 'bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-400'
            : card.changeType === 'negative' ? 'bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-400'
            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400'
        }`}>{card.change}</span>
      </div>
      <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-1">{card.value}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400">{card.title}</p>
    </div>
  );
};

const DashboardCards: React.FC = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    {kpiData.map((card) => <KPICardComponent key={card.id} card={card} />)}
  </div>
);

export default DashboardCards;