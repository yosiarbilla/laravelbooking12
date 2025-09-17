import React from 'react';
import { Link } from '@inertiajs/react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface BreadcrumbBarProps {
    breadcrumbs?: BreadcrumbItem[];
}

export default function BreadcrumbBar({ breadcrumbs = [] }: BreadcrumbBarProps) {
    const defaultBreadcrumbs: BreadcrumbItem[] = [
        { label: 'Home', href: '/' },
        { label: 'Reservation' }
    ];

    const breadcrumbItems = breadcrumbs.length > 0 ? breadcrumbs : defaultBreadcrumbs;

    return (
        <div className="w-full bg-[var(--brand-yellow)]">
            <div className="mx-auto max-w-[1280px] px-4 lg:px-8 h-12 flex items-center gap-3 text-[13px]">
                {breadcrumbItems.map((item, index) => (
                    <React.Fragment key={index}>
                        {index > 0 && (
                            <ChevronRight className="w-4 h-4 text-[var(--ink-dark)]/60" />
                        )}
                        
                        {index === 0 && (
                            <Home className="w-4 h-4 text-[var(--ink-dark)]" />
                        )}
                        
                        {item.href && index < breadcrumbItems.length - 1 ? (
                            <Link
                                href={item.href}
                                className="text-[var(--ink-dark)]/80 hover:text-[var(--ink-dark)] transition-colors"
                            >
                                {item.label}
                            </Link>
                        ) : (
                            <span className={`${
                                index === breadcrumbItems.length - 1 
                                    ? 'text-[var(--ink-dark)] font-medium' 
                                    : 'text-[var(--ink-dark)]/80'
                            }`}>
                                {item.label}
                            </span>
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
}
