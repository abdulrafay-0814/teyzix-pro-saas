import React from 'react';
import { Check, User, Building, CreditCard } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from 'react-i18next';

const ProgressStepper: React.FC = () => {
  const { t } = useTranslation();
  const { currentStep } = useAppStore();

  const steps = [
    { number: 1, label: t('onboarding.personalInfo'), icon: User },
    { number: 2, label: t('onboarding.workspace'), icon: Building },
    { number: 3, label: t('onboarding.selectPlan'), icon: CreditCard },
  ];

  return (
    <div className="flex items-center justify-center w-full max-w-lg mx-auto mb-10" role="navigation" aria-label="Onboarding progress">
      {steps.map((step, index) => {
        const isCompleted = currentStep > step.number;
        const isCurrent = currentStep === step.number;
        const StepIcon = step.icon;

        return (
          <React.Fragment key={step.number}>
            <div className="flex flex-col items-center">
              <div
                className={`w-11 h-11 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  isCompleted
                    ? 'bg-green-500 border-green-500 text-white'
                    : isCurrent
                    ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/30'
                    : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-400'
                }`}
                aria-current={isCurrent ? 'step' : undefined}
              >
                {isCompleted ? <Check className="w-5 h-5" /> : <StepIcon className="w-5 h-5" />}
              </div>
              <span className={`mt-2 text-xs font-medium hidden sm:block ${
                isCurrent ? 'text-blue-600 dark:text-blue-400'
                  : isCompleted ? 'text-green-600 dark:text-green-400'
                  : 'text-gray-400 dark:text-gray-500'
              }`}>
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className={`flex-1 h-0.5 mx-2 sm:mx-4 transition-colors duration-300 ${
                isCompleted ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-700'
              }`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default ProgressStepper;