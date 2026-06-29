import React, { useState } from 'react';
import {
  Layers,
  LogOut,
  LayoutDashboard,
  User,
  BarChart2,
  Menu,
  X,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from 'react-i18next';
import ThemeToggle from '../components/ThemeToggle';
import LanguageSwitcher from '../components/LanguageSwitcher';
import ThemeCustomizer from '../components/ThemeCustomizer';
import DashboardCards from '../components/DashboardCard';
import DashboardChart from '../components/DashboardChart';
import ActivityLogs from '../components/ActivityLogs';
import UserProfile from '../components/UserProfile';

type DashboardTab = 'overview' | 'profile';

const DashboardPreview: React.FC = () => {
  const { t } = useTranslation();
  const { onboardingData, logout } = useAppStore();
  const { fullName } = onboardingData.personalInfo;
  const { companyName } = onboardingData.workspaceInfo;

  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  const initials = fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const tabs = [
    { id: 'overview' as DashboardTab, label: 'Overview', icon: BarChart2 },
    { id: 'profile' as DashboardTab, label: 'My Profile', icon: User },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">
      {/* Top Navbar */}
      <nav
        className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 sm:px-6 lg:px-8 py-3 sticky top-0 z-30"
        role="navigation"
        aria-label="Dashboard navigation"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Left: Logo */}
          <div className="flex items-center gap-3">
            {/* Mobile sidebar toggle */}
            <button
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              className="sm:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
              aria-label="Toggle sidebar"
            >
              {mobileSidebarOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Layers className="w-4 h-4 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-sm font-bold text-gray-900 dark:text-white leading-none">
                  TEYZIX Pro
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">{companyName}</p>
              </div>
            </div>
          </div>

          {/* Right: Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher />
            <ThemeToggle />

            {/* User Info */}
            <button
              onClick={() => setActiveTab('profile')}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                {initials}
              </div>
              <span className="text-sm font-medium text-gray-900 dark:text-white max-w-[120px] truncate">
                {fullName}
              </span>
            </button>

            {/* Logout */}
            <button
              onClick={logout}
              className="p-2 rounded-lg text-gray-500 hover:bg-red-50 dark:hover:bg-red-950/30 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
              title={t('dashboard.logout')}
              aria-label={t('dashboard.logout')}
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Body */}
      <div className="flex flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
        {/* Sidebar */}
        <aside
          className={`
            fixed sm:relative inset-y-0 left-0 z-20 w-56 bg-white dark:bg-gray-900
            border-r border-gray-200 dark:border-gray-800 sm:border sm:rounded-2xl
            flex flex-col py-4 px-3 gap-1 transition-transform duration-300
            sm:translate-x-0 sm:h-fit sm:sticky sm:top-24
            ${mobileSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}
          `}
        >
          {/* Mobile overlay */}
          {mobileSidebarOpen && (
            <div
              className="fixed inset-0 bg-black/50 z-[-1] sm:hidden"
              onClick={() => setMobileSidebarOpen(false)}
            />
          )}

          {/* User Mini Card */}
          <div className="px-2 py-3 mb-2 border-b border-gray-100 dark:border-gray-800 sm:hidden">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                {initials}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white leading-none">
                  {fullName}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{companyName}</p>
              </div>
            </div>
          </div>

          {/* Nav Tabs */}
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setMobileSidebarOpen(false);
                }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer w-full text-left ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600 dark:text-blue-400' : ''}`} />
                {tab.label}
              </button>
            );
          })}

          {/* Sidebar Bottom */}
          <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-800">
            <button
              onClick={logout}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all cursor-pointer w-full"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          {activeTab === 'overview' ? (
            <>
              {/* Welcome */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-1">
                  <LayoutDashboard className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                    {t('dashboard.label')}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
                  {t('dashboard.welcomeBack')}, {fullName.split(' ')[0]}! 👋
                </h2>
                <p className="text-gray-500 dark:text-gray-400 mt-1">
                  {t('dashboard.overview')}
                </p>
              </div>

              {/* KPI Cards */}
              <div className="mb-6">
                <DashboardCards />
              </div>

              {/* Chart + Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <DashboardChart />
                </div>
                <div className="lg:col-span-1">
                  <ActivityLogs />
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Profile Header */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-1">
                  <User className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                    Profile
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
                  My Profile
                </h2>
                <p className="text-gray-500 dark:text-gray-400 mt-1">
                  Manage your account settings and preferences.
                </p>
              </div>

              {/* Profile Component */}
              <UserProfile />
            </>
          )}
        </main>
      </div>

      {/* Theme Customizer */}
      <ThemeCustomizer />
    </div>
  );
};

export default DashboardPreview;