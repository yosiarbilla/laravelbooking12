import React, { useState, useEffect } from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { 
    Settings, 
    Clock, 
    Calendar, 
    Save, 
    Plus, 
    Trash2, 
    Check,
    X,
    AlertCircle,
    Info,
    LoaderCircle
} from 'lucide-react';
import Swal from 'sweetalert2';

interface ShiftSettings {
    id: number;
    name: string;
    start_time: string;
    end_time: string;
    is_active: boolean;
}

interface ShiftAvailability {
    date: string;
    shifts: {
        shift_a: boolean;
        shift_b: boolean;
        shift_c: boolean;
    };
}

interface HolidaySettings {
    id: number;
    start_date: string;
    end_date: string;
    description: string;
    is_active: boolean;
}

interface SettingsData {
    shifts: ShiftSettings[];
    holidays: HolidaySettings[];
    shiftAvailability: ShiftAvailability[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Setting Booking', href: '/setting-booking' }
];

export default function SettingsPage() {
    const [isLoading, setIsLoading] = useState(true);
    const [settings, setSettings] = useState<SettingsData>({
        shifts: [],
        holidays: [],
        shiftAvailability: []
    });
    const [activeTab, setActiveTab] = useState<'shifts' | 'holidays'>('shifts');
    const [showAddHoliday, setShowAddHoliday] = useState(false);
    const [newHoliday, setNewHoliday] = useState({ start_date: '', end_date: '', description: '', is_active: true });
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [isSaving, setIsSaving] = useState(false);
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

    // SweetAlert configuration
    const getSwalConfig = () => ({
        customClass: {
            popup: 'swal-popup-custom',
            title: 'swal-title-custom',
            confirmButton: 'swal-confirm-custom',
            cancelButton: 'swal-cancel-custom',
            htmlContainer: 'swal-html-custom'
        }
    });

    // Skeleton Loading Component
    const SkeletonLoader = () => (
        <div className="px-6 lg:px-8 py-6">
            {/* Header Skeleton */}
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-gray-200 rounded-lg animate-pulse"></div>
                    <div className="h-8 bg-gray-200 rounded animate-pulse w-48"></div>
                </div>
                <div className="h-4 bg-gray-200 rounded animate-pulse w-96"></div>
            </div>

            {/* Main Content Skeleton */}
            <div className="bg-white dark:bg-neutral-900 border border-[#E5E7EB] dark:border-sidebar-border rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.10)] overflow-hidden">
                {/* Tab Headers Skeleton */}
                <div className="border-b border-[#E5E7EB] dark:border-sidebar-border">
                    <div className="flex">
                        <div className="flex-1 p-6">
                            <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
                        </div>
                        <div className="flex-1 p-6">
                            <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
                        </div>
                    </div>
                </div>

                {/* Tab Content Skeleton */}
                <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="space-y-2">
                            <div className="h-6 bg-gray-200 rounded animate-pulse w-48"></div>
                            <div className="h-4 bg-gray-200 rounded animate-pulse w-80"></div>
                        </div>
                        <div className="h-10 bg-gray-200 rounded animate-pulse w-32"></div>
                    </div>
                    
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-16 bg-gray-200 rounded-lg animate-pulse"></div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Save Button Skeleton */}
            <div className="mt-6 flex justify-end">
                <div className="h-12 bg-gray-200 rounded-lg animate-pulse w-40"></div>
            </div>
        </div>
    );

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                // Fetch shift availability from database
                const response = await fetch(`/api/shift-availability?date=${selectedDate}`, {
                    headers: { Accept: 'application/json' }
                });
                
                let currentAvailability = { shift_a: true, shift_b: true, shift_c: true };
                if (response.ok) {
                    const data = await response.json();
                    currentAvailability = data.shifts;
                }
                
                // Fetch holiday settings
                const holidayResponse = await fetch('/api/holiday-settings', {
                    headers: { Accept: 'application/json' }
                });
                
                let holidays = [];
                if (holidayResponse.ok) {
                    const data = await holidayResponse.json();
                    holidays = data.holidays;
                }
                
                setSettings({
                    shifts: [
                        { id: 1, name: 'Shift A', start_time: '10:00', end_time: '14:00', is_active: true },
                        { id: 2, name: 'Shift B', start_time: '14:00', end_time: '18:00', is_active: true },
                        { id: 3, name: 'Shift C', start_time: '18:00', end_time: '22:00', is_active: true }
                    ],
                    holidays: holidays,
                    shiftAvailability: [
                        { 
                            date: selectedDate, 
                            shifts: currentAvailability 
                        }
                    ]
                });
            } catch (error) {
                console.error('Failed to fetch settings:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchSettings();
    }, [selectedDate]);

    const handleSaveSettings = async () => {
        setIsSaving(true);
        try {
            // Save shift availability for each date
            for (const availability of settings.shiftAvailability) {
                const response = await fetch('/api/shift-availability', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
                    },
                    body: JSON.stringify({
                        date: availability.date,
                        shifts: availability.shifts
                    })
                });

                if (!response.ok) {
                    throw new Error('Failed to save shift availability');
                }
            }
            
            // Refresh data from database after saving
            const refreshResponse = await fetch(`/api/shift-availability?date=${selectedDate}`, {
                headers: { Accept: 'application/json' }
            });
            
            if (refreshResponse.ok) {
                const data = await refreshResponse.json();
                setSettings(prev => ({
                    ...prev,
                    shiftAvailability: [
                        { 
                            date: selectedDate, 
                            shifts: data.shifts 
                        }
                    ]
                }));
            }
            
            // Reset unsaved changes flag
            setHasUnsavedChanges(false);
            
            // Show success message with SweetAlert
            Swal.fire({
                ...getSwalConfig(),
                icon: 'success',
                title: 'Berhasil!',
                text: 'Pengaturan diperbarui',
                confirmButtonText: 'OK',
                confirmButtonColor: '#10b981',
                timer: 2000,
                timerProgressBar: true
            });
        } catch (error) {
            console.error('Failed to save settings:', error);
            // Show error message with SweetAlert
            Swal.fire({
                ...getSwalConfig(),
                icon: 'error',
                title: 'Gagal!',
                text: 'Gagal menyimpan pengaturan. Silakan coba lagi.',
                confirmButtonText: 'OK',
                confirmButtonColor: '#ef4444'
            });
        } finally {
            setIsSaving(false);
        }
    };

    // Holiday management functions
    const handleAddHoliday = async () => {
        if (!newHoliday.start_date || !newHoliday.end_date) {
            Swal.fire({
                ...getSwalConfig(),
                icon: 'warning',
                title: 'Peringatan!',
                text: 'Tanggal mulai dan tanggal selesai harus diisi.',
                confirmButtonText: 'OK',
                confirmButtonColor: '#f59e0b'
            });
            return;
        }

        if (new Date(newHoliday.start_date) > new Date(newHoliday.end_date)) {
            Swal.fire({
                ...getSwalConfig(),
                icon: 'warning',
                title: 'Peringatan!',
                text: 'Tanggal selesai harus lebih besar dari tanggal mulai.',
                confirmButtonText: 'OK',
                confirmButtonColor: '#f59e0b'
            });
            return;
        }

        try {
            const response = await fetch('/api/holiday-settings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
                },
                body: JSON.stringify(newHoliday)
            });

            if (!response.ok) {
                throw new Error('Failed to add holiday');
            }

            const data = await response.json();
            setSettings(prev => ({
                ...prev,
                holidays: [...prev.holidays, data.holiday]
            }));

            setNewHoliday({ start_date: '', end_date: '', description: '', is_active: true });
            setShowAddHoliday(false);

            Swal.fire({
                ...getSwalConfig(),
                icon: 'success',
                title: 'Berhasil!',
                text: 'Periode libur berhasil ditambahkan',
                confirmButtonText: 'OK',
                confirmButtonColor: '#10b981',
                timer: 2000,
                timerProgressBar: true
            });
        } catch (error) {
            console.error('Failed to add holiday:', error);
            Swal.fire({
                ...getSwalConfig(),
                icon: 'error',
                title: 'Gagal!',
                text: 'Gagal menambahkan periode libur. Silakan coba lagi.',
                confirmButtonText: 'OK',
                confirmButtonColor: '#ef4444'
            });
        }
    };

    const handleDeleteHoliday = async (id: number) => {
        const result = await Swal.fire({
            ...getSwalConfig(),
            icon: 'warning',
            title: 'Konfirmasi Hapus',
            text: 'Apakah Anda yakin ingin menghapus periode libur ini?',
            showCancelButton: true,
            confirmButtonText: 'Ya, Hapus',
            cancelButtonText: 'Batal',
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#6b7280'
        });

        if (result.isConfirmed) {
            try {
                const response = await fetch(`/api/holiday-settings/${id}`, {
                    method: 'DELETE',
                    headers: {
                        'Accept': 'application/json',
                        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
                    }
                });

                if (!response.ok) {
                    throw new Error('Failed to delete holiday');
                }

                setSettings(prev => ({
                    ...prev,
                    holidays: prev.holidays.filter(holiday => holiday.id !== id)
                }));

                Swal.fire({
                    ...getSwalConfig(),
                    icon: 'success',
                    title: 'Berhasil!',
                    text: 'Periode libur berhasil dihapus',
                    confirmButtonText: 'OK',
                    confirmButtonColor: '#10b981',
                    timer: 2000,
                    timerProgressBar: true
                });
            } catch (error) {
                console.error('Failed to delete holiday:', error);
                Swal.fire({
                    ...getSwalConfig(),
                    icon: 'error',
                    title: 'Gagal!',
                    text: 'Gagal menghapus periode libur. Silakan coba lagi.',
                    confirmButtonText: 'OK',
                    confirmButtonColor: '#ef4444'
                });
            }
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const day = date.getDate().toString().padStart(2, '0');
        const month = date.toLocaleDateString('id-ID', { month: 'long' });
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    };

    const toggleShiftAvailability = (date: string, shiftKey: 'shift_a' | 'shift_b' | 'shift_c') => {
        setSettings(prev => {
            const existingDateIndex = prev.shiftAvailability.findIndex(item => item.date === date);
            
            if (existingDateIndex >= 0) {
                // Update existing date
                const updatedAvailability = [...prev.shiftAvailability];
                updatedAvailability[existingDateIndex] = {
                    ...updatedAvailability[existingDateIndex],
                    shifts: {
                        ...updatedAvailability[existingDateIndex].shifts,
                        [shiftKey]: !updatedAvailability[existingDateIndex].shifts[shiftKey]
                    }
                };
                return {
                    ...prev,
                    shiftAvailability: updatedAvailability
                };
            } else {
                // Add new date with default availability
                const newAvailability = {
                    date,
                    shifts: {
                        shift_a: shiftKey === 'shift_a' ? true : false,
                        shift_b: shiftKey === 'shift_b' ? true : false,
                        shift_c: shiftKey === 'shift_c' ? true : false
                    }
                };
                return {
                    ...prev,
                    shiftAvailability: [...prev.shiftAvailability, newAvailability]
                };
            }
        });
        
        // Mark as having unsaved changes
        setHasUnsavedChanges(true);
    };

    const getShiftAvailability = (date: string, shiftKey: 'shift_a' | 'shift_b' | 'shift_c') => {
        const dateAvailability = settings.shiftAvailability.find(item => item.date === date);
        return dateAvailability ? dateAvailability.shifts[shiftKey] : true; // Default to true (active)
    };



    if (isLoading) {
        return (
            <AppLayout breadcrumbs={breadcrumbs}>
                <Head title="Setting Booking" />
                <SkeletonLoader />
            </AppLayout>
        );
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Setting Booking" />
            
            {/* SweetAlert Custom Styles */}
            <style jsx>{`
                .swal-popup-custom {
                    background-color: #ffffff !important;
                    border-radius: 16px !important;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.15) !important;
                    border: 1px solid #e5e7eb !important;
                }
                
                .swal-title-custom {
                    color: #1f2937 !important;
                    font-weight: 600 !important;
                    font-size: 1.5rem !important;
                }
                
                .swal-html-custom {
                    color: #6b7280 !important;
                    font-size: 1rem !important;
                }
                
                .swal-confirm-custom {
                    background-color: #10b981 !important;
                    border: none !important;
                    border-radius: 8px !important;
                    padding: 12px 24px !important;
                    font-weight: 500 !important;
                    cursor: pointer !important;
                    transition: all 0.2s ease !important;
                }
                
                .swal-confirm-custom:hover {
                    background-color: #059669 !important;
                    transform: translateY(-1px) !important;
                }
                
                .swal-cancel-custom {
                    background-color: #6b7280 !important;
                    border: none !important;
                    border-radius: 8px !important;
                    padding: 12px 24px !important;
                    font-weight: 500 !important;
                    cursor: pointer !important;
                    transition: all 0.2s ease !important;
                }
                
                .swal-cancel-custom:hover {
                    background-color: #4b5563 !important;
                    transform: translateY(-1px) !important;
                }
                
                /* Dark mode support */
                @media (prefers-color-scheme: dark) {
                    .swal-popup-custom {
                        background-color: #1f2937 !important;
                        border-color: #374151 !important;
                    }
                    
                    .swal-title-custom {
                        color: #f9fafb !important;
                    }
                    
                    .swal-html-custom {
                        color: #d1d5db !important;
                    }
                }
            `}</style>

            <div className="px-6 lg:px-8 py-6">
                {/* Header */}
                <div className="flex items-end gap-3 mb-6">
                    <h1 className="text-[32px] leading-tight font-bold text-[var(--ink-base)] dark:text-neutral-100">Setting Booking</h1>
                </div>

                {/* Main Content */}
                <div className="bg-white dark:bg-neutral-900 border border-[#E5E7EB] dark:border-sidebar-border rounded-[16px] shadow-[0_8px_24px_rgba(15,23,42,0.08)]" style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}>
                    {/* Tab Navigation */}
                    <div className="border-b border-[#E5E7EB] dark:border-sidebar-border">
                        <div className="px-6 py-4">
                            <div className="text-[14px] text-[#6B7280] dark:text-neutral-400 uppercase tracking-wide mb-4">Pengaturan Sistem</div>
                            <div className="flex gap-1">
                                <button
                                    onClick={() => setActiveTab('shifts')}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-[8px] text-sm font-medium transition-colors ${
                                        activeTab === 'shifts'
                                            ? 'bg-[var(--brand-yellow)] text-black'
                                            : 'text-[#6B7280] dark:text-neutral-400 hover:text-[var(--ink-base)] dark:hover:text-neutral-100 hover:bg-gray-50 dark:hover:bg-neutral-800'
                                    }`}
                                >
                                    <Clock className="w-4 h-4" />
                                    Shift Settings
                                </button>
                                <button
                                    onClick={() => setActiveTab('holidays')}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-[8px] text-sm font-medium transition-colors ${
                                        activeTab === 'holidays'
                                            ? 'bg-[var(--brand-yellow)] text-black'
                                            : 'text-[#6B7280] dark:text-neutral-400 hover:text-[var(--ink-base)] dark:hover:text-neutral-100 hover:bg-gray-50 dark:hover:bg-neutral-800'
                                    }`}
                                >
                                    <Calendar className="w-4 h-4" />
                                    Holiday Settings
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Tab Content */}
                    <div className="p-6">
                        {/* Shift Settings Tab */}
                        {activeTab === 'shifts' && (
                            <div className="space-y-6">
                                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                                    <div>
                                        <h3 className="text-lg font-semibold text-[var(--ink-base)] dark:text-neutral-100">
                                            Pengaturan Ketersediaan Shift
                                        </h3>
                                        <p className="text-sm text-[#6B7280] dark:text-neutral-400">
                                            Kelola shift yang tersedia untuk booking per tanggal
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <label className="text-sm font-medium text-[var(--ink-base)] dark:text-neutral-100">
                                            Pilih Tanggal:
                                        </label>
                                        <input
                                            type="date"
                                            value={selectedDate}
                                            onChange={(e) => setSelectedDate(e.target.value)}
                                            className="px-4 py-2 bg-white dark:bg-neutral-900 border-2 border-[#E5E7EB] dark:border-sidebar-border rounded-[8px] text-[var(--ink-base)] dark:text-neutral-100 focus:border-[var(--brand-yellow)] focus:outline-none text-sm"
                                        />
                                    </div>
                                </div>

                                {/* Selected Date Info */}
                                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-[12px] p-4">
                                    <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400">
                                        <Calendar className="w-4 h-4" />
                                        <span className="text-sm font-medium">
                                            Mengatur ketersediaan shift untuk: {formatDate(selectedDate)}
                                        </span>
                                    </div>
                                </div>

                                {/* Shift Status Summary */}
                                {(() => {
                                    const inactiveShifts = settings.shifts.filter(shift => {
                                        const shiftKey = shift.name.toLowerCase().replace(' ', '_') as 'shift_a' | 'shift_b' | 'shift_c';
                                        return !getShiftAvailability(selectedDate, shiftKey);
                                    });

                                    if (inactiveShifts.length > 0) {
                                        return (
                                            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-[12px] p-4">
                                                <div className="flex items-start gap-3">
                                                    <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                                                    <div>
                                                        <h4 className="text-sm font-semibold text-red-800 dark:text-red-300 mb-1">
                                                            Shift Dinonaktifkan
                                                        </h4>
                                                        <p className="text-sm text-red-700 dark:text-red-400">
                                                            {inactiveShifts.length === 1 
                                                                ? `Shift ${inactiveShifts[0].name} dinonaktifkan untuk tanggal ${formatDate(selectedDate)}`
                                                                : `Shift ${inactiveShifts.map(s => s.name).join(', ')} dinonaktifkan untuk tanggal ${formatDate(selectedDate)}`
                                                            }
                                                        </p>
                                                        <p className="text-xs text-red-600 dark:text-red-500 mt-1">
                                                            ⚠️ User tidak dapat melakukan booking untuk shift yang dinonaktifkan
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    }
                                    return null;
                                })()}

                                {/* Shifts List */}
                                <div className="space-y-3">
                                    {settings.shifts.map((shift) => {
                                        const shiftKey = shift.name.toLowerCase().replace(' ', '_') as 'shift_a' | 'shift_b' | 'shift_c';
                                        const isAvailable = getShiftAvailability(selectedDate, shiftKey);
                                        
                                        return (
                                            <div
                                                key={shift.id}
                                                className={`flex items-center justify-between p-4 border rounded-[12px] transition-colors ${
                                                    isAvailable 
                                                        ? 'bg-gray-50 dark:bg-neutral-800 border-[#E5E7EB] dark:border-sidebar-border' 
                                                        : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                                                }`}
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-3 h-3 rounded-full ${isAvailable ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                                    <div className="flex items-center gap-2">
                                                        {!isAvailable && (
                                                            <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
                                                        )}
                                                        <div>
                                                            <h4 className={`font-medium ${
                                                                isAvailable 
                                                                    ? 'text-[var(--ink-base)] dark:text-neutral-100' 
                                                                    : 'text-red-800 dark:text-red-300'
                                                            }`}>
                                                                {shift.name}
                                                                {!isAvailable && (
                                                                    <span className="ml-2 text-xs bg-red-200 dark:bg-red-800 text-red-800 dark:text-red-200 px-2 py-1 rounded-full">
                                                                        DINONAKTIFKAN
                                                                    </span>
                                                                )}
                                                            </h4>
                                                            <p className={`text-sm ${
                                                                isAvailable 
                                                                    ? 'text-[#6B7280] dark:text-neutral-400' 
                                                                    : 'text-red-600 dark:text-red-400'
                                                            }`}>
                                                                {shift.start_time} - {shift.end_time}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <button
                                                        onClick={() => toggleShiftAvailability(selectedDate, shiftKey)}
                                                        className={`px-4 py-2 rounded-[8px] text-sm font-medium transition-colors cursor-pointer ${
                                                            isAvailable
                                                                ? 'bg-green-600 text-white hover:bg-green-700'
                                                                : 'bg-gray-500 text-white hover:bg-gray-600'
                                                        }`}
                                                    >
                                                        {isAvailable ? 'Aktif' : 'Nonaktif'}
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                        </div>
                    )}

                        {/* Holiday Settings Tab */}
                        {activeTab === 'holidays' && (
                            <div className="space-y-6">
                                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                                    <div>
                                        <h3 className="text-lg font-semibold text-[var(--ink-base)] dark:text-neutral-100">
                                            Pengaturan Hari Libur
                                        </h3>
                                        <p className="text-sm text-[#6B7280] dark:text-neutral-400">
                                            Kelola hari libur yang akan mempengaruhi ketersediaan booking
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => setShowAddHoliday(true)}
                                        className="flex items-center gap-2 px-4 py-2 bg-[var(--brand-yellow)] text-black rounded-[8px] hover:bg-[var(--brand-yellow-hover)] transition-colors font-medium cursor-pointer"
                                    >
                                        <Plus className="w-4 h-4" />
                                        Tambah Hari Libur
                                    </button>
                                </div>

                                {/* Add Holiday Form */}
                                {showAddHoliday && (
                                    <div className="bg-gray-50 dark:bg-neutral-800 border border-[#E5E7EB] dark:border-sidebar-border rounded-[12px] p-4">
                                        <h4 className="font-medium text-[var(--ink-base)] dark:text-neutral-100 mb-4">
                                            Tambah Hari Libur Baru
                                        </h4>
                                        <div className="space-y-4">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-[var(--ink-base)] dark:text-neutral-100 mb-2">
                                                        Tanggal Mulai
                                                    </label>
                                                    <input
                                                        type="date"
                                                        value={newHoliday.start_date}
                                                        onChange={(e) => setNewHoliday(prev => ({ ...prev, start_date: e.target.value }))}
                                                        className="w-full px-4 py-3 bg-white dark:bg-neutral-900 border-2 border-[#E5E7EB] dark:border-sidebar-border rounded-[8px] text-[var(--ink-base)] dark:text-neutral-100 focus:border-[var(--brand-yellow)] focus:outline-none text-sm"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-[var(--ink-base)] dark:text-neutral-100 mb-2">
                                                        Tanggal Selesai
                                                    </label>
                                                    <input
                                                        type="date"
                                                        value={newHoliday.end_date}
                                                        onChange={(e) => setNewHoliday(prev => ({ ...prev, end_date: e.target.value }))}
                                                        className="w-full px-4 py-3 bg-white dark:bg-neutral-900 border-2 border-[#E5E7EB] dark:border-sidebar-border rounded-[8px] text-[var(--ink-base)] dark:text-neutral-100 focus:border-[var(--brand-yellow)] focus:outline-none text-sm"
                                                    />
                                                </div>
                                            </div>
                                            <input
                                                type="text"
                                                placeholder="Deskripsi hari libur (opsional)"
                                                value={newHoliday.description}
                                                onChange={(e) => setNewHoliday(prev => ({ ...prev, description: e.target.value }))}
                                                className="w-full px-4 py-3 bg-white dark:bg-neutral-900 border-2 border-[#E5E7EB] dark:border-sidebar-border rounded-[8px] text-[var(--ink-base)] dark:text-neutral-100 focus:border-[var(--brand-yellow)] focus:outline-none text-sm placeholder-[#6B7280] dark:placeholder-neutral-400"
                                            />
                                            <label className="flex items-center gap-2">
                                                <input
                                                    type="checkbox"
                                                    checked={newHoliday.is_active}
                                                    onChange={(e) => setNewHoliday(prev => ({ ...prev, is_active: e.target.checked }))}
                                                    className="w-4 h-4 text-[var(--brand-yellow)] bg-white dark:bg-neutral-900 border-2 border-[#E5E7EB] dark:border-sidebar-border rounded focus:ring-[var(--brand-yellow)] focus:ring-2"
                                                />
                                                <span className="text-sm text-[var(--ink-base)] dark:text-neutral-100">
                                                    Aktifkan periode libur ini
                                                </span>
                                            </label>
                                        </div>
                                        <div className="flex gap-3 mt-4">
                                            <button
                                                onClick={handleAddHoliday}
                                                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-[8px] hover:bg-green-700 transition-colors font-medium cursor-pointer"
                                            >
                                                <Check className="w-4 h-4" />
                                                Simpan
                                            </button>
                                            <button
                                                onClick={() => setShowAddHoliday(false)}
                                                className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-[8px] hover:bg-gray-600 transition-colors font-medium cursor-pointer"
                                            >
                                                <X className="w-4 h-4" />
                                                Batal
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Holidays List */}
                                <div className="space-y-3">
                                    {settings.holidays.map((holiday) => (
                                        <div
                                            key={holiday.id}
                                            className="flex items-center justify-between p-4 bg-gray-50 dark:bg-neutral-800 border border-[#E5E7EB] dark:border-sidebar-border rounded-[12px]"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className={`w-3 h-3 rounded-full ${holiday.is_active ? 'bg-red-500' : 'bg-gray-400'}`}></div>
                                                <div>
                                                    <h4 className="font-medium text-[var(--ink-base)] dark:text-neutral-100">
                                                        {holiday.description || 'Periode Libur'}
                                                    </h4>
                                                    <p className="text-sm text-[#6B7280] dark:text-neutral-400 flex items-center gap-2">
                                                        {formatDate(holiday.start_date)} - {formatDate(holiday.end_date)}
                                                        {holiday.is_active && (
                                                            <span className="px-2 py-1 bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400 text-xs rounded-[6px]">
                                                                Aktif
                                                            </span>
                                                        )}
                                                    </p>
                                                    {holiday.is_active && (
                                                        <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">
                                                            Sistem akan dinonaktifkan sampai tanggal {formatDate(holiday.end_date)}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleDeleteHoliday(holiday.id)}
                                                className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-[8px] transition-colors cursor-pointer"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Save Button */}
                <div className="mt-6 flex justify-end">
                    {hasUnsavedChanges && (
                        <div className="flex items-center gap-2 mr-4 text-orange-600 dark:text-orange-400">
                            <AlertCircle className="w-4 h-4" />
                            <span className="text-sm">Ada perubahan yang belum disimpan</span>
                        </div>
                    )}
                    <button
                        onClick={handleSaveSettings}
                        disabled={isSaving}
                        className={`flex items-center gap-2 px-6 py-3 rounded-[8px] transition-colors font-medium ${
                            isSaving 
                                ? 'bg-gray-400 text-gray-600 cursor-not-allowed' 
                                : hasUnsavedChanges
                                    ? 'bg-orange-500 text-white hover:bg-orange-600 cursor-pointer'
                                    : 'bg-[var(--brand-yellow)] text-black hover:bg-[var(--brand-yellow-hover)] cursor-pointer'
                        }`}
                    >
                        {isSaving ? (
                            <>
                                <LoaderCircle className="w-4 h-4 animate-spin" />
                                Menyimpan...
                            </>
                        ) : (
                            <>
                                <Save className="w-4 h-4" />
                                {hasUnsavedChanges ? 'Simpan Perubahan' : 'Simpan Pengaturan'}
                            </>
                        )}
                    </button>
                </div>
            </div>
        </AppLayout>
    );
}
