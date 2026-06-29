import { create } from 'zustand';

// ============ TYPE DEFINITIONS ============

type AppView = 'landing' | 'onboarding' | 'login' | 'dashboard';
type OnboardingStep = 1 | 2 | 3 | 4;
type ThemeMode = 'light' | 'dark';
type ThemeColor = 'blue' | 'purple' | 'green' | 'red' | 'orange';
type PlanType = 'basic' | 'pro' | 'enterprise';
type BillingCycle = 'monthly' | 'annual';

interface PersonalInfo {
  fullName: string;
  email: string;
  password: string;
}

interface WorkspaceInfo {
  companyName: string;
  workspaceUrl: string;
  teamSize: string;
}

interface PlanSelection {
  selectedPlan: PlanType;
  billingCycle: BillingCycle;
  confirmed: boolean;
}

interface OnboardingData {
  personalInfo: PersonalInfo;
  workspaceInfo: WorkspaceInfo;
  planSelection: PlanSelection;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  password?: string;
  companyName?: string;
  workspaceUrl?: string;
  teamSize?: string;
  confirmed?: string;
  login?: string;
}

interface SavedUser {
  personalInfo: PersonalInfo;
  workspaceInfo: WorkspaceInfo;
  planSelection: PlanSelection;
}

interface AccessibilitySettings {
  highContrast: boolean;
  largeText: boolean;
  reducedMotion: boolean;
  screenReaderMode: boolean;
}

interface AppState {
  // Navigation
  currentView: AppView;
  setCurrentView: (view: AppView) => void;

  // Onboarding Steps
  currentStep: OnboardingStep;
  setCurrentStep: (step: OnboardingStep) => void;
  nextStep: () => void;
  prevStep: () => void;

  // Theme
  theme: ThemeMode;
  themeColor: ThemeColor;
  toggleTheme: () => void;
  setThemeColor: (color: ThemeColor) => void;

  // Accessibility
  accessibility: AccessibilitySettings;
  toggleAccessibility: (key: keyof AccessibilitySettings) => void;

  // Onboarding Form Data
  onboardingData: OnboardingData;
  updatePersonalInfo: (data: Partial<PersonalInfo>) => void;
  updateWorkspaceInfo: (data: Partial<WorkspaceInfo>) => void;
  updatePlanSelection: (data: Partial<PlanSelection>) => void;

  // Form Errors
  formErrors: FormErrors;
  setFormErrors: (errors: FormErrors) => void;
  clearFormErrors: () => void;

  // Validation
  validateStep1: () => boolean;
  validateStep2: () => boolean;
  validateStep3: () => boolean;

  // Login
  loginEmail: string;
  loginPassword: string;
  setLoginEmail: (email: string) => void;
  setLoginPassword: (password: string) => void;
  attemptLogin: () => boolean;
  showLoginForm: () => void;

  // User persistence
  isLoggedIn: boolean;
  savedUsers: SavedUser[];

  // Actions
  startOnboarding: (plan?: PlanType) => void;
  goToDashboard: () => void;
  goToLanding: () => void;
  resetOnboarding: () => void;
  logout: () => void;
}

// ============ INITIAL DATA ============

const initialOnboardingData: OnboardingData = {
  personalInfo: { fullName: '', email: '', password: '' },
  workspaceInfo: { companyName: '', workspaceUrl: '', teamSize: '' },
  planSelection: { selectedPlan: 'pro', billingCycle: 'monthly', confirmed: false },
};

// ============ HELPERS ============

const getSavedTheme = (): ThemeMode => {
  const saved = localStorage.getItem('teyzix-theme');
  return (saved === 'dark' || saved === 'light') ? saved : 'light';
};

const getSavedThemeColor = (): ThemeColor => {
  const saved = localStorage.getItem('teyzix-theme-color');
  if (['blue', 'purple', 'green', 'red', 'orange'].includes(saved || '')) {
    return saved as ThemeColor;
  }
  return 'blue';
};

const getSavedUsers = (): SavedUser[] => {
  try {
    const saved = localStorage.getItem('teyzix-users');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const getLoggedInUser = (): { isLoggedIn: boolean; data: OnboardingData } => {
  try {
    const saved = localStorage.getItem('teyzix-current-user');
    if (saved) {
      const data = JSON.parse(saved);
      return { isLoggedIn: true, data };
    }
  } catch { /* empty */ }
  return { isLoggedIn: false, data: initialOnboardingData };
};

const getSavedAccessibility = (): AccessibilitySettings => {
  try {
    const saved = localStorage.getItem('teyzix-accessibility');
    if (saved) return JSON.parse(saved);
  } catch { /* empty */ }
  return { highContrast: false, largeText: false, reducedMotion: false, screenReaderMode: false };
};

const loggedInState = getLoggedInUser();

// ============ ZUSTAND STORE ============

export const useAppStore = create<AppState>((set, get) => ({
  // Navigation
  currentView: loggedInState.isLoggedIn ? 'dashboard' : 'landing',
  setCurrentView: (view) => set({ currentView: view }),

  // Steps
  currentStep: 1,
  setCurrentStep: (step) => set({ currentStep: step }),
  nextStep: () => {
    const { currentStep } = get();
    if (currentStep < 4) set({ currentStep: (currentStep + 1) as OnboardingStep });
  },
  prevStep: () => {
    const { currentStep } = get();
    if (currentStep > 1) set({ currentStep: (currentStep - 1) as OnboardingStep });
  },

  // Theme
  theme: getSavedTheme(),
  themeColor: getSavedThemeColor(),

 toggleTheme: () => {
  const currentTheme = get().theme;
  const newTheme: ThemeMode = currentTheme === 'light' ? 'dark' : 'light';

  // Save to localStorage
  localStorage.setItem('teyzix-theme', newTheme);

  // Apply to DOM immediately
  if (newTheme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }

  set({ theme: newTheme });
},

  setThemeColor: (color: ThemeColor) => {
    localStorage.setItem('teyzix-theme-color', color);
    document.documentElement.setAttribute('data-theme', color);
    set({ themeColor: color });
  },

  // Accessibility
  accessibility: getSavedAccessibility(),

  toggleAccessibility: (key: keyof AccessibilitySettings) => {
    const current = get().accessibility;
    const updated = { ...current, [key]: !current[key] };
    localStorage.setItem('teyzix-accessibility', JSON.stringify(updated));

    // Apply to DOM
    if (key === 'highContrast') {
      document.documentElement.setAttribute('data-high-contrast', String(updated.highContrast));
    }
    if (key === 'largeText') {
      document.documentElement.setAttribute('data-large-text', String(updated.largeText));
    }
    if (key === 'reducedMotion') {
      if (updated.reducedMotion) {
        document.documentElement.style.setProperty('--transition-speed', '0ms');
      } else {
        document.documentElement.style.removeProperty('--transition-speed');
      }
    }

    set({ accessibility: updated });
  },

  // Onboarding Data
  onboardingData: loggedInState.isLoggedIn ? loggedInState.data : initialOnboardingData,

  updatePersonalInfo: (data) => {
    const { onboardingData } = get();
    set({
      onboardingData: {
        ...onboardingData,
        personalInfo: { ...onboardingData.personalInfo, ...data },
      },
    });
  },

  updateWorkspaceInfo: (data) => {
    const { onboardingData } = get();
    set({
      onboardingData: {
        ...onboardingData,
        workspaceInfo: { ...onboardingData.workspaceInfo, ...data },
      },
    });
  },

  updatePlanSelection: (data) => {
    const { onboardingData } = get();
    set({
      onboardingData: {
        ...onboardingData,
        planSelection: { ...onboardingData.planSelection, ...data },
      },
    });
  },

  // Errors
  formErrors: {},
  setFormErrors: (errors) => set({ formErrors: errors }),
  clearFormErrors: () => set({ formErrors: {} }),

  // Validation
  validateStep1: (): boolean => {
    const { fullName, email, password } = get().onboardingData.personalInfo;
    const errors: FormErrors = {};

    if (!fullName.trim()) errors.fullName = 'Full name is required';
    else if (fullName.trim().length < 2) errors.fullName = 'Name must be at least 2 characters';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) errors.email = 'Email is required';
    else if (!emailRegex.test(email)) errors.email = 'Please enter a valid email';

    // Check if email already exists
    const existingUsers = getSavedUsers();
    if (existingUsers.some((u) => u.personalInfo.email === email.trim())) {
      errors.email = 'This email is already registered. Please login instead.';
    }

    if (!password) errors.password = 'Password is required';
    else if (password.length < 8) errors.password = 'Password must be at least 8 characters';
    else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password))
      errors.password = 'Must contain uppercase, lowercase & number';

    set({ formErrors: errors });
    return Object.keys(errors).length === 0;
  },

  validateStep2: (): boolean => {
    const { companyName, workspaceUrl, teamSize } = get().onboardingData.workspaceInfo;
    const errors: FormErrors = {};

    if (!companyName.trim()) errors.companyName = 'Company name is required';
    else if (companyName.trim().length < 2) errors.companyName = 'Must be at least 2 characters';

    if (!workspaceUrl.trim()) errors.workspaceUrl = 'Workspace URL is required';
    else if (!/^[a-z0-9-]+$/.test(workspaceUrl)) errors.workspaceUrl = 'Only lowercase, numbers, hyphens';
    else if (workspaceUrl.length < 3) errors.workspaceUrl = 'Must be at least 3 characters';

    if (!teamSize) errors.teamSize = 'Please select your team size';

    set({ formErrors: errors });
    return Object.keys(errors).length === 0;
  },

  validateStep3: (): boolean => {
    const { confirmed } = get().onboardingData.planSelection;
    const errors: FormErrors = {};
    if (!confirmed) errors.confirmed = 'Please confirm your plan selection';
    set({ formErrors: errors });
    return Object.keys(errors).length === 0;
  },

  // Login
  loginEmail: '',
  loginPassword: '',
  setLoginEmail: (email) => set({ loginEmail: email }),
  setLoginPassword: (password) => set({ loginPassword: password }),

  attemptLogin: (): boolean => {
    const { loginEmail, loginPassword } = get();
    const users = getSavedUsers();
    const errors: FormErrors = {};

    if (!loginEmail.trim()) {
      errors.login = 'Email is required';
      set({ formErrors: errors });
      return false;
    }
    if (!loginPassword) {
      errors.login = 'Password is required';
      set({ formErrors: errors });
      return false;
    }

    const foundUser = users.find(
      (u) => u.personalInfo.email === loginEmail.trim() && u.personalInfo.password === loginPassword
    );

    if (foundUser) {
      const userData: OnboardingData = {
        personalInfo: foundUser.personalInfo,
        workspaceInfo: foundUser.workspaceInfo,
        planSelection: foundUser.planSelection,
      };
      localStorage.setItem('teyzix-current-user', JSON.stringify(userData));
      set({
        isLoggedIn: true,
        currentView: 'dashboard',
        onboardingData: userData,
        formErrors: {},
        loginEmail: '',
        loginPassword: '',
      });
      return true;
    } else {
      errors.login = 'Invalid email or password. Please try again.';
      set({ formErrors: errors });
      return false;
    }
  },

  showLoginForm: () => {
    set({ currentView: 'login', formErrors: {}, loginEmail: '', loginPassword: '' });
  },

  // Persistence
  isLoggedIn: loggedInState.isLoggedIn,
  savedUsers: getSavedUsers(),

  // Actions
  startOnboarding: (plan?: PlanType) => {
    set({
      currentView: 'onboarding',
      currentStep: 1,
      formErrors: {},
      onboardingData: {
        ...initialOnboardingData,
        planSelection: {
          ...initialOnboardingData.planSelection,
          selectedPlan: plan || 'pro',
        },
      },
    });
  },

  goToDashboard: () => {
    // Save user data to localStorage
    const { onboardingData } = get();
    const users = getSavedUsers();
    const existingIndex = users.findIndex(
      (u) => u.personalInfo.email === onboardingData.personalInfo.email
    );

    const userData: SavedUser = {
      personalInfo: onboardingData.personalInfo,
      workspaceInfo: onboardingData.workspaceInfo,
      planSelection: onboardingData.planSelection,
    };

    if (existingIndex >= 0) {
      users[existingIndex] = userData;
    } else {
      users.push(userData);
    }

    localStorage.setItem('teyzix-users', JSON.stringify(users));
    localStorage.setItem('teyzix-current-user', JSON.stringify(onboardingData));

    set({
      currentView: 'dashboard',
      isLoggedIn: true,
      savedUsers: users,
    });
  },

  goToLanding: () => {
    set({ currentView: 'landing', currentStep: 1, formErrors: {} });
  },

  logout: () => {
    localStorage.removeItem('teyzix-current-user');
    set({
      currentView: 'landing',
      currentStep: 1,
      isLoggedIn: false,
      onboardingData: initialOnboardingData,
      formErrors: {},
      loginEmail: '',
      loginPassword: '',
    });
  },

  resetOnboarding: () => {
    set({ currentStep: 1, onboardingData: initialOnboardingData, formErrors: {} });
  },
}));