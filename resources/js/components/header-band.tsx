import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { router } from '@inertiajs/react';

interface HeaderBandProps {
    title: string;
    onBack?: () => void;
}

export default function HeaderBand({ title, onBack }: HeaderBandProps) {
    const handleBack = () => {
        if (onBack) {
            onBack();
        } else {
            router.visit('/');
        }
    };

    return (
        <div className="w-full bg-[var(--ink-dark)] text-white">
            <div className="mx-auto max-w-[1280px] px-4 lg:px-8 h-16 flex items-center gap-3">
                <h1 className="ml-2 text-lg font-semibold">{title}</h1>
            </div>
        </div>
    );
}