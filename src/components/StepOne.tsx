import React from 'react';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from 'react-i18next';

const StepOne: React.FC = () => {
  const { t } = useTranslation();
  const { onboardingData, updatePersonalInfo, formErrors, validateStep1, nextStep, clearFormErrors } = useAppStore();
  const { fullName, email, password } = onboardingData.personalInfo;

  const handleNext = (): void => {
    if (validateStep1()) { clearFormErrors(); nextStep(); }
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('onboarding.step1Title')}</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-8">{t('onboarding.step1Subtitle')}</p>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('onboarding.fullName')}</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" value={fullName} onChange={(e) => updatePersonalInfo({ fullName: e.target.value })} placeholder="John Doe"
              className={`w-full pl-11 pr-4 py-3 border rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
                formErrors.fullName ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-300 dark:border-gray-700 focus:ring-blue-500/20 focus:border-blue-500'
              }`} aria-label="Full name" aria-invalid={!!formErrors.fullName} />
          </div>
          {formErrors.fullName && <p className="mt-1.5 text-sm text-red-500" role="alert">{formErrors.fullName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('onboarding.email')}</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="email" value={email} onChange={(e) => updatePersonalInfo({ email: e.target.value })} placeholder="john@example.com"
              className={`w-full pl-11 pr-4 py-3 border rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
                formErrors.email ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-300 dark:border-gray-700 focus:ring-blue-500/20 focus:border-blue-500'
              }`} aria-label="Email" aria-invalid={!!formErrors.email} />
          </div>
          {formErrors.email && <p className="mt-1.5 text-sm text-red-500" role="alert">{formErrors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('onboarding.password')}</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="password" value={password} onChange={(e) => updatePersonalInfo({ password: e.target.value })} placeholder="Min. 8 characters"
              className={`w-full pl-11 pr-4 py-3 border rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
                formErrors.password ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-300 dark:border-gray-700 focus:ring-blue-500/20 focus:border-blue-500'
              }`} aria-label="Password" aria-invalid={!!formErrors.password} />
          </div>
          {formErrors.password && <p className="mt-1.5 text-sm text-red-500" role="alert">{formErrors.password}</p>}
        </div>
      </div>

      <button onClick={handleNext}
        className="mt-8 w-full py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer">
        {t('onboarding.continue')} <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
};

export default StepOne;