import React from 'react';
import { Head } from '@inertiajs/react';
import NavbarNew from '@/components/navbar-new';
import SiteFooter from '@/components/site-footer';
import { Instagram, Phone, ArrowUpRight } from 'lucide-react';

export default function ContactPage() {
    const instagramUrl = 'https://instagram.com/the__room19';
    const whatsappUrl = 'https://wa.me/6285141273781';

    return (
        <>
            <Head title="Contact">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
            </Head>
            <div className="min-h-screen bg-white text-black flex flex-col">
            <NavbarNew />

            <main className="flex-1 max-w-[1100px] mx-auto px-6 pt-12 pb-24">
                <h1 className="text-4xl md:text-5xl font-semibold tracking-[-0.02em] text-center mb-2">
                    Contact Us
                </h1>
                <p className="text-center text-gray-600 mb-12">
                    Terhubung dengan kami melalui Instagram atau WhatsApp
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                    {/* Instagram Card */}
                    <div className="flex flex-col items-center gap-5">
                        <div className="text-lg font-semibold text-gray-800">Instagram</div>
                        <a
                            href={instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-[var(--brand-yellow)] text-black rounded-xl px-6 py-4 shadow-[0_2px_6px_rgba(0,0,0,0.15)] hover:bg-[var(--brand-yellow-hover)] hover:shadow-[0_10px_24px_rgba(0,0,0,0.25)] transition-all cursor-pointer"
                        >
                            <Instagram className="w-6 h-6" />
                            <span className="font-semibold">@the__room19</span>
                            <ArrowUpRight className="w-5 h-5 opacity-70" />
                        </a>
                    </div>

                    {/* WhatsApp Card */}
                    <div className="flex flex-col items-center gap-5">
                        <div className="text-lg font-semibold text-gray-800">WhatsApp</div>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-[var(--brand-yellow)] text-black rounded-xl px-6 py-4 shadow-[0_2px_6px_rgba(0,0,0,0.15)] hover:bg-[var(--brand-yellow-hover)] hover:shadow-[0_10px_24px_rgba(0,0,0,0.25)] transition-all cursor-pointer"
                        >
                            <Phone className="w-6 h-6" />
                            <span className="font-semibold">+62 851-4127-3781</span>
                            <ArrowUpRight className="w-5 h-5 opacity-70" />
                        </a>
                    </div>
                </div>
            </main>
            
            <SiteFooter />
            </div>
        </>
    );
}


