import React, { useState } from 'react';
import { User, Phone, FileImage, ArrowLeft, Check, Loader2 } from 'lucide-react';
import LoadingCheckmark from './animated-checkmark';

interface UploadProofSectionProps {
    passengerInfo: {
        fullName: string;
        phoneNumber: string;
    };
    invoiceNumber: string;
    selectedSeats: string[];
    onBackToPay: () => void;
    onSubmitProof: (file: File) => void;
}

export default function UploadProofSection({ passengerInfo, invoiceNumber, selectedSeats, onBackToPay, onSubmitProof }: UploadProofSectionProps) {
    const [proofImage, setProofImage] = useState<File | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (!file) {
            setProofImage(null);
            return;
        }
        if (file.size > 1024 * 1024) {
            setError('Ukuran file maksimal 1MB');
            return;
        }
        setError(null);
        setProofImage(file);
    };

    const handleSubmit = async () => {
        if (proofImage) {
            setIsSubmitting(true);
            try {
                await onSubmitProof(proofImage);
            } catch (error) {
                console.error('Upload failed:', error);
            } finally {
                setIsSubmitting(false);
            }
        }
    };

    return (
        <div className="mx-auto max-w-[1280px] px-4 lg:px-8 py-8">
            <div className="w-full bg-white border border-[var(--card-border)] rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.10)] overflow-hidden">
                <div className="px-6 py-4 border-b border-[var(--divider)]">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onBackToPay}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[color:var(--brand-yellow)]/15 text-[var(--ink-base)] hover:bg-[color:var(--brand-yellow)] hover:text-black transition-colors cursor-pointer"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            <span>Back</span>
                        </button>
                        <h2 className="text-2xl font-semibold text-[var(--ink-base)]">Upload Bukti Pembayaran</h2>
                    </div>
                </div>

                <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* User Summary */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-semibold text-[var(--ink-base)]">Data Pemesan</h3>
                        <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                            <div className="flex items-center gap-3">
                                <User className="w-4 h-4 text-[var(--brand-yellow)]" />
                                <span className="text-[var(--ink-base)]">{passengerInfo.fullName}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-[var(--brand-yellow)]" />
                                <span className="text-[var(--ink-base)]">{passengerInfo.phoneNumber}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="w-24 text-[var(--ink-subtle)]">Invoice</span>
                                <span className="text-[var(--ink-base)] font-medium">{invoiceNumber}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="w-24 text-[var(--ink-subtle)]">Seat</span>
                                <span className="text-[var(--ink-base)] font-medium">{selectedSeats.join(', ') || '-'}</span>
                            </div>
                        </div>
                    </div>

                    {/* Upload Proof */}
                    <div className="space-y-3">
                        <h3 className="text-xl font-semibold text-[var(--ink-base)]">Unggah Bukti Transfer (Max 1MB)</h3>
                        <div className="relative">
                            <div className="absolute left-3 top-1/2 -translate-y-1/2">
                                <FileImage className="w-5 h-5 text-[var(--brand-yellow)]" />
                            </div>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[var(--brand-yellow)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)]/20 transition-all cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[var(--brand-yellow)] file:text-black hover:file:bg-[var(--brand-yellow-hover)] file:cursor-pointer"
                            />
                        </div>
                        {error && (
                            <div className="text-sm text-red-600">{error}</div>
                        )}
                        {proofImage && (
                            <div className="text-xs text-green-600 flex items-center gap-1">
                                <Check className="w-3 h-3" />
                                File terpilih: {proofImage.name}
                            </div>
                        )}

                        <button
                            onClick={handleSubmit}
                            disabled={!proofImage || isSubmitting}
                            className={`w-full py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                                !proofImage || isSubmitting
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-50'
                                    : 'bg-[var(--brand-yellow)] text-black hover:bg-[var(--brand-yellow-hover)] cursor-pointer'
                            }`}
                        >
                            {isSubmitting ? (
                                <>
                                    <LoadingCheckmark size={20} />
                                    <span>Mengirim Bukti...</span>
                                </>
                            ) : (
                                'Kirim Bukti'
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}


