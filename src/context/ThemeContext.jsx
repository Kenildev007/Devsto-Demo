import React, { createContext, useContext, useState } from 'react';
import { useColorScheme } from 'react-native';

const lightColors = {
    background: '#F5F5F7',
    surface: '#FFFFFF',
    card: '#FFFFFF',
    text: '#1A1A2E',
    textSecondary: '#6B7280',
    accent: '#6C63FF',
    accentLight: '#E8E6FF',
    discount: '#FF3B5C',
    border: '#E5E7EB',
    shadow: '#00000015',
    statusBar: 'dark-content',
};

const darkColors = {
    background: '#0F0F1A',
    surface: '#1A1A2E',
    card: '#1F1F35',
    text: '#F0F0F5',
    textSecondary: '#9CA3AF',
    accent: '#7C73FF',
    accentLight: '#2A2750',
    discount: '#FF4D6A',
    border: '#2D2D45',
    shadow: '#00000040',
    statusBar: 'light-content',
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const systemScheme = useColorScheme();
    const [isDark, setIsDark] = useState(systemScheme === 'dark');

    const toggleTheme = () => setIsDark(prev => !prev);

    const colors = isDark ? darkColors : lightColors;

    return (
        <ThemeContext.Provider value={{ isDark, toggleTheme, colors }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};
