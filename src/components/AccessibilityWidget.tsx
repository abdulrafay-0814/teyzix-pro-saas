import React, { useState } from 'react';
import { Accessibility, X, Eye, Type, Zap, Monitor } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from 'react-i18next';

const AccessibilityWidget: React.FC = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const { accessibility, toggleAccessibility } = useAppStore();

  const options = [
    {
      key: 'highContrast' as const,
      label: t('accessibility.highContrast'),
      icon: Eye,
      active: accessibility.highContrast,
    },
    {
      key: 'largeText' as const,
      label: t('accessibility.largeText'),
      icon: Type,
      active: accessibility.largeText,
    },
    {
      key: 'reducedMotion' as const,
      label: t('accessibility.reducedMotion'),
      icon: Zap,
      active: accessibility.reducedMotion,
    },
    {
      key: 'screenReaderMode' as const,
      label: t('accessibility.screenReader'),
      icon: Monitor,
      active: accessibility.screenReaderMode,
    },
  ];

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-40 w-12 h-12 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center cursor-pointer hover:scale-110"
        aria-label="Open accessibility settings"
      >
        <Accessibility className="w-5 h-5" />
      </button>

      {/* Panel */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsOpen(false)} />

          <div className="relative bg-white dark:bg-gray-900 rounded-t-2xl sm:rounded-2xl w-full sm:max-w-sm p-6 shadow-2xl z-10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Accessibility className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  {t('accessibility.title')}
                </h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="space-y-3">
              {options.map((option) => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.key}
                    onClick={() => toggleAccessibility(option.key)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border-2 transition-all cursor-pointer ${
                      option.active
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        className={`w-5 h-5 ${
                          option.active ? 'text-blue-600' : 'text-gray-500'
                        }`}
                      />
                      <span
                        className={`text-sm font-medium ${
                          option.active
                            ? 'text-blue-700 dark:text-blue-300'
                            : 'text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        {option.label}
                      </span>
                    </div>
                    <div
                      className={`w-10 h-6 rounded-full transition-colors ${
                        option.active ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 bg-white rounded-full shadow transition-transform mt-0.5 ${
                          option.active ? 'translate-x-4.5' : 'translate-x-0.5'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AccessibilityWidget;