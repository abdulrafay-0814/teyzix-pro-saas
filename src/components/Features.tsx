import React from 'react';
import { BarChart3, Users, Zap, Shield, Cloud, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  BarChart3, Users, Zap, Shield, Cloud, Headphones,
};

const featureKeys = [
  { icon: 'BarChart3', titleKey: 'features.advancedAnalytics', descKey: 'features.advancedAnalyticsDesc' },
  { icon: 'Users', titleKey: 'features.teamCollaboration', descKey: 'features.teamCollaborationDesc' },
  { icon: 'Zap', titleKey: 'features.automatedWorkflows', descKey: 'features.automatedWorkflowsDesc' },
  { icon: 'Shield', titleKey: 'features.enterpriseSecurity', descKey: 'features.enterpriseSecurityDesc' },
  { icon: 'Cloud', titleKey: 'features.cloudIntegration', descKey: 'features.cloudIntegrationDesc' },
  { icon: 'Headphones', titleKey: 'features.prioritySupport', descKey: 'features.prioritySupportDesc' },
];

const Features: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900/50" aria-labelledby="features-heading">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
            {t('features.label')}
          </span>
          <h2 id="features-heading" className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mt-2 mb-4">
            {t('features.title')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t('features.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureKeys.map((feature, index) => {
            const IconComponent = iconMap[feature.icon] || BarChart3;
            return (
              <motion.div
                key={feature.titleKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/50 dark:to-purple-900/50 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {t(feature.titleKey)}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {t(feature.descKey)}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;