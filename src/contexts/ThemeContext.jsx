import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const ThemeContext = createContext(undefined);

export const useTheme = () => {
    const context = useContext(ThemeContext);

    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }

    return context;
};

const THEMES = {
    LIGHT: 'light',
    DARK: 'dark',
    SYSTEM: 'system'
};

export const ThemeProvider = ({ children, defaultTheme = THEMES.SYSTEM }) => {
    const [storedTheme, setStoredTheme] = useLocalStorage('theme', defaultTheme);
    const [systemTheme, setSystemTheme] = useState('light');

    // Detect system theme preference
    useEffect(() => {
        if (typeof window === 'undefined') return;

        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        setSystemTheme(mediaQuery.matches ? 'dark' : 'light');

        const handleChange = (e) => {
            setSystemTheme(e.matches ? 'dark' : 'light');
        };

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    // Determine the actual theme to apply
    const actualTheme = storedTheme === THEMES.SYSTEM ? systemTheme : storedTheme;

    // Apply theme to document
    useEffect(() => {
        if (typeof window === 'undefined') return;

        document.documentElement.setAttribute('data-theme', actualTheme);
        document.documentElement.className = `theme-${actualTheme}`;
    }, [actualTheme]);

    const contextValue = useMemo(() => ({
        theme: storedTheme,
        actualTheme,
        setTheme: setStoredTheme,
        themes: THEMES,
        isDark: actualTheme === 'dark',
        isLight: actualTheme === 'light'
    }), [storedTheme, actualTheme, setStoredTheme]);

    return (
        <ThemeContext.Provider value={contextValue}>
            {children}
        </ThemeContext.Provider>
    );
};
