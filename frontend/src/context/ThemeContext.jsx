import { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [themeMode, setThemeMode] = useState(() => {
    try {
      return localStorage.getItem('learnx_theme_mode') || 'light';
    } catch {
      return 'light';
    }
  });

  const [highContrast, setHighContrast] = useState(() => {
    try {
      return localStorage.getItem('learnx_high_contrast') === 'true';
    } catch {
      return false;
    }
  });

  const [textSize, setTextSize] = useState(() => {
    try {
      return localStorage.getItem('learnx_text_size') || 'Standard';
    } catch {
      return 'Standard';
    }
  });

  const [reducedMotion, setReducedMotion] = useState(() => {
    try {
      return localStorage.getItem('learnx_reduced_motion') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    let effectiveTheme = themeMode;
    if (themeMode === 'system') {
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      effectiveTheme = prefersDark ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', effectiveTheme);
    localStorage.setItem('learnx_theme_mode', themeMode);
  }, [themeMode]);

  useEffect(() => {
    if (highContrast) {
      document.documentElement.setAttribute('data-contrast', 'high');
    } else {
      document.documentElement.removeAttribute('data-contrast');
    }
    localStorage.setItem('learnx_high_contrast', String(highContrast));
  }, [highContrast]);

  useEffect(() => {
    if (textSize === 'Larger') {
      document.documentElement.setAttribute('data-text-size', 'larger');
    } else {
      document.documentElement.removeAttribute('data-text-size');
    }
    localStorage.setItem('learnx_text_size', textSize);
  }, [textSize]);

  useEffect(() => {
    if (reducedMotion) {
      document.documentElement.setAttribute('data-reduced-motion', 'true');
    } else {
      document.documentElement.removeAttribute('data-reduced-motion');
    }
    localStorage.setItem('learnx_reduced_motion', String(reducedMotion));
  }, [reducedMotion]);

  const toggleTheme = () => {
    setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider
      value={{
        theme: themeMode,
        themeMode,
        setThemeMode,
        toggleTheme,
        highContrast,
        setHighContrast,
        textSize,
        setTextSize,
        reducedMotion,
        setReducedMotion,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
