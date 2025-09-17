import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import { Check } from 'lucide-react';
import SpinningCheckmark from './animated-checkmark';

interface ConfirmationSectionProps {
    passengerInfo: {
        fullName: string;
        phoneNumber: string;
    };
    bookingDetails: {
        selectedDate: string;
        selectedShift: string;
        selectedCategory: 'umum' | 'pelajar' | string;
    };
    selectedSeats: string[];
    totalPrice: number;
    invoiceNumber: string;
    onCheckStatus: () => void;
    onBookAgain: () => void;
}

export default function ConfirmationSection({
    passengerInfo,
    bookingDetails,
    selectedSeats,
    totalPrice,
    invoiceNumber,
    onCheckStatus,
    onBookAgain,
}: ConfirmationSectionProps) {
    const [copied, setCopied] = useState(false);
    const [showAnimation, setShowAnimation] = useState(true);
    const [animationComplete, setAnimationComplete] = useState(false);
    
    const formattedDate = new Date(bookingDetails.selectedDate).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    });

    // Animation sequence: show spinning animation for 3 seconds, then show final checkmark
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowAnimation(false);
            setAnimationComplete(true);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(invoiceNumber);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy: ', err);
        }
    };

    return (
        <div className="mx-auto max-w-[1280px] px-4 lg:px-8 py-8">
            <div className="w-full bg-white border border-[var(--card-border)] rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.10)] overflow-hidden">
                {/* Header */}
                <div className="p-8 text-center">
                    {/* Animated Checkmark */}
                    <div className="flex justify-center mb-6">
                        {showAnimation ? (
                            <SpinningCheckmark size={80} className="animate-pulse" />
                        ) : (
                            <div className="relative">
                                {/* Final static checkmark with success animation */}
                                <div className={`w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto transition-all duration-500 ${
                                    animationComplete ? 'scale-110 shadow-lg' : 'scale-100'
                                }`}>
                                    <Check className="w-10 h-10 text-white animate-bounce" />
                                </div>
                                {/* Success particles */}
                                {animationComplete && (
                                    <div className="absolute inset-0 pointer-events-none">
                                        {[...Array(8)].map((_, i) => (
                                            <div
                                                key={i}
                                                className="absolute w-2 h-2 bg-green-400 rounded-full animate-ping"
                                                style={{
                                                    top: '50%',
                                                    left: '50%',
                                                    transform: `translate(-50%, -50%) rotate(${i * 45}deg) translateY(-50px)`,
                                                    animationDelay: `${i * 0.1}s`,
                                                    animationDuration: '2s'
                                                }}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                    
                    <h2 className={`text-2xl font-semibold text-[var(--ink-base)] mb-2 transition-all duration-500 ${
                        animationComplete ? 'animate-pulse' : ''
                    }`}>
                        {showAnimation ? 'Memproses Konfirmasi...' : 'Konfirmasi Berhasil!'}
                    </h2>
                    <p className="text-[var(--ink-subtle)]">
                        {showAnimation 
                            ? 'Sedang memverifikasi booking Anda...'
                            : `Selamat kamu berhasil booking seat ${selectedSeats.join(', ')}. Sekarang tunggu konfirmasi dari admin ya! Kamu bisa cek statusnya di bawah ini.`
                        }
                    </p>
                </div>

                {/* Content - Only show after animation completes */}
                {!showAnimation && (
                    <div className={`px-8 pb-8 grid grid-cols-1 lg:grid-cols-2 gap-8 transition-all duration-700 ${
                        animationComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}>
                    {/* Data User */}
                    <div className="bg-gray-50 rounded-lg p-4">
                        <h3 className="text-lg font-semibold text-[var(--ink-base)] mb-3">Data Pemesan</h3>
                        <div className="space-y-2 text-[var(--ink-base)]">
                            <div><span className="text-[var(--ink-subtle)]">Nama:</span> {passengerInfo.fullName}</div>
                            <div><span className="text-[var(--ink-subtle)]">No. HP:</span> {passengerInfo.phoneNumber}</div>
                        </div>
                    </div>

                    {/* Booking Summary */}
                    <div className="bg-gray-50 rounded-lg p-4">
                        <h3 className="text-lg font-semibold text-[var(--ink-base)] mb-3">Ringkasan Booking</h3>
                        <div className="space-y-2 text-[var(--ink-base)]">
                            <div><span className="text-[var(--ink-subtle)]">Tanggal:</span> {formattedDate}</div>
                            <div><span className="text-[var(--ink-subtle)]">Shift:</span> {bookingDetails.selectedShift}</div>
                            <div><span className="text-[var(--ink-subtle)]">Kategori:</span> {bookingDetails.selectedCategory === 'umum' ? 'Umum' : 'Pelajar'}</div>
                            <div><span className="text-[var(--ink-subtle)]">Seat:</span> {selectedSeats.join(', ')}</div>
                            <div><span className="text-[var(--ink-subtle)]">Total:</span> Rp {totalPrice.toLocaleString('id-ID')}</div>
                        </div>
                    </div>
                    </div>
                )}

                {/* Actions - Only show after animation completes */}
                {!showAnimation && (
                    <div className={`px-8 pb-4 transition-all duration-700 delay-300 ${
                        animationComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}>
                    {/* Invoice bar with copy */}
                    <div className="w-full bg-gray-50 border border-[var(--divider)] rounded-lg p-3 flex items-center justify-between">
                        <div className="text-sm">
                            <span className="text-[var(--ink-subtle)] mr-2">Invoice:</span>
                            <span className="font-semibold text-[var(--ink-base)]">{invoiceNumber}</span>
                        </div>
                        <button
                            onClick={copyToClipboard}
                            className="px-3 py-1.5 rounded-md text-sm bg-[color:var(--brand-yellow)]/20 hover:bg-[var(--brand-yellow)] text-[var(--ink-base)] hover:text-black transition-colors cursor-pointer"
                            aria-label="Copy invoice"
                        >
                            {copied ? 'Berhasil disalin!' : 'Copy'}
                        </button>
                    </div>

                    <div className="px-8 pb-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                        <button
                            onClick={() => router.visit('/cek-status')}
                            className="px-6 py-3 bg-[var(--brand-yellow)] text-black rounded-lg font-medium hover:bg-[var(--brand-yellow-hover)] transition-colors cursor-pointer"
                        >
                            Cek Status
                        </button>
                        <button
                            onClick={onBookAgain}
                            className="px-6 py-3 bg-gray-200 text-[var(--ink-base)] rounded-lg font-medium hover:bg-gray-300 transition-colors cursor-pointer"
                        >
                            Booking Lagi
                        </button>
                    </div>
                    </div>
                )}
            </div>
        </div>
    );
}


