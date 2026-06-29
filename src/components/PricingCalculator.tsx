import React, { useState, useMemo } from 'react';
import { Calculator, Users, HardDrive, Workflow } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const PricingCalculator: React.FC = () => {
  const { t } = useTranslation();
  const [teamMembers, setTeamMembers] = useState<number>(5);
  const [storage, setStorage] = useState<number>(50);
  const [workflows, setWorkflows] = useState<number>(10);

  const estimatedCost = useMemo(() => {
    const baseCost = 10;
    const perMemberCost = teamMembers * 5;
    const storageCost = Math.ceil(storage / 10) * 2;
    const workflowCost = Math.ceil(workflows / 5) * 3;
    return baseCost + perMemberCost + storageCost + workflowCost;
  }, [teamMembers, storage, workflows]);

  const recommendedPlan = useMemo(() => {
    if (teamMembers <= 5 && storage <= 10 && workflows <= 5) return 'Basic';
    if (teamMembers <= 25 && storage <= 100) return 'Pro';
    return 'Enterprise';
  }, [teamMembers, storage, workflows]);

  return (
    <div className="mt-12 max-w-2xl mx-auto p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl">
      <div className="flex items-center gap-2 mb-1">
        <Calculator className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
          {t('pricing.calculator')}
        </h3>
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
        {t('pricing.calculatorDesc')}
      </p>

      <div className="space-y-6">
        {/* Team Members Slider */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {t('pricing.teamMembers')}
              </span>
            </div>
            <span className="text-sm font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 px-2 py-0.5 rounded-md">
              {teamMembers}
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="200"
            value={teamMembers}
            onChange={(e) => setTeamMembers(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
            aria-label="Team members"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>1</span>
            <span>200</span>
          </div>
        </div>

        {/* Storage Slider */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {t('pricing.storage')}
              </span>
            </div>
            <span className="text-sm font-bold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/50 px-2 py-0.5 rounded-md">
              {storage} GB
            </span>
          </div>
          <input
            type="range"
            min="5"
            max="1000"
            step="5"
            value={storage}
            onChange={(e) => setStorage(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-600"
            aria-label="Storage"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>5 GB</span>
            <span>1 TB</span>
          </div>
        </div>

        {/* Workflows Slider */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Workflow className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {t('pricing.workflows')}
              </span>
            </div>
            <span className="text-sm font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/50 px-2 py-0.5 rounded-md">
              {workflows}
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="100"
            value={workflows}
            onChange={(e) => setWorkflows(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-green-600"
            aria-label="Workflows"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>1</span>
            <span>100</span>
          </div>
        </div>

        {/* Result */}
        <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 rounded-xl border border-blue-200 dark:border-blue-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t('pricing.estimatedCost')}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                Recommended: <span className="font-bold text-blue-600 dark:text-blue-400">{recommendedPlan}</span>
              </p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-extrabold text-gray-900 dark:text-white">${estimatedCost}</span>
              <span className="text-sm text-gray-500 dark:text-gray-400">/mo</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingCalculator;