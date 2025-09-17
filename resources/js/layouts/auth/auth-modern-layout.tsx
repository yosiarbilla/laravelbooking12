import React from 'react';
import { Link } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';
import { home } from '@/routes';

interface AuthModernLayoutProps {
    title?: string;
    description?: string;
}

export default function AuthModernLayout({ children, title, description }: PropsWithChildren<AuthModernLayoutProps>) {
    return (
        <div 
            className="min-h-screen flex flex-col items-center justify-center p-6 bg-cover bg-center bg-no-repeat" 
            style={{ 
                fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif',
                backgroundImage: 'url(/bglogin.png)'
            }}
        >
            <div className="w-full max-w-md flex flex-col items-center">
                {/* Logo and Brand */}
                <div className="text-center mb-4">
                    <Link href={home()} className="inline-block">
                        <div className="flex items-center justify-center">
                            <img 
                                src="/logotr19.png" 
                                alt="The Room 19" 
                                className="w-48 h-48 object-contain"
                            />
                        </div>
                    </Link>
                    <h1 className="text-2xl font-bold text-white">{title}</h1>
                    <p className="text-gray-300 text-sm">{description}</p>
                </div>

                {/* Auth Card */}
                <div className="bg-white rounded-[20px] shadow-[0_20px_40px_rgba(0,0,0,0.3)] p-6 w-full">
                    {children}
                </div>
            </div>

            {/* Footer */}
            <div className="text-center mt-8">
                <p className="text-gray-400 text-sm">
                    © 2024 The Room 19 Library. All rights reserved.
                </p>
            </div>
        </div>
    );
}
