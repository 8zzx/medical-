import React from 'react';

interface HeaderProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  language: 'ar' | 'en';
  toggleLanguage: () => void;
}

const Header: React.FC<HeaderProps> = ({ isDarkMode, toggleDarkMode, language, toggleLanguage }) => {
  return (
    <header className="bg-white/80 dark:bg-gray-800/80 shadow-md backdrop-blur-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <i className="fa-solid fa-stethoscope text-teal-600 dark:text-teal-500 text-3xl"></i>
          <span className="text-xl font-bold text-gray-800 dark:text-gray-100">
            {language === 'ar' ? 'دليل الأجهزة الطبية' : 'Medical Devices Guide'}
          </span>
        </div>
        <div className="flex items-center gap-2">
           <button
            onClick={toggleLanguage}
            className="w-10 h-10 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label={language === 'ar' ? "Switch to English" : "التحويل إلى العربية"}
          >
            <i className="fa-solid fa-language text-lg"></i>
          </button>
           <button
            onClick={toggleDarkMode}
            className="w-10 h-10 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDarkMode ? (
              <i className="fa-solid fa-sun text-yellow-400 text-lg"></i>
            ) : (
              <i className="fa-solid fa-moon text-indigo-500 text-lg"></i>
            )}
          </button>
          <div className="text-sm text-gray-500 dark:text-gray-400 hidden sm:block">
             {language === 'ar' ? 'النسخة التجريبية' : 'Beta Version'}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;