import React, { useState } from 'react';
import { Palette, X, Sun, Moon } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from 'react-i18next';

const colors = [
  { id: 'blue' as const, label: 'Blue', hex: '#3b82f6' },
  { id: 'purple' as const, label: 'Purple', hex: '#8b5cf6' },
  { id: 'green' as const, label: 'Green', hex: '#10b981' },
  { id: 'red' as const, label: 'Red', hex: '#ef4444' },
  { id: 'orange' as const, label: 'Orange', hex: '#f97316' },
];

const ThemeCustomizer: React.FC = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const { theme, themeColor, toggleTheme, setThemeColor } = useAppStore();

  const handleToggleTheme = (targetTheme: 'light' | 'dark') => {
    if (theme !== targetTheme) {
      toggleTheme();
      // Force immediate DOM update
      if (targetTheme === 'dark') {
        document.documentElement.classList.add('dark');
        document.body.style.backgroundColor = '#030712';
        document.body.style.color = '#f3f4f6';
      } else {
        document.documentElement.classList.remove('dark');
        document.body.style.backgroundColor = '#ffffff';
        document.body.style.color = '#111827';
      }
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center cursor-pointer hover:scale-110"
        aria-label="Open theme customizer"
      >
        <Palette className="w-5 h-5" />
      </button>

      {/* Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* Panel */}
          <div className="relative bg-white dark:bg-gray-900 rounded-t-2xl sm:rounded-2xl w-full sm:max-w-sm p-6 shadow-2xl z-10 border border-gray-200 dark:border-gray-700">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Palette className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  {t('theme.title')}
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

            {/* Mode Toggle */}
            <div className="mb-6">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 block">
                {t('theme.mode')}
              </label>
              <div className="flex gap-3">
                <button
                  onClick={() => handleToggleTheme('light')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 text-sm font-semibold transition-all cursor-pointer ${
                    theme === 'light'
                      ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-md'
                      : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300'
                  }`}
                >
                  <Sun className="w-4 h-4" />
                  {t('theme.light')}
                </button>
                <button
                  onClick={() => handleToggleTheme('dark')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 text-sm font-semibold transition-all cursor-pointer ${
                    theme === 'dark'
                      ? 'border-blue-500 bg-blue-950/50 text-blue-300 shadow-md'
                      : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300'
                  }`}
                >
                  <Moon className="w-4 h-4" />
                  {t('theme.dark')}
                </button>
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 block">
                {t('theme.color')}
              </label>
              <div className="flex gap-3 justify-center">
                {colors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setThemeColor(color.id)}
                    className="relative w-10 h-10 rounded-full transition-all cursor-pointer hover:scale-110"
                    style={{ backgroundColor: color.hex }}
                    aria-label={`Select ${color.label} theme`}
                    title={color.label}
                  >
                    {themeColor === color.id && (
                      <div className="absolute inset-0 rounded-full border-3 border-white dark:border-gray-300 shadow-lg" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Current Status */}
            <div className="mt-6 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                Current: <span className="font-bold text-gray-900 dark:text-white capitalize">{theme}</span> mode
                with <span className="font-bold capitalize" style={{ color: colors.find(c => c.id === themeColor)?.hex }}>{themeColor}</span> accent
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ThemeCustomizer;