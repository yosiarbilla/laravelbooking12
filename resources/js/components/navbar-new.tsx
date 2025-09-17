import React, { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { ChevronDown, Menu, X, User, Flag } from 'lucide-react';
import { type SharedData } from '@/types';

interface NavbarNewProps {
    auth?: SharedData['auth'];
}

export default function NavbarNew({ auth }: NavbarNewProps) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        router.post('/logout');
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <>
            {/* Desktop Navbar */}
            <nav className="hidden md:block bg-[#1E1E1E] text-white shadow-[0_2px_6px_rgba(0,0,0,0.25)]">
                <div className="max-w-[1280px] mx-auto px-8 flex items-center gap-8 h-[72px]">
                    {/* Logo - Left */}
                    <div className="flex items-center justify-center">
                        <img 
                            src="/logotr19.png" 
                            alt="Logo" 
                            className="w-20 h-20 object-contain"
                        />
                        <span className="text-xl font-semibold tracking-[-0.01em] text-[var(--brand-yellow)]">The Room 19</span>
                    </div>

                    {/* Menu - Center */}
                    <div className="ml-auto mr-auto flex items-center gap-7 text-[16px] tracking-[-0.01em]">
                        <Link href="/" className="transition-colors hover:text-[var(--brand-yellow)] cursor-pointer">
                            Home
                        </Link>
                        <Link href="/reservation" className="transition-colors hover:text-[var(--brand-yellow)] cursor-pointer">
                            Reservation
                        </Link>
                        
                        <Link href="/cek-status" className="transition-colors hover:text-[var(--brand-yellow)] cursor-pointer">
                            Cek Status Seat
                        </Link>
                        <Link href="/contact" className="transition-colors hover:text-[var(--brand-yellow)] cursor-pointer">
                            Contact
                        </Link>
                        {/* <Link href="/about" className="transition-colors hover:text-[#FFD200] cursor-pointer">
                            About
                        </Link> */}
                        
                        
                    </div>

                    {/* Actions - Right */}
                    <div className="flex items-center gap-4">
                        {/* Language Selector */}
                        
                        {/* Auth Buttons - HIDDEN */}
                        {auth?.user ? (
                            <div className="flex items-center gap-3">
                                <span className="text-white">Welcome, {auth.user.name}</span>
                                <button
                                    onClick={handleLogout}
                                    className="border border-[rgba(255,255,255,0.35)] text-white font-semibold rounded-[16px] px-5 py-2 hover:bg-[#2A2A2A] hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)] transition-all cursor-pointer"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : null}
                    </div>
                </div>
            </nav>

            {/* Mobile Navbar */}
            <nav className="md:hidden bg-[#1E1E1E] text-white shadow-[0_2px_6px_rgba(0,0,0,0.25)] h-[56px] flex items-center justify-between px-6">
                {/* Logo - Same as desktop */}
                <div className="flex items-center justify-center">
                    <img 
                        src="/logotr19.png" 
                        alt="Logo" 
                        className="w-12 h-12 object-contain"
                    />
                    <span className="text-lg font-semibold tracking-[-0.01em] text-[var(--brand-yellow)] ml-2">The Room 19</span>
                </div>
                
                {/* Menu Button */}
                <button onClick={toggleMobileMenu} className="cursor-pointer">
                    <Menu className="w-6 h-6 text-white" />
                </button>
            </nav>

            {/* Mobile Drawer Overlay */}
            {isMobileMenuOpen && (
                <div 
                    className="fixed inset-0 bg-[rgba(0,0,0,0.45)] backdrop-blur-sm transition-opacity md:hidden z-50 animate-in fade-in duration-300"
                    onClick={toggleMobileMenu}
                >
                    {/* Mobile Drawer Panel */}
                    <div 
                        className="fixed top-0 left-0 h-full w-[78vw] max-w-[420px] bg-[#1E1E1E] shadow-[0_10px_24px_rgba(0,0,0,0.35)] transform transition-transform animate-in slide-in-from-left duration-300 ease-out"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button 
                            onClick={toggleMobileMenu}
                            className="absolute top-6 right-6 w-7 h-7 text-white"
                        >
                            <X className="w-full h-full" />
                        </button>

                        {/* Menu Items */}
                        <div className="flex flex-col gap-5 pt-12 px-6">
                            <Link 
                                href="/" 
                                className="text-white text-lg font-medium hover:text-[var(--brand-yellow)] flex items-center justify-between"
                                onClick={toggleMobileMenu}
                            >
                                Home
                            </Link>
                            <Link 
                                href="/reservation" 
                                className="text-white text-lg font-medium hover:text-[var(--brand-yellow)] flex items-center justify-between"
                                onClick={toggleMobileMenu}
                            >
                                Reservation
                            </Link>
                            <Link 
                                href="/cek-status" 
                                className="text-white text-lg font-medium hover:text-[var(--brand-yellow)] flex items-center justify-between"
                                onClick={toggleMobileMenu}
                            >
                                Cek Status Seat
                            </Link>
                            <Link 
                                href="/contact" 
                                className="text-white text-lg font-medium hover:text-[var(--brand-yellow)] flex items-center justify-between"
                                onClick={toggleMobileMenu}
                            >
                                Contact
                            </Link>
                            
                            {/* Language Row */}
                         
                            {/* Auth Section - HIDDEN */}
                            <div className="mt-6 pt-4 border-t border-[rgba(255,255,255,0.35)]">
                                {auth?.user ? (
                                    <div className="space-y-3">
                                        <div className="text-white text-lg font-medium">
                                            Welcome, {auth.user.name}
                                        </div>
                                        <button
                                            onClick={() => {
                                                handleLogout();
                                                toggleMobileMenu();
                                            }}
                                            className="w-full border border-[rgba(255,255,255,0.35)] text-white font-semibold rounded-[16px] px-5 py-2 hover:bg-[#2A2A2A] hover:border-[var(--brand-yellow)] hover:text-[var(--brand-yellow)] transition-all cursor-pointer"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                ) : null}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
