import React, { useState } from 'react';
import {
  User,
  Mail,
  Building,
  CreditCard,
  Edit3,
  Save,
  X,
  Shield,
  Bell,
  Key,
  CheckCircle,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { pricingData } from '../data/mockData';

interface ProfileForm {
  fullName: string;
  email: string;
  companyName: string;
  workspaceUrl: string;
  teamSize: string;
}

const UserProfile: React.FC = () => {
  const { onboardingData, updatePersonalInfo, updateWorkspaceInfo } = useAppStore();
  const { fullName, email } = onboardingData.personalInfo;
  const { companyName, workspaceUrl, teamSize } = onboardingData.workspaceInfo;
  const { selectedPlan, billingCycle } = onboardingData.planSelection;

  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [saved, setSaved] = useState<boolean>(false);
  const [form, setForm] = useState<ProfileForm>({
    fullName,
    email,
    companyName,
    workspaceUrl,
    teamSize,
  });

  const selectedPlanData = pricingData.find((p) => p.id === selectedPlan);

  const initials = fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const handleSave = (): void => {
    updatePersonalInfo({
      fullName: form.fullName,
      email: form.email,
    });
    updateWorkspaceInfo({
      companyName: form.companyName,
      workspaceUrl: form.workspaceUrl,
      teamSize: form.teamSize,
    });
    setIsEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleCancel = (): void => {
    setForm({ fullName, email, companyName, workspaceUrl, teamSize });
    setIsEditing(false);
  };

  const planColors: Record<string, string> = {
    basic: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300',
    pro: 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300',
    enterprise: 'bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300',
  };

  return (
    <div className="space-y-6">
      {/* Profile Header Card */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden">
        {/* Banner */}
        <div className="h-24 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600" />

        {/* Avatar + Info */}
        <div className="px-6 pb-6">
          <div className="flex items-end justify-between -mt-10 mb-4">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl border-4 border-white dark:border-gray-900 flex items-center justify-center text-white text-2xl font-extrabold shadow-lg">
              {initials}
            </div>
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all cursor-pointer"
              >
                <Edit3 className="w-4 h-4" />
                Edit Profile
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={handleCancel}
                  className="flex items-center gap-1.5 px-3 py-2 border border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-400 text-sm font-medium rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="flex items-center gap-1.5 px-3 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 transition-all cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Save
                </button>
              </div>
            )}
          </div>

          {/* Saved Success */}
          {saved && (
            <div className="flex items-center gap-2 mb-4 p-3 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-xl">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="text-sm text-green-700 dark:text-green-400 font-medium">
                Profile updated successfully!
              </span>
            </div>
          )}

          {!isEditing ? (
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">{fullName}</h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{email}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full capitalize ${planColors[selectedPlan]}`}>
                  {selectedPlan} Plan
                </span>
                <span className="text-xs text-gray-400 capitalize">• {billingCycle} billing</span>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                    className="w-full px-3 py-2.5 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    className="w-full px-3 py-2.5 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Workspace Info */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Building className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          Workspace Information
        </h3>
        <div className="space-y-4">
          {isEditing ? (
            <>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
                  Company Name
                </label>
                <input
                  type="text"
                  value={form.companyName}
                  onChange={(e) => setForm((p) => ({ ...p, companyName: e.target.value }))}
                  className="w-full px-3 py-2.5 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
                  Workspace URL
                </label>
                <div className="flex items-center border border-gray-300 dark:border-gray-700 rounded-xl overflow-hidden">
                  <span className="px-3 py-2.5 bg-gray-50 dark:bg-gray-800 text-gray-500 text-xs border-r border-gray-300 dark:border-gray-700 whitespace-nowrap">
                    teyzixpro.com/
                  </span>
                  <input
                    type="text"
                    value={form.workspaceUrl}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        workspaceUrl: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''),
                      }))
                    }
                    className="flex-1 px-3 py-2.5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none"
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              {[
                { icon: Building, label: 'Company', value: companyName },
                { icon: Mail, label: 'Email', value: email },
                { icon: User, label: 'Team Size', value: teamSize || 'Not specified' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{item.label}</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>
      </div>

      {/* Subscription Info */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <CreditCard className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          Subscription
        </h3>
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 rounded-xl border border-blue-200 dark:border-blue-800">
          <div>
            <p className="font-bold text-gray-900 dark:text-white capitalize">
              {selectedPlan} Plan
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">
              {billingCycle} billing •{' '}
              ${billingCycle === 'annual'
                ? selectedPlanData?.annualPrice
                : selectedPlanData?.monthlyPrice}
              /mo
            </p>
          </div>
          <span className={`px-3 py-1 text-xs font-bold rounded-full capitalize ${planColors[selectedPlan]}`}>
            Active
          </span>
        </div>

        {/* Features */}
        <div className="mt-4 space-y-2">
          {selectedPlanData?.features.slice(0, 4).map((feature) => (
            <div key={feature} className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
              <span className="text-gray-600 dark:text-gray-400">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Security Settings */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          Security & Notifications
        </h3>
        <div className="space-y-3">
          {[
            {
              icon: Key,
              label: 'Two-Factor Authentication',
              sub: 'Add an extra layer of security',
              badge: 'Recommended',
              badgeColor: 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-400',
            },
            {
              icon: Bell,
              label: 'Email Notifications',
              sub: 'Receive updates and alerts',
              badge: 'Enabled',
              badgeColor: 'bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-400',
            },
            {
              icon: Shield,
              label: 'Login Alerts',
              sub: 'Get notified of new logins',
              badge: 'Enabled',
              badgeColor: 'bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-400',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-xl transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                    <Icon className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.label}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{item.sub}</p>
                  </div>
                </div>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${item.badgeColor}`}>
                  {item.badge}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;