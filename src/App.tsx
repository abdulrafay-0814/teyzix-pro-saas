import { useEffect } from 'react';
import { useAppStore } from './store/useAppStore';
import LandingPage from './pages/LandingPage';
import OnboardingPortal from './pages/OnboardingPortal';
import DashboardPreview from './pages/DashboardPreview';
import LoginForm from './components/LoginForm';
import AccessibilityWidget from './components/AccessibilityWidget';
import './i18n';

const App: React.FC = () => {
  const { currentView, theme, themeColor, accessibility } = useAppStore();

  useEffect(() => {
    // Apply dark mode
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    // Apply theme color
    document.documentElement.setAttribute('data-theme', themeColor);
  }, [themeColor]);

  useEffect(() => {
    // Apply accessibility
    document.documentElement.setAttribute(
      'data-high-contrast',
      String(accessibility.highContrast)
    );
    document.documentElement.setAttribute(
      'data-large-text',
      String(accessibility.largeText)
    );
  }, [accessibility]);

  const renderView = (): React.ReactNode => {
    switch (currentView) {
      case 'landing':
        return <LandingPage />;
      case 'onboarding':
        return <OnboardingPortal />;
      case 'login':
        return <LoginForm />;
      case 'dashboard':
        return <DashboardPreview />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div id="main-content">
        {renderView()}
      </div>
      <AccessibilityWidget />
    </div>
  );
};

export default App;