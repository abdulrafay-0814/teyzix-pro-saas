import React from 'react';
import { CheckCircle, ArrowRight, PartyPopper } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from 'react-i18next';

const SuccessPage: React.FC = () => {
  const { t } = useTranslation();
  const { onboardingData, goToDashboard } = useAppStore();
  const { fullName, email } = onboardingData.personalInfo;
  const { companyName } = onboardingData.workspaceInfo;
  const { selectedPlan } = onboardingData.planSelection;

  return (
    <div className="max-w-md mx-auto text-center">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', duration: 0.6 }} className="relative inline-block mb-6">
        <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
          <CheckCircle className="w-14 h-14 text-green-500" />
        </div>
        <PartyPopper className="absolute -top-2 -right-2 w-8 h-8 text-yellow-500" />
      </motion.div>

      <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-3">{t('success.title')}</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-8">
        {t('success.welcome')}, <span className="font-semibold text-gray-900 dark:text-white">{fullName}</span>!{' '}
        {t('success.workspaceReady')}
      </p>

      <div className="p-5 bg-gray-50 dark:bg-gray-800/50 rounded-xl text-left mb-8">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-sm">{t('success.accountSummary')}</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">{t('success.name')}</span>
            <span className="font-medium text-gray-900 dark:text-white">{fullName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">{t('onboarding.email')}</span>
            <span className="font-medium text-gray-900 dark:text-white">{email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">{t('success.company')}</span>
            <span className="font-medium text-gray-900 dark:text-white">{companyName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">{t('success.plan')}</span>
            <span className="font-medium text-blue-600 dark:text-blue-400 capitalize">{selectedPlan}</span>
          </div>
        </div>
      </div>

      <button onClick={goToDashboard}
        className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer">
        {t('success.goToDashboard')} <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
};

export default SuccessPage;