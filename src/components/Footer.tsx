import React from 'react';
import { Layers } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Footer: React.FC = () => {
  const { t } = useTranslation();

  const footerLinks = {
    [t('footer.product')]: ['Features', 'Pricing', 'Integrations', 'Changelog', 'Documentation'],
    [t('footer.company')]: ['About Us', 'Careers', 'Blog', 'Press Kit', 'Contact'],
    [t('footer.resources')]: ['Help Center', 'Community', 'Webinars', 'Guides', 'API Docs'],
    [t('footer.legal')]: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR', 'Security'],
  };

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-400 pt-16 pb-8 px-4 sm:px-6 lg:px-8" role="contentinfo">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Layers className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">TEYZIX Pro</span>
            </div>
            <p className="text-sm leading-relaxed">{t('footer.tagline')}</p>
          </div>
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold text-sm mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm hover:text-white transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm">© {new Date().getFullYear()} TEYZIX Pro. {t('footer.rights')}</p>
          <p className="text-sm">
            {t('footer.builtFor')} <span className="text-blue-400 font-medium">TEYZIX CORE</span> {t('footer.internship')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;