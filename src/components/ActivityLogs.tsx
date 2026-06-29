import React from 'react';
import { Info, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import { activityLogs } from '../data/mockData';
import { useTranslation } from 'react-i18next';
import type { ActivityLog } from '../data/mockData';

const typeConfig: Record<ActivityLog['type'], { icon: React.FC<{ className?: string }>; color: string; bg: string }> = {
  info: { icon: Info, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/50' },
  success: { icon: CheckCircle, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/50' },
  warning: { icon: AlertTriangle, color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-100 dark:bg-yellow-900/50' },
  error: { icon: XCircle, color: 'text-red-600 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/50' },
};

const ActivityLogs: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="p-5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">{t('dashboard.recentActivity')}</h3>
        <button className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline cursor-pointer">{t('dashboard.viewAll')}</button>
      </div>
      <div>
        {activityLogs.map((log) => {
          const config = typeConfig[log.type];
          const IconComponent = config.icon;
          return (
            <div key={log.id} className="flex items-start gap-3 py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${config.bg}`}>
                <IconComponent className={`w-4 h-4 ${config.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{log.action}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{log.user}</p>
              </div>
              <span className="text-xs text-gray-400 flex-shrink-0 whitespace-nowrap">{log.timestamp}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ActivityLogs;