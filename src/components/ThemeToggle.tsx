import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
    const [theme, setTheme] = useState<'light' | 'dark'>('light');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const isDark = document.documentElement.classList.contains('dark');
        setTheme(isDark ? 'dark' : 'light');
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);

        if (newTheme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    };

    // Pre-hydration placeholder to avoid layout shift
    if (!mounted) {
        return (
            <button className="flex items-center gap-2 text-sm font-medium text-black dark:text-white transition-colors cursor-pointer select-none">
                <Sun className="w-[18px] h-[18px] block dark:hidden" />
                <Moon className="w-[18px] h-[18px] hidden dark:block" />
            </button>
        );
    }

    return (
        <button
            onClick={toggleTheme}
            className="flex items-center gap-2 text-sm font-medium text-black dark:text-white hover:opacity-80 transition-colors cursor-pointer select-none"
        >
            {theme === 'dark' ? (
                <>
                    <Moon className="w-[18px] h-[18px]" />
                </>
            ) : (
                <>
                    <Sun className="w-[18px] h-[18px]" />
                </>
            )}
        </button>
    );
}
