import React from 'react';
import { ArrowRight } from 'lucide-react';

interface RouteBannerProps {
    from: string;
    to: string;
    date?: string;
    time?: string;
}

export default function RouteBanner({ from, to, date, time }: RouteBannerProps) {
    return (
        <div className="w-full bg-[var(--brand-yellow)]">
            <div className="mx-auto max-w-[1280px] px-4 lg:px-8 h-12 flex items-center justify-between text-[14px] font-medium">
                <div className="flex items-center gap-3">
                    <span className="text-[var(--ink-dark)]">{from}</span>
                    <ArrowRight className="w-5 h-5 text-[var(--ink-dark)]" />
                    <span className="text-[var(--ink-dark)]">{to}</span>
                </div>
                {(date || time) && (
                    <div className="text-[var(--ink-dark)]">
                        {date && <span>{date}</span>}
                        {date && time && <span className="mx-2">•</span>}
                        {time && <span>{time}</span>}
                    </div>
                )}
            </div>
        </div>
    );
}