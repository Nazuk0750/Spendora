import React, { createContext, useContext, useEffect, useState } from 'react';

// Create the theme context
const ThemeContext = createContext();

// Theme options for mood-based UI
export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  MOOD_HAPPY: 'mood-happy', // Bright, cheerful colors
  MOOD_CALM: 'mood-calm',   // Soft, peaceful colors
  MOOD_FOCUS: 'mood-focus', // Minimal, distraction-free
};

// Theme configurations
const themeConfigs = {
  [THEMES.LIGHT]: {
    name: 'Light',
    icon: '☀️',
    classes: '',
  },
  [THEMES.DARK]: {
    name: 'Dark',
    icon: '🌙',
    classes: 'dark',
  },
  [THEMES.MOOD_HAPPY]: {
    name: 'Happy',
    icon: '😊',
    classes: 'mood-happy',
  },
  [THEMES.MOOD_CALM]: {
    name: 'Calm',
    icon: '🧘',
    classes: 'mood-calm',
  },
  [THEMES.MOOD_FOCUS]: {
    name: 'Focus',
    icon: '🎯',
    classes: 'mood-focus',
  },
};

// Custom hook to use theme context
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Theme provider component
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(THEMES.LIGHT);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('expense-tracker-theme');
    if (savedTheme && Object.values(THEMES).includes(savedTheme)) {
      setTheme(savedTheme);
      setIsDarkMode(savedTheme === THEMES.DARK);
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const defaultTheme = prefersDark ? THEMES.DARK : THEMES.LIGHT;
      setTheme(defaultTheme);
      setIsDarkMode(prefersDark);
    }
  }, []);

  // Apply theme classes to document
  useEffect(() => {
    const root = document.documentElement;
    
    // Remove all theme classes
    Object.values(themeConfigs).forEach(config => {
      if (config.classes) {
        root.classList.remove(...config.classes.split(' ').filter(Boolean));
      }
    });

    // Add current theme classes
    const currentConfig = themeConfigs[theme];
    if (currentConfig.classes) {
      root.classList.add(...currentConfig.classes.split(' ').filter(Boolean));
    }

    // Save theme to localStorage
    localStorage.setItem('expense-tracker-theme', theme);
  }, [theme]);

  // Theme switching functions
  const toggleDarkMode = () => {
    const newTheme = isDarkMode ? THEMES.LIGHT : THEMES.DARK;
    setTheme(newTheme);
    setIsDarkMode(!isDarkMode);
  };

  const changeTheme = (newTheme) => {
    if (Object.values(THEMES).includes(newTheme)) {
      setTheme(newTheme);
      setIsDarkMode(newTheme === THEMES.DARK);
    }
  };

  const getCurrentThemeConfig = () => themeConfigs[theme];

  const value = {
    theme,
    isDarkMode,
    themes: THEMES,
    themeConfigs,
    toggleDarkMode,
    changeTheme,
    getCurrentThemeConfig,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};