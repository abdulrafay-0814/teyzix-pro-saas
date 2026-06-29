import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, Workflow, MessageSquare } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface ShowcaseItem {
  id: string;
  icon: React.FC<{ className?: string }>;
  titleKey: string;
  descKey: string;
  gradient: string;
  mockContent: React.ReactNode;
}

const MockDashboard: React.FC = () => (
  <div className="space-y-3">
    <div className="grid grid-cols-3 gap-2">
      {[
        { label: 'Revenue', value: '$48.5K', color: 'bg-blue-500' },
        { label: 'Users', value: '2,847', color: 'bg-purple-500' },
        { label: 'Growth', value: '+12.5%', color: 'bg-green-500' },
      ].map((item) => (
        <div key={item.label} className="p-3 bg-white/10 rounded-lg text-center">
          <div className={`w-2 h-2 ${item.color} rounded-full mx-auto mb-1`} />
          <p className="text-xs text-white/60">{item.label}</p>
          <p className="text-sm font-bold text-white">{item.value}</p>
        </div>
      ))}
    </div>
    <div className="h-24 bg-white/10 rounded-lg flex items-end p-2 gap-1">
      {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          animate={{ height: `${h}%` }}
          transition={{ delay: i * 0.05, duration: 0.5 }}
          className="flex-1 bg-white/30 rounded-t"
        />
      ))}
    </div>
  </div>
);

const MockWorkflow: React.FC = () => (
  <div className="space-y-2">
    {['Trigger: New Signup', 'Action: Send Email', 'Wait: 24 hours', 'Action: Add to CRM'].map(
      (step, i) => (
        <motion.div
          key={step}
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: i * 0.15, duration: 0.3 }}
          className="flex items-center gap-2 p-2 bg-white/10 rounded-lg"
        >
          <div className="w-6 h-6 bg-white/20 rounded flex items-center justify-center text-xs font-bold text-white">
            {i + 1}
          </div>
          <span className="text-xs text-white/80">{step}</span>
        </motion.div>
      )
    )}
  </div>
);

const MockTeamHub: React.FC = () => (
  <div className="space-y-2">
    {[
      { name: 'Sarah', msg: 'Updated the dashboard layout', time: '2m' },
      { name: 'Mike', msg: 'Deployed v2.4 to production', time: '15m' },
      { name: 'Emily', msg: 'Reviewed pull request #142', time: '1h' },
    ].map((item, i) => (
      <motion.div
        key={item.name}
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: i * 0.15, duration: 0.3 }}
        className="flex items-start gap-2 p-2 bg-white/10 rounded-lg"
      >
        <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
          {item.name[0]}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-white">{item.name}</p>
          <p className="text-xs text-white/60 truncate">{item.msg}</p>
        </div>
        <span className="text-xs text-white/40">{item.time}</span>
      </motion.div>
    ))}
  </div>
);

const showcaseItems: ShowcaseItem[] = [
  {
    id: 'dashboard',
    icon: BarChart3,
    titleKey: 'showcase.dashboard',
    descKey: 'showcase.dashboardDesc',
    gradient: 'from-blue-600 to-cyan-600',
    mockContent: <MockDashboard />,
  },
  {
    id: 'workflows',
    icon: Workflow,
    titleKey: 'showcase.workflows',
    descKey: 'showcase.workflowsDesc',
    gradient: 'from-purple-600 to-pink-600',
    mockContent: <MockWorkflow />,
  },
  {
    id: 'collaboration',
    icon: MessageSquare,
    titleKey: 'showcase.collaboration',
    descKey: 'showcase.collaborationDesc',
    gradient: 'from-green-600 to-teal-600',
    mockContent: <MockTeamHub />,
  },
];

const ProductShowcase: React.FC = () => {
  const { t } = useTranslation();
  const [activeId, setActiveId] = useState<string>('dashboard');
  const activeItem = showcaseItems.find((i) => i.id === activeId)!;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
            {t('showcase.label')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mt-2 mb-4">
            {t('showcase.title')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t('showcase.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Tabs */}
          <div className="space-y-3">
            {showcaseItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveId(item.id)}
                  className={`w-full p-4 rounded-xl text-left transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-950/30 border-2 border-blue-500 shadow-md'
                      : 'bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        isActive
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-500'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white text-sm">
                        {t(item.titleKey)}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {t(item.descKey)}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Animated Preview */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className={`bg-gradient-to-br ${activeItem.gradient} rounded-2xl p-6 shadow-2xl min-h-[280px]`}
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-xs text-white/50 ml-2">{t(activeItem.titleKey)}</span>
                </div>
                {activeItem.mockContent}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;