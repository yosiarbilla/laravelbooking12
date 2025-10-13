import React from 'react';
import { ChevronDown } from 'lucide-react';

interface FilterRowProps {
    filters: Array<{
        id: string;
        label: string;
        value: string;
        options?: Array<{
            value: string;
            label: string;
        }>;
    }>;
    onFilterChange?: (filterId: string, value: string) => void;
}

export default function FilterRow({ filters, onFilterChange }: FilterRowProps) {
    return (
        <div className="w-full bg-white">
            <div className="mx-auto max-w-[1280px] px-4 lg:px-8 py-3 flex items-center gap-3">
                {filters.map((filter) => (
                    <div key={filter.id} className="inline-flex items-center gap-2 px-3 py-2 rounded-[12px] border border-[var(--brand-yellow)] bg-[rgba(255,210,0,0.15)] text-[15px] font-medium">
                        <span>{filter.label}: {filter.value}</span>
                        <ChevronDown className="w-3 h-3 text-[var(--ink-base)]" />
                    </div>
                ))}
            </div>
        </div>
    );
}