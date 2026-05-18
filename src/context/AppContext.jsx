import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // Theme state (dark/light)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('imantech_theme');
    return saved || 'dark';
  });

  // Language state
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('imantech_language');
    return saved || 'uz';
  });

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('imantech_theme', theme);
  }, [theme]);

  // Apply language to document
  useEffect(() => {
    document.documentElement.setAttribute('lang', language);
    localStorage.setItem('imantech_language', language);
  }, [language]);

  // Toggle theme
  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Set theme
  const changeTheme = (newTheme) => {
    setTheme(newTheme);
  };

  // Set language
  const changeLanguage = (newLang) => {
    setLanguage(newLang);
  };

  const value = {
    theme,
    language,
    toggleTheme,
    changeTheme,
    changeLanguage,
    isDark: theme === 'dark'
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;