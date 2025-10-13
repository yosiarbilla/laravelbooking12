import React from 'react';
import { type ReactNode } from 'react';
import { type SharedData } from '@/types';
import NavbarNew from '@/components/navbar-new';
import SiteFooter from '@/components/site-footer-simple';

interface PublicLayoutProps {
    children: ReactNode;
    auth?: SharedData['auth'];
    title?: string;
}

export default function PublicLayout({ children, auth, title }: PublicLayoutProps) {
    return (
        <div className="min-h-screen bg-[var(--bg-page)] overflow-x-hidden flex flex-col" style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}>
            {/* Navbar */}
            <NavbarNew auth={auth} />
            
            {/* Main Content */}
            <main className="flex-1">
                {children}
            </main>
            
            {/* Footer */}
            <SiteFooter />
        </div>
    );
}
