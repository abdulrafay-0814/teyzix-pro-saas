import React from 'react';
import { ArrowLeft, Rocket } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { pricingData } from '../data/mockData';
import { useTranslation } from 'react-i18next';

const StepThree: React.FC = () => {
  const { t } = useTranslation();
  const { onboardingData, updatePlanSelection, formErrors, validateStep3, nextStep, prevStep, clearFormErrors } = useAppStore();
  const { selectedPlan, billingCycle, confirmed } = onboardingData.planSelection;
  const selectedPlanData = pricingData.find((p) => p.id === selectedPlan);
  const price = billingCycle === 'annual' ? selectedPlanData?.annualPrice : selectedPlanData?.monthlyPrice;

  const handleSubmit = (): void => { if (validateStep3()) { clearFormErrors(); nextStep(); } };
  const handleBack = (): void => { clearFormErrors(); prevStep(); };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('onboarding.step3Title')}</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-8">{t('onboarding.step3Subtitle')}</p>

      {/* Plan Cards */}
      <div className="space-y-3 mb-6">
        {pricingData.map((plan) => {
          const planPrice = billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;
          const isSelected = selectedPlan === plan.id;
          return (
            <button key={plan.id} onClick={() => updatePlanSelection({ selectedPlan: plan.id as 'basic' | 'pro' | 'enterprise' })}
              className={`w-full p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                isSelected ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30' : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-gray-300'
              }`} aria-pressed={isSelected}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-gray-900 dark:text-white">{plan.name}</h3>
                    {plan.popular && <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-xs font-bold rounded-full">{t('pricing.mostPopular')}</span>}
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{plan.description}</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-extrabold text-gray-900 dark:text-white">${planPrice}</span>
                  <span className="text-sm text-gray-500">/mo</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Billing Toggle */}
      <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl mb-6">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('onboarding.billingCycle')}</span>
        <div className="flex items-center gap-2">
          <span className={`text-xs ${billingCycle === 'monthly' ? 'text-gray-900 dark:text-white font-semibold' : 'text-gray-400'}`}>{t('pricing.monthly')}</span>
          <button onClick={() => updatePlanSelection({ billingCycle: billingCycle === 'monthly' ? 'annual' : 'monthly' })}
            className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${billingCycle === 'annual' ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-700'}`}
            role="switch" aria-checked={billingCycle === 'annual'}>
            <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${billingCycle === 'annual' ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
          </button>
          <span className={`text-xs ${billingCycle === 'annual' ? 'text-gray-900 dark:text-white font-semibold' : 'text-gray-400'}`}>{t('pricing.annual')}</span>
        </div>
      </div>

      {/* Order Summary */}
      <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl mb-6">
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">{t('onboarding.orderSummary')}</h4>
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-500">{selectedPlanData?.name} Plan</span>
          <span className="font-medium text-gray-900 dark:text-white">${price}/mo</span>
        </div>
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-500">{t('onboarding.billingCycle')}</span>
          <span className="font-medium text-gray-900 dark:text-white capitalize">{billingCycle}</span>
        </div>
        {billingCycle === 'annual' && selectedPlanData && (
          <div className="flex justify-between text-sm mt-2 pt-2 border-t border-gray-200 dark:border-gray-700">
            <span className="text-green-600 font-medium">{t('onboarding.annualSavings')}</span>
            <span className="text-green-600 font-bold">${(selectedPlanData.monthlyPrice - selectedPlanData.annualPrice) * 12}/yr</span>
          </div>
        )}
      </div>

      {/* Confirm */}
      <label className="flex items-start gap-3 mb-2 cursor-pointer">
        <input type="checkbox" checked={confirmed} onChange={(e) => updatePlanSelection({ confirmed: e.target.checked })}
          className="mt-1 w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer" />
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {t('onboarding.confirmText')}{' '}
          <a href="#" className="text-blue-600 dark:text-blue-400 underline">{t('onboarding.termsOfService')}</a>{' & '}
          <a href="#" className="text-blue-600 dark:text-blue-400 underline">{t('onboarding.privacyPolicy')}</a>.
        </span>
      </label>
      {formErrors.confirmed && <p className="text-sm text-red-500 mb-4" role="alert">{formErrors.confirmed}</p>}

      <div className="mt-6 flex gap-3">
        <button onClick={handleBack}
          className="flex-1 py-3.5 border-2 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all flex items-center justify-center gap-2 cursor-pointer">
          <ArrowLeft className="w-5 h-5" /> {t('onboarding.back')}
        </button>
        <button onClick={handleSubmit}
          className="flex-1 py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer">
          <Rocket className="w-5 h-5" /> {t('onboarding.createAccount')}
        </button>
      </div>
    </div>
  );
};

export default StepThree;