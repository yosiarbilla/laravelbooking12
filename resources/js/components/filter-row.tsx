import React from 'react';
import { X } from 'lucide-react';

interface Filter {
    id: string;
    label: string;
}

interface FilterRowProps {
    filters: Filter[];
    onRemoveFilter?: (filterId: string) => void;
}

export default function FilterRow({ filters, onRemoveFilter }: FilterRowProps) {
    return (
        <div className="w-full bg-white">
            <div className="mx-auto max-w-[1280px] px-4 lg:px-8 py-3 flex items-center gap-3">
                {filters.map((filter) => (
                    <div key={filter.id} className="inline-flex items-center gap-2 px-3 py-2 rounded-[12px] border border-[var(--brand-yellow)] bg-[rgba(255,210,0,0.15)] text-[15px] font-medium">
                        <span className="text-[var(--ink-base)]">
                            {filter.label}
                        </span>
                        {onRemoveFilter && (
                            <button
                                onClick={() => onRemoveFilter(filter.id)}
                                className="w-3 h-3 text-[var(--ink-base)] hover:text-red-500 transition-colors"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
