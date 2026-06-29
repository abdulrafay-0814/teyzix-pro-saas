import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { pricingData } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from 'react-i18next';
import type { PricingPlan } from '../data/mockData';
import PricingCalculator from './PricingCalculator';

const PricingCard: React.FC<{
  plan: PricingPlan;
  isAnnual: boolean;
  onSelect: (planId: string) => void;
  t: (key: string) => string;
}> = ({ plan, isAnnual, onSelect, t }) => {
  const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;

  return (
    <div
      className={`relative p-6 rounded-2xl border-2 transition-all duration-300 hover:-translate-y-1 ${
        plan.popular
          ? 'border-blue-500 bg-gradient-to-b from-blue-50 to-white dark:from-blue-950/30 dark:to-gray-900 shadow-xl shadow-blue-500/10'
          : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:shadow-lg'
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold rounded-full">
          {t('pricing.mostPopular')}
        </div>
      )}
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{plan.name}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{plan.description}</p>
      <div className="flex items-baseline gap-1 mb-6">
        <span className="text-4xl font-extrabold text-gray-900 dark:text-white">${price}</span>
        <span className="text-gray-500 dark:text-gray-400 text-sm">{t('pricing.perMonth')}</span>
      </div>
      {isAnnual && (
        <p className="text-xs text-green-600 dark:text-green-400 font-medium mb-4">
          Save ${(plan.monthlyPrice - plan.annualPrice) * 12}/year
        </p>
      )}
      <button
        onClick={() => onSelect(plan.id)}
        className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 cursor-pointer ${
          plan.popular
            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-500/25'
            : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700'
        }`}
      >
        {t('nav.getStarted')}
      </button>
      <div className="mt-6 space-y-3">
        {plan.features.map((feature, idx) => (
          <div key={idx} className="flex items-start gap-2">
            <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
            <span className="text-sm text-gray-600 dark:text-gray-400">{feature}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Pricing: React.FC = () => {
  const { t } = useTranslation();
  const [isAnnual, setIsAnnual] = useState<boolean>(false);
  const { startOnboarding, updatePlanSelection } = useAppStore();

  const handleSelectPlan = (planId: string): void => {
    updatePlanSelection({
      selectedPlan: planId as 'basic' | 'pro' | 'enterprise',
      billingCycle: isAnnual ? 'annual' : 'monthly',
    });
    startOnboarding(planId as 'basic' | 'pro' | 'enterprise');
  };

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900/50" aria-labelledby="pricing-heading">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
            {t('pricing.label')}
          </span>
          <h2 id="pricing-heading" className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mt-2 mb-4">
            {t('pricing.title')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t('pricing.subtitle')}
          </p>
        </div>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-3 mb-12">
          <span className={`text-sm font-medium ${!isAnnual ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}>
            {t('pricing.monthly')}
          </span>
          <button
            onClick={() => setIsAnnual(!isAnnual)}
            className={`relative w-14 h-7 rounded-full transition-colors duration-300 cursor-pointer ${
              isAnnual ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-700'
            }`}
            role="switch"
            aria-checked={isAnnual}
            aria-label="Toggle annual billing"
          >
            <div className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-300 ${
              isAnnual ? 'translate-x-7.5' : 'translate-x-0.5'
            }`} />
          </button>
          <span className={`text-sm font-medium ${isAnnual ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}>
            {t('pricing.annual')}
          </span>
          {isAnnual && (
            <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-400 text-xs font-bold rounded-full">
              {t('pricing.save')}
            </span>
          )}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pricingData.map((plan) => (
            <PricingCard key={plan.id} plan={plan} isAnnual={isAnnual} onSelect={handleSelectPlan} t={t} />
          ))}
        </div>

        {/* Interactive Pricing Calculator */}
        <PricingCalculator />
      </div>
    </section>
  );
};

export default Pricing;