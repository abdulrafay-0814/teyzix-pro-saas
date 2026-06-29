# TEYZIX Pro — SaaS Product Landing Page & Customer Onboarding Portal

> **Task ID:** FE-4 | **Domain:** Frontend Web Development  
> **Internship:** TEYZIX CORE — June Batch 2026  
> **Assigned:** 20th June 2026 | **Deadline:** 29th June 2026

---

## 🚀 Live Demo

[View Live Demo](https://your-deployment-link.vercel.app)

---

## 📋 Project Overview

A modern, fully responsive SaaS product website built with React + TypeScript + Tailwind CSS. 
It includes a professional landing page, multi-step customer onboarding portal, and an 
interactive frontend-only dashboard preview — all without any backend.

---

## ✨ Features

### Landing Page
- ✅ Hero section with animated CTA buttons
- ✅ Product features grid with Lucide icons
- ✅ Animated product showcase (Framer Motion)
- ✅ Customer testimonials with star ratings
- ✅ Interactive pricing plans (monthly/annual toggle)
- ✅ Accordion FAQ section
- ✅ Contact form with validation
- ✅ Professional multi-column footer

### Customer Onboarding Portal
- ✅ 3-step multi-step form
- ✅ Visual progress stepper
- ✅ Client-side form validation
- ✅ Success/confirmation page
- ✅ Plan selection & billing cycle toggle

### Dashboard Preview
- ✅ Dynamic welcome message (from onboarding data)
- ✅ 4 KPI analytics cards
- ✅ Interactive line/bar charts (Recharts)
- ✅ Recent activity logs table
- ✅ User profile section (editable)
- ✅ Sidebar navigation

### Bonus Features
- ✅ Dark / Light Mode (localStorage persisted)
- ✅ Theme Customizer (5 accent colors)
- ✅ Multi-language Support (English, Urdu, Arabic, Chinese)
- ✅ RTL support for Urdu & Arabic
- ✅ Interactive Pricing Calculator (3 sliders)
- ✅ Animated Product Showcase (Framer Motion)
- ✅ Advanced Accessibility Widget
- ✅ PWA Support (manifest + service worker)
- ✅ User login & session persistence

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 + Vite | Core Framework |
| TypeScript | Type Safety |
| Tailwind CSS v4 | Styling |
| Zustand | Global State Management |
| Recharts | Data Visualization |
| Framer Motion | Animations |
| Lucide React | Icons |
| i18next + react-i18next | Internationalization |

---

## 📁 Project Structure


src/
├── components/
│ ├── Navbar.tsx
│ ├── Hero.tsx
│ ├── Features.tsx
│ ├── ProductShowcase.tsx
│ ├── Testimonials.tsx
│ ├── Pricing.tsx
│ ├── PricingCalculator.tsx
│ ├── FAQ.tsx
│ ├── Contact.tsx
│ ├── Footer.tsx
│ ├── ThemeToggle.tsx
│ ├── ThemeCustomizer.tsx
│ ├── LanguageSwitcher.tsx
│ ├── AccessibilityWidget.tsx
│ ├── ProgressStepper.tsx
│ ├── StepOne.tsx
│ ├── StepTwo.tsx
│ ├── StepThree.tsx
│ ├── SuccessPage.tsx
│ ├── LoginForm.tsx
│ ├── DashboardCards.tsx
│ ├── DashboardChart.tsx
│ ├── ActivityLogs.tsx
│ └── UserProfile.tsx
├── pages/
│ ├── LandingPage.tsx
│ ├── OnboardingPortal.tsx
│ └── DashboardPreview.tsx
├── store/
│ └── useAppStore.ts
├── data/
│ └── mockData.ts
├── i18n/
│ └── index.ts
├── App.tsx
├── main.tsx
└── index.css


---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/teyzix-pro.git

# Navigate to project
cd teyzix-pro

# Install dependencies
npm install

# Start development server
npm run dev