import React from 'react';
import { Building, Globe, Users, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { teamSizeOptions } from '../data/mockData';
import { useTranslation } from 'react-i18next';

const StepTwo: React.FC = () => {
  const { t } = useTranslation();
  const { onboardingData, updateWorkspaceInfo, formErrors, validateStep2, nextStep, prevStep, clearFormErrors } = useAppStore();
  const { companyName, workspaceUrl, teamSize } = onboardingData.workspaceInfo;

  const handleNext = (): void => { if (validateStep2()) { clearFormErrors(); nextStep(); } };
  const handleBack = (): void => { clearFormErrors(); prevStep(); };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('onboarding.step2Title')}</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-8">{t('onboarding.step2Subtitle')}</p>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('onboarding.companyName')}</label>
          <div className="relative">
            <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" value={companyName} onChange={(e) => updateWorkspaceInfo({ companyName: e.target.value })} placeholder="Acme Corporation"
              className={`w-full pl-11 pr-4 py-3 border rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
                formErrors.companyName ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-300 dark:border-gray-700 focus:ring-blue-500/20 focus:border-blue-500'
              }`} aria-label="Company name" />
          </div>
          {formErrors.companyName && <p className="mt-1.5 text-sm text-red-500" role="alert">{formErrors.companyName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('onboarding.workspaceUrl')}</label>
          <div className="relative">
            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" value={workspaceUrl}
              onChange={(e) => updateWorkspaceInfo({ workspaceUrl: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '') })}
              placeholder="my-workspace"
              className={`w-full pl-11 pr-4 py-3 border rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
                formErrors.workspaceUrl ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-300 dark:border-gray-700 focus:ring-blue-500/20 focus:border-blue-500'
              }`} aria-label="Workspace URL" />
          </div>
          {workspaceUrl && (
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              teyzixpro.com/<span className="text-blue-600 dark:text-blue-400 font-medium">{workspaceUrl}</span>
            </p>
          )}
          {formErrors.workspaceUrl && <p className="mt-1.5 text-sm text-red-500" role="alert">{formErrors.workspaceUrl}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('onboarding.teamSize')}</label>
          <div className="relative">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select value={teamSize} onChange={(e) => updateWorkspaceInfo({ teamSize: e.target.value })}
              className={`w-full pl-11 pr-4 py-3 border rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 transition-all appearance-none cursor-pointer ${
                formErrors.teamSize ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-300 dark:border-gray-700 focus:ring-blue-500/20 focus:border-blue-500'
              }`} aria-label="Team size">
              <option value="">{t('onboarding.selectTeamSize')}</option>
              {teamSizeOptions.map((option) => (<option key={option} value={option}>{option}</option>))}
            </select>
          </div>
          {formErrors.teamSize && <p className="mt-1.5 text-sm text-red-500" role="alert">{formErrors.teamSize}</p>}
        </div>
      </div>

      <div className="mt-8 flex gap-3">
        <button onClick={handleBack}
          className="flex-1 py-3.5 border-2 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all flex items-center justify-center gap-2 cursor-pointer">
          <ArrowLeft className="w-5 h-5" /> {t('onboarding.back')}
        </button>
        <button onClick={handleNext}
          className="flex-1 py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer">
          {t('onboarding.continue')} <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default StepTwo;