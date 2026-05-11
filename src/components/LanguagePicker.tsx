import React, { useState, useEffect, useRef } from 'react';
import { Globe, ChevronDown } from 'lucide-react';

interface LanguagePickerProps {
    currentLang: string;
    languages: Record<string, string>;
}

export default function LanguagePicker({ currentLang, languages }: LanguagePickerProps) {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsOpen(false);
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, []);

    return (
        <div className="relative" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 text-sm font-medium text-black dark:text-white hover:opacity-80 transition-colors cursor-pointer select-none"
            >
                <Globe className="w-[18px] h-[18px]" />
                <span className="text-sm font-medium">{languages[currentLang] || currentLang}</span>
                <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>

            {isOpen && (
                <div className="absolute top-full right-0 mt-3 w-44 p-2 rounded-2xl bg-gray-50/95 dark:bg-[#0B0F14]/90 border border-black/5 dark:border-white/10 backdrop-blur-md shadow-2xl z-50 animate-in fade-in zoom-in duration-200">
                    {Object.entries(languages).map(([code, label], idx, arr) => (
                        <React.Fragment key={code}>
                            <a
                                href={code === 'en' ? '/' : `/${code}/`}
                                className={`flex items-center justify-between px-4 py-3 text-sm rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer ${
                                    currentLang === code
                                        ? 'bg-black/5 dark:bg-white/10 text-black dark:text-white font-semibold'
                                        : 'text-gray-700 dark:text-white/80'
                                }`}
                            >
                                <span>{label}</span>
                            </a>
                            {idx < arr.length - 1 && (
                                <div className="my-1 h-px bg-black/5 dark:bg-white/10"></div>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            )}
        </div>
    );
}
