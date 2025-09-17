import { useCallback, useEffect, useState } from 'react';

export type Appearance = 'light' | 'dark' | 'system';

const prefersDark = () => {
    if (typeof window === 'undefined') {
        return false;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

const setCookie = (name: string, value: string, days = 365) => {
    if (typeof document === 'undefined') {
        return;
    }

    const maxAge = days * 24 * 60 * 60;
    document.cookie = `${name}=${value};path=/;max-age=${maxAge};SameSite=Lax`;
};

const getCookieName = () => {
    // Check if user is admin by looking at the current URL
    const isAdmin = window.location.pathname.startsWith('/admin') || 
                   window.location.pathname.startsWith('/dashboard') ||
                   window.location.pathname.startsWith('/manage-booking') ||
                   window.location.pathname.startsWith('/setting-booking') ||
                   window.location.pathname.startsWith('/settings');
    
    return isAdmin ? 'admin_appearance' : 'user_appearance';
};

const applyTheme = (appearance: Appearance) => {
    // Disable following system theme; only explicit 'dark' enables dark
    const isDark = appearance === 'dark';

    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
};

const mediaQuery = () => {
    if (typeof window === 'undefined') {
        return null;
    }

    return window.matchMedia('(prefers-color-scheme: dark)');
};

const handleSystemThemeChange = () => {
    const cookieName = getCookieName();
    const currentAppearance = localStorage.getItem(cookieName) as Appearance;
    applyTheme(currentAppearance || 'system');
};

export function initializeTheme() {
    const cookieName = getCookieName();
    
    // Clear old appearance cookie if it exists
    if (cookieName === 'user_appearance') {
        localStorage.removeItem('admin_appearance');
        document.cookie = 'admin_appearance=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    } else if (cookieName === 'admin_appearance') {
        localStorage.removeItem('user_appearance');
        document.cookie = 'user_appearance=; path=/; expires=Thu, 01 Jan 1970 00:00:00';
    }
    
    const savedAppearance = (localStorage.getItem(cookieName) as Appearance) || 'light';

    applyTheme(savedAppearance);

    // Add the event listener for system theme changes...
    mediaQuery()?.addEventListener('change', handleSystemThemeChange);
}

export function useAppearance() {
    const [appearance, setAppearance] = useState<Appearance>('system');

    const updateAppearance = useCallback((mode: Appearance) => {
        setAppearance(mode);

        const cookieName = getCookieName();
        
        // Store in localStorage for client-side persistence...
        localStorage.setItem(cookieName, mode);

        // Store in cookie for SSR...
        setCookie(cookieName, mode);

        applyTheme(mode);
    }, []);

    useEffect(() => {
        const cookieName = getCookieName();
        
        // Force clear all appearance cookies and localStorage on first load
        if (!localStorage.getItem('appearance_initialized')) {
            localStorage.removeItem('appearance');
            localStorage.removeItem('admin_appearance');
            localStorage.removeItem('user_appearance');
            document.cookie = 'appearance=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
            document.cookie = 'admin_appearance=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
            document.cookie = 'user_appearance=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
            localStorage.setItem('appearance_initialized', 'true');
        }
        
        const savedAppearance = localStorage.getItem(cookieName) as Appearance | null;
        updateAppearance(savedAppearance || 'light');

        return () => mediaQuery()?.removeEventListener('change', handleSystemThemeChange);
    }, [updateAppearance]);

    return { appearance, updateAppearance } as const;
}
