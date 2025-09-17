import React, { useState, useEffect } from 'react';
import { User, Phone, ChevronUp, Calendar, Clock, ChevronDown, Users, Upload, FileImage, Mail, Loader2 } from 'lucide-react';

// Skeleton Loading Component
const SkeletonLoader = () => {
    return (
        <div className="mx-auto max-w-[1280px] px-4 lg:px-8 py-8">
            <div className="w-full bg-white border border-[var(--card-border)] rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.10)] overflow-hidden">
                {/* Header Skeleton */}
                <div className="px-6 py-4 border-b border-[var(--divider)]">
                    <div className="h-8 bg-gray-200 rounded animate-pulse w-48"></div>
                </div>
                
                <div className="p-6">
                    {/* Form Controls Skeleton */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1000px] mb-6">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="space-y-3">
                                <div className="h-4 bg-gray-200 rounded animate-pulse w-32"></div>
                                <div className="h-12 bg-gray-200 rounded-[12px] animate-pulse"></div>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Left Side - Seat Selection Skeleton */}
                        <div className="space-y-6">
                            <div className="h-6 bg-gray-200 rounded animate-pulse w-24"></div>
                            
                            {/* Room Layout Skeleton */}
                            <div className="w-full flex justify-center">
                                <div className="bg-gray-100 border-4 border-gray-300 rounded-lg p-6 relative animate-pulse" style={{ height: '350px', width: '600px' }}>
                                    {/* Gray Rails */}
                                    <div className="absolute left-2 top-4 bottom-4 w-2 bg-gray-300 rounded"></div>
                                    <div className="absolute right-2 top-4 bottom-4 w-2 bg-gray-300 rounded"></div>
                                    <div className="absolute left-8 right-8 top-2 h-2 bg-gray-300 rounded"></div>
                                    <div className="absolute left-8 right-8 bottom-2 h-2 bg-gray-300 rounded"></div>

                                    {/* FRONT DESK */}
                                    <div className="absolute top-8 right-14 bg-gray-300 border border-gray-400 rounded px-3 py-1 text-xs font-bold text-gray-500">
                                        FRONT DESK
                                    </div>

                                    {/* Seat Skeletons */}
                                    {/* Top Row */}
                                    <div className="absolute top-12 left-1/2 transform -translate-x-1/2 flex gap-10">
                                        {[1, 2, 3, 4].map((i) => (
                                            <div key={i} className="text-center">
                                                <div className="w-4 h-4 bg-gray-300 rounded-sm border-2 border-gray-400 animate-pulse"></div>
                                                <div className="h-3 bg-gray-300 rounded animate-pulse w-4 mt-1"></div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Middle Top Row */}
                                    <div className="absolute top-24 left-1/2 transform -translate-x-1/2 flex gap-1">
                                        {[1, 2, 3, 4, 5, 6].map((i) => (
                                            <div key={i} className="text-center">
                                                <div className="w-4 h-4 bg-gray-300 rounded-sm border-2 border-gray-400 animate-pulse"></div>
                                                <div className="h-3 bg-gray-300 rounded animate-pulse w-4 mt-1"></div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Left Side */}
                                    <div className="absolute left-1 sm:left-32 top-1/2 transform -translate-y-1/2 flex flex-col gap-3">
                                        {[1, 2].map((i) => (
                                            <div key={i} className="text-center">
                                                <div className="w-4 h-4 bg-gray-300 rounded-sm border-2 border-gray-400 animate-pulse"></div>
                                                <div className="h-3 bg-gray-300 rounded animate-pulse w-4 mt-1"></div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Right Side */}
                                    <div className="absolute right-1 sm:right-32 top-1/2 transform -translate-y-1/2 flex flex-col gap-3">
                                        {[1, 2].map((i) => (
                                            <div key={i} className="text-center">
                                                <div className="w-4 h-4 bg-gray-300 rounded-sm border-2 border-gray-400 animate-pulse"></div>
                                                <div className="h-3 bg-gray-300 rounded animate-pulse w-4 mt-1"></div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Central Table */}
                                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gray-400 rounded-lg w-54 h-12 shadow-inner"></div>

                                    {/* Bottom Row */}
                                    <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 flex gap-1">
                                        {[1, 2, 3, 4, 5, 6].map((i) => (
                                            <div key={i} className="text-center">
                                                <div className="w-4 h-4 bg-gray-300 rounded-sm border-2 border-gray-400 animate-pulse"></div>
                                                <div className="h-3 bg-gray-300 rounded animate-pulse w-4 mt-1"></div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Legend Skeleton */}
                            <div className="mt-3 flex items-center gap-6 text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-3.5 h-3.5 bg-gray-300 rounded-sm animate-pulse"></div>
                                    <div className="h-4 bg-gray-200 rounded animate-pulse w-16"></div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-3.5 h-3.5 bg-gray-300 rounded-sm animate-pulse"></div>
                                    <div className="h-4 bg-gray-200 rounded animate-pulse w-16"></div>
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Booking Details Skeleton */}
                        <div className="space-y-6">
                            {/* Price Section Skeleton */}
                            <div className="space-y-4">
                                <div className="h-6 bg-gray-200 rounded animate-pulse w-24"></div>
                                <div className="bg-gray-50 rounded-lg p-4">
                                    <div className="h-6 bg-gray-200 rounded animate-pulse w-48 mb-2"></div>
                                    <div className="h-4 bg-gray-200 rounded animate-pulse w-32"></div>
                                </div>
                            </div>

                            {/* Passenger Details Skeleton */}
                            <div className="space-y-4">
                                <div className="h-6 bg-gray-200 rounded animate-pulse w-16"></div>
                                
                                {/* Form Fields Skeleton */}
                                <div className="space-y-4">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="relative">
                                            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                                                <div className="w-5 h-5 bg-gray-300 rounded animate-pulse"></div>
                                            </div>
                                            <div className="h-12 bg-gray-200 rounded-lg animate-pulse"></div>
                                        </div>
                                    ))}
                                    {/* Upload field skeleton - only show for pelajar category */}
                                    <div className="relative">
                                        <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                                            <div className="w-5 h-5 bg-gray-300 rounded animate-pulse"></div>
                                        </div>
                                        <div className="h-12 bg-gray-200 rounded-lg animate-pulse"></div>
                                    </div>
                                </div>

                                {/* Button Skeleton */}
                                <div className="h-12 bg-gray-200 rounded-lg animate-pulse"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

interface BookCardProps {
    onSeatSelect?: (seatId: string) => void;
    selectedSeats?: string[];
    onPassengerInfoChange?: (passengerInfo: PassengerInfo) => void;
    onContinueToReview?: () => void;
    onBookingDetailsChange?: (details: { selectedDate: string; selectedShift: string; selectedCategory: string; isTwoShiftBooking: boolean; bookingShifts: string[] }) => void;
    buttonText?: string;
    isLoading?: boolean;
}

interface PassengerInfo {
    fullName: string;
    phoneNumber: string;
    documentImage?: File | null;
}

export default function BookCard({ onSeatSelect, selectedSeats = [], onPassengerInfoChange, onContinueToReview, onBookingDetailsChange, buttonText = "Lanjut ke Pembayaran", isLoading = false }: BookCardProps) {
    const [passengerInfo, setPassengerInfo] = useState<PassengerInfo>({
        fullName: '',
        phoneNumber: '',
        documentImage: null
    });
    // Get today's date in YYYY-MM-DD format, updated every time
    const getTodayLocal = () => new Date().toISOString().split('T')[0];
    const [selectedDate, setSelectedDate] = useState(getTodayLocal());
    const [selectedShift, setSelectedShift] = useState('A');
    const [selectedCategory, setSelectedCategory] = useState('umum');
    const [isTwoShiftBooking, setIsTwoShiftBooking] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [shiftAvailability, setShiftAvailability] = useState<{
        shift_a: boolean;
        shift_b: boolean;
        shift_c: boolean;
    }>({ shift_a: true, shift_b: true, shift_c: true }); // Default: all shifts active
    
    const [isHoliday, setIsHoliday] = useState(false);
    const [holidayInfo, setHolidayInfo] = useState<{
        end_date: string;
        description: string;
    } | null>(null);

    // seats state (will update from API when date/shift changes)
    const [seats, setSeats] = useState([
        { id: '1', seat_number: '01', reserved: false },
        { id: '2', seat_number: '02', reserved: false },
        { id: '3', seat_number: '03', reserved: false },
        { id: '4', seat_number: '04', reserved: false },
        { id: '5', seat_number: '05', reserved: false },
        { id: '6', seat_number: '06', reserved: false },
        { id: '7', seat_number: '07', reserved: false },
        { id: '8', seat_number: '08', reserved: false },
        { id: '9', seat_number: '09', reserved: false },
        { id: '10', seat_number: '10', reserved: false },
        { id: '11', seat_number: '11', reserved: false },
        { id: '12', seat_number: '12', reserved: false },
        { id: '13', seat_number: '13', reserved: false },
        { id: '14', seat_number: '14', reserved: false },
        { id: '15', seat_number: '15', reserved: false },
        { id: '16', seat_number: '16', reserved: false },
        { id: '17', seat_number: '17', reserved: false },
        { id: '18', seat_number: '18', reserved: false },
        { id: '19', seat_number: '19', reserved: false },
        { id: '20', seat_number: '20', reserved: false },
    ]);

    const handleSeatClick = (seatId: string) => {
        const seatObj = seats.find((s: any) => s.id === seatId);
        if (seatObj?.reserved) return; // block clicking reserved seats
        
        // Block clicking seats when closed (after 22:00 WIB)
        const now = getNowWIB();
        const isClosedToday = isTodayWIB(selectedDate) && (now.getHours() > 22 || (now.getHours() === 22 && now.getMinutes() >= 0));
        if (isClosedToday) return;
        
        // For 2-shift booking, user can only select 1 seat
        if (isTwoShiftBooking && selectedSeats.length >= 1) {
            // If user already selected a seat and clicks another, replace the selection
            if (onSeatSelect) {
                onSeatSelect(seatId);
            }
            return;
        }
        
        if (onSeatSelect) {
            onSeatSelect(seatId);
        }
    };

    const handleInputChange = (field: keyof PassengerInfo, value: string | File | null) => {
        const newInfo = { ...passengerInfo, [field]: value };
        setPassengerInfo(newInfo);
        if (onPassengerInfoChange) {
            onPassengerInfoChange(newInfo);
        }
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            // Check file size (1MB = 1024 * 1024 bytes)
            if (file.size > 1024 * 1024) {
                alert('Ukuran file maksimal 1MB');
                return;
            }
            handleInputChange('documentImage', file);
            try {
                if (previewUrl) URL.revokeObjectURL(previewUrl);
                const url = URL.createObjectURL(file);
                setPreviewUrl(url);
            } catch {}
        }
    };

    // Cleanup object URL
    useEffect(() => {
        return () => { if (previewUrl) URL.revokeObjectURL(previewUrl); };
    }, [previewUrl]);

    const getSeatStyle = (seat: any) => {
        if (selectedSeats.includes(seat.id)) {
            return 'bg-[var(--brand-yellow)] border-black text-black';
        }
        return seat.reserved ? 'bg-red-600 border-red-600 text-white' : 'bg-green-500 border-green-600 text-white';
    };

    const getSeatButtonClass = (seat: any) => {
        const now = getNowWIB();
        const isClosedToday = isTodayWIB(selectedDate) && (now.getHours() > 22 || (now.getHours() === 22 && now.getMinutes() >= 0));
        
        if (seat.reserved || isClosedToday) {
            return 'block p-1 transition-transform cursor-not-allowed opacity-50';
        }
        return 'block p-1 cursor-pointer hover:scale-105 transition-transform';
    };

    const getSeatTooltip = (seat: any) => {
        const now = getNowWIB();
        const isClosedToday = isTodayWIB(selectedDate) && (now.getHours() > 22 || (now.getHours() === 22 && now.getMinutes() >= 0));
        
        if (seat.reserved) {
            return `Seat ${seat.seat_number} (Unavailable)`;
        }
        if (isClosedToday) {
            return `Seat ${seat.seat_number} (System Closed)`;
        }
        return `Seat ${seat.seat_number} (Available)`;
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const day = date.getDate().toString().padStart(2, '0');
        const month = date.toLocaleDateString('id-ID', { month: 'long' });
        const year = date.getFullYear();
        return `${day} ${month} ${year}`;
    };

    // Fetch shift availability when date changes
    useEffect(() => {
        const fetchShiftAvailability = async () => {
            try {
                const params = new URLSearchParams({ date: selectedDate });
                const res = await fetch(`/api/shift-availability?${params.toString()}`, { 
                    headers: { Accept: 'application/json' } 
                });
                if (!res.ok) return;
                const json = await res.json();
                if (json.shifts) {
                    setShiftAvailability(json.shifts);
                }
            } catch (error) {
                console.error('Failed to fetch shift availability:', error);
            }
        };
        fetchShiftAvailability();
    }, [selectedDate]);

    // Check if current date is holiday
    useEffect(() => {
        const checkHoliday = async () => {
            try {
                const res = await fetch('/api/holiday-settings/current', { 
                    headers: { Accept: 'application/json' } 
                });
                if (!res.ok) {
                    setIsHoliday(false);
                    setHolidayInfo(null);
                    return;
                }
                const json = await res.json();
                if (json.holiday) {
                    setIsHoliday(true);
                    setHolidayInfo({
                        end_date: json.holiday.end_date,
                        description: json.holiday.description
                    });
                } else {
                    setIsHoliday(false);
                    setHolidayInfo(null);
                }
            } catch (error) {
                console.error('Failed to check holiday:', error);
                setIsHoliday(false);
                setHolidayInfo(null);
            }
        };
        checkHoliday();
    }, []);

    // Update availability from API
    useEffect(() => {
        const fetchAvailability = async () => {
            try {
                const params = new URLSearchParams({ date: selectedDate, shift: selectedShift });
                const res = await fetch(`/api/seats?${params.toString()}`, { headers: { Accept: 'application/json' } });
                if (!res.ok) return;
                const json = await res.json();
                const map: Record<string, boolean> = {};
                (json?.data || []).forEach((s: any) => { map[String(s.id)] = !!s.reserved; });
                setSeats(prev => prev.map(seat => ({ ...seat, reserved: !!map[seat.id] })));
            } catch (e) {
                console.error('Failed to load seats availability', e);
            }
        };
        fetchAvailability();
    }, [selectedDate, selectedShift]);

    const selectedSeat = seats.find(seat => selectedSeats.includes(seat.id));
    
    const getSeatPrice = () => {
        if (isTwoShiftBooking) {
            return selectedCategory === 'umum' ? 60000 : 40000;
        }
        return selectedCategory === 'umum' ? 35000 : 25000;
    };
    
    const totalPrice = selectedSeats.length * getSeatPrice();


    const getShiftTime = (shift: string) => {
        switch (shift) {
            case 'A': return '10:00 - 14:00';
            case 'B': return '14:00 - 18:00';
            case 'C': return '18:00 - 22:00';
            default: return '10:00 - 14:00';
        }
    };

    // Get the second shift for 2-shift booking
    const getSecondShift = (firstShift: string) => {
        switch (firstShift) {
            case 'A': return 'B';
            case 'B': return 'C';
            case 'C': return null; // C is the last shift, no second shift
            default: return null;
        }
    };

    // Get all shifts for booking (1 or 2 shifts)
    const getBookingShifts = () => {
        if (!isTwoShiftBooking) {
            return [selectedShift];
        }
        const secondShift = getSecondShift(selectedShift);
        return secondShift ? [selectedShift, secondShift] : [selectedShift];
    };

    // Helpers for disabling shift based on current WIB time
    const getNowWIB = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
    const isTodayWIB = (dateString: string) => {
        const now = getNowWIB();
        const y = now.getFullYear();
        const m = String(now.getMonth() + 1).padStart(2, '0');
        const d = String(now.getDate()).padStart(2, '0');
        const todayStr = `${y}-${m}-${d}`;
        return dateString === todayStr;
    };
    const isShiftDisabled = (shift: 'A' | 'B' | 'C', dateString: string) => {
        // First check if date is in the past
        const today = getTodayLocal();
        if (dateString < today) {
            return true; // Past dates are always disabled
        }

        // Check if shift is disabled by admin settings
        const shiftKey = `shift_${shift.toLowerCase()}` as 'shift_a' | 'shift_b' | 'shift_c';
        if (!shiftAvailability[shiftKey]) {
            return true; // Shift is disabled by admin
        }

        // Then check time-based restrictions (only for today)
        if (!isTodayWIB(dateString)) return false;
        const now = getNowWIB();
        const hour = now.getHours();
        const minute = now.getMinutes();
        const afterOrEqual = (h: number, m: number = 0) => hour > h || (hour === h && minute >= m);
        if (shift === 'A') return afterOrEqual(14, 0);
        if (shift === 'B') return afterOrEqual(18, 0);
        return afterOrEqual(22, 0); // C
    };

    // If current selected shift becomes disabled (when time/date changes), pick the first available
    useEffect(() => {
        const shifts: Array<'A' | 'B' | 'C'> = ['A', 'B', 'C'];
        if (isShiftDisabled(selectedShift as 'A' | 'B' | 'C', selectedDate)) {
            const fallback = shifts.find((s) => !isShiftDisabled(s, selectedDate));
            if (fallback) setSelectedShift(fallback);
        }
    }, [selectedDate, shiftAvailability]);

    // Ensure selected date is never in the past
    useEffect(() => {
        const today = getTodayLocal();
        if (selectedDate < today) {
            setSelectedDate(today);
        }
    }, [selectedDate]);

    // Send booking details to parent component
    useEffect(() => {
        if (onBookingDetailsChange) {
            onBookingDetailsChange({
                selectedDate,
                selectedShift,
                selectedCategory,
                isTwoShiftBooking,
                bookingShifts: getBookingShifts()
            });
        }
    }, [selectedDate, selectedShift, selectedCategory, isTwoShiftBooking, onBookingDetailsChange]);

    // Clear document image when switching from pelajar to umum
    useEffect(() => {
        if (selectedCategory === 'umum' && passengerInfo.documentImage) {
            setPassengerInfo(prev => ({ ...prev, documentImage: null }));
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
                setPreviewUrl(null);
            }
        }
    }, [selectedCategory, passengerInfo.documentImage, previewUrl]);

    // Disable 2-shift booking if selected shift is C
    useEffect(() => {
        if (selectedShift === 'C' && isTwoShiftBooking) {
            setIsTwoShiftBooking(false);
        }
    }, [selectedShift]);

    // Submission dipindah ke step Pay

    // Show skeleton loader while loading
    if (isLoading) {
        return <SkeletonLoader />;
    }

    // Show only holiday message if it's holiday
    if (isHoliday && holidayInfo) {
        return (
            <div className="mx-auto max-w-[1280px] px-4 lg:px-8 py-8">
                <div className="w-full bg-white border border-[var(--card-border)] rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.10)] overflow-hidden">
                    {/* Holiday Message - Full Screen */}
                    <div className="px-8 py-16 text-center">
                        <div className="flex flex-col items-center gap-6">
                            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
                                <span className="text-red-600 text-4xl">🚫</span>
                            </div>
                            <div className="max-w-2xl">
                                <h1 className="text-4xl font-bold text-red-800 mb-4">
                                    Maaf kami sedang libur
                                </h1>
                                <p className="text-xl text-red-700 mb-6">
                                    sampai tanggal {formatDate(holidayInfo.end_date)}
                                </p>
                                <p className="text-lg text-gray-600">
                                    untuk info selanjutnya pantau terus instagram kami <span className="font-semibold text-gray-800">@the__room19</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-[1280px] px-4 lg:px-8 py-8">
            {/* Main Card Container */}
            <div className="w-full bg-white border border-[var(--card-border)] rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.10)] overflow-hidden">
                {/* Card Header */}
                <div className="px-6 py-4 border-b border-[var(--divider)]">
                    <h2 className="text-2xl font-semibold text-[var(--ink-base)]">Booking Disini</h2>
                </div>
                
                {/* Card Content */}
                <div className="p-6">
                    {/* Form Controls */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1000px] mb-6">
                        {/* Date Picker */}
                        <div className="relative">
                            <label className="block text-sm font-medium text-[var(--ink-base)] mb-3">
                                <Calendar className="w-4 h-4 inline mr-2" />
                                Pilih Tanggal Booking
                            </label>
                            <div className="relative">
                                <input 
                                    type="date" 
                                    value={selectedDate}
                                    onChange={(e) => {
                                        const selectedValue = e.target.value;
                                        const today = getTodayLocal();
                                        // Prevent selecting past dates
                                        if (selectedValue >= today) {
                                            setSelectedDate(selectedValue);
                                        }
                                    }}
                                    min={getTodayLocal()}
                                    className="w-full px-4 py-3 bg-white border-2 border-[#E5E7EB] rounded-[12px] text-[var(--ink-base)] focus:border-[var(--brand-yellow)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)]/20 transition-all duration-200 cursor-pointer shadow-sm hover:border-[var(--brand-yellow)]/50"
                                />
                                
                            </div>
                        </div>

                        

                        {/* Shift Selector */}
                        <div className="relative">
                            <label className="block text-sm font-medium text-[var(--ink-base)] mb-3">
                                <Clock className="w-4 h-4 inline mr-2" />
                                Pilih Shift
                            </label>
                            <div className="relative">
                                {(() => {
                                    const now = getNowWIB();
                                    const isClosedToday = isTodayWIB(selectedDate) && (now.getHours() > 22 || (now.getHours() === 22 && now.getMinutes() >= 0));
                                    return (
                                        <select 
                                            value={selectedShift}
                                            onChange={(e) => setSelectedShift(e.target.value)}
                                            disabled={isClosedToday}
                                            className={`w-full px-4 py-3 bg-white border-2 border-[#E5E7EB] rounded-[12px] text-[var(--ink-base)] focus:border-[var(--brand-yellow)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)]/20 transition-all duration-200 appearance-none shadow-sm hover:border-[var(--brand-yellow)]/50 ${isClosedToday ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                                        >
                                            <option value="A" disabled={isShiftDisabled('A', selectedDate)} className={isShiftDisabled('A', selectedDate) ? 'opacity-50' : ''}>Shift A (10:00 - 14:00)</option>
                                            <option value="B" disabled={isShiftDisabled('B', selectedDate)} className={isShiftDisabled('B', selectedDate) ? 'opacity-50' : ''}>Shift B (14:00 - 18:00)</option>
                                            <option value="C" disabled={isShiftDisabled('C', selectedDate)} className={isShiftDisabled('C', selectedDate) ? 'opacity-50' : ''}>Shift C (18:00 - 22:00)</option>
                                        </select>
                                    );
                                })()}
                                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[var(--ink-subtle)] pointer-events-none" />
                            </div>
                        </div>

                        {/* Category Selector */}
                        <div className="relative">
                            <label className="block text-sm font-medium text-[var(--ink-base)] mb-3">
                                <Users className="w-4 h-4 inline mr-2" />
                                Pilih Kategori
                            </label>
                            <div className="relative">
                                <select 
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                    className="w-full px-4 py-3 bg-white border-2 border-[#E5E7EB] rounded-[12px] text-[var(--ink-base)] focus:border-[var(--brand-yellow)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)]/20 transition-all duration-200 cursor-pointer appearance-none shadow-sm hover:border-[var(--brand-yellow)]/50"
                                >
                                    <option value="umum">
                                        Umum ({isTwoShiftBooking ? 'Rp 60.000' : 'Rp 35.000'})
                                    </option>
                                    <option value="pelajar">
                                        Pelajar ({isTwoShiftBooking ? 'Rp 40.000' : 'Rp 25.000'})
                                    </option>
                                </select>
                                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[var(--ink-subtle)] pointer-events-none" />
                            </div>
                        </div>
                    </div>

                    {/* Two Shift Booking Toggle */}
                    <div className="mb-6">
                        {/* Price Reminder */}
                        <div className="mb-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                <p className="text-sm text-blue-700">
                                    <span className="font-medium">Harga Booking 2 Shift:</span> Pelajar Rp 40.000 • Umum Rp 60.000
                                </p>
                            </div>
                        </div>
                        
                        <div className="bg-white border-2 border-[#E5E7EB] rounded-[12px] p-4 shadow-sm">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Clock className="w-5 h-5 text-[var(--brand-yellow)]" />
                                    <div>
                                        <h3 className="text-sm font-medium text-[var(--ink-base)]">
                                            Booking 2 Shift
                                        </h3>
                                        <p className="text-xs text-gray-600">
                                            {isTwoShiftBooking 
                                                ? `Harga khusus: ${selectedCategory === 'umum' ? 'Rp 60.000' : 'Rp 40.000'} untuk shift ${selectedShift} dan ${getSecondShift(selectedShift) || 'tidak tersedia'}`
                                                : 'Booking untuk 1 shift saja'
                                            }
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            // Can't enable 2-shift booking if selected shift is C
                                            if (selectedShift === 'C' && !isTwoShiftBooking) {
                                                return;
                                            }
                                            setIsTwoShiftBooking(!isTwoShiftBooking);
                                        }}
                                        disabled={selectedShift === 'C'}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)] focus:ring-offset-2 ${
                                            isTwoShiftBooking ? 'bg-[var(--brand-yellow)]' : 'bg-gray-200'
                                        } ${selectedShift === 'C' ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                                    >
                                        <span
                                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                                isTwoShiftBooking ? 'translate-x-6' : 'translate-x-1'
                                            }`}
                                        />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Warning for Shift C */}
                    {selectedShift === 'C' && (
                        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                            <div className="flex items-center gap-2 text-yellow-700">
                                <Clock className="w-4 h-4" />
                                <span className="text-sm font-medium">Booking 2 shift tidak tersedia untuk Shift C</span>
                            </div>
                            <p className="text-xs text-yellow-600 mt-1">Shift C adalah shift terakhir, tidak ada shift berikutnya untuk booking 2 shift.</p>
                        </div>
                    )}

                    {/* Booking Indicator */}
                    {selectedSeats.length > 0 && (
                        <div className="mb-6 p-4 bg-[var(--brand-yellow)] rounded-[12px] shadow-sm">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-5 h-5 text-black" />
                                <span className="text-black font-medium">
                                    Kamu akan Booking {isTwoShiftBooking ? `Shift ${selectedShift} dan ${getSecondShift(selectedShift) || 'tidak tersedia'}` : `Shift ${selectedShift}`} seat {selectedSeat?.seat_number} ({selectedCategory}) pada tanggal {formatDate(selectedDate)} - Rp {totalPrice.toLocaleString('id-ID')}
                                </span>
                            </div>
                        </div>
                    )}
                    <h3 className="text-xl font-semibold text-[var(--ink-base)]">Pilih Seat</h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Left Side - Seat Selection */}
                        <div className="space-y-6">
                            {/* Room Layout Container */}
                            <div className="w-full flex justify-center">
                                <div className="bg-gray-100 border-4 border-black rounded-lg p-6 relative" style={{ height: '350px', width: '600px' }}>
                                    {/* Gray Rails */}
                                    <div className="absolute left-2 top-4 bottom-4 w-2 bg-gray-300 rounded"></div>
                                    <div className="absolute right-2 top-4 bottom-4 w-2 bg-gray-300 rounded"></div>
                                    <div className="absolute left-8 right-8 top-2 h-2 bg-gray-300 rounded"></div>
                                    <div className="absolute left-8 right-8 bottom-2 h-2 bg-gray-300 rounded"></div>

                                    {/* FRONT DESK */}
                                    <div className="absolute top-8 right-14 bg-gray-300 border border-gray-500 rounded px-3 py-1 text-xs font-bold text-gray-700">
                                        FRONT DESK
                                    </div>

                                    {/* Top Row (4 seats) */}
                                    <div className="absolute top-12 left-1/2 transform -translate-x-1/2 flex gap-10">
                                        {seats.slice(0, 4).map((seat) => (
                                            <div key={seat.id} className="text-center">
                                                <button
                                                    onClick={() => handleSeatClick(seat.id)}
                                                    className={getSeatButtonClass(seat)}
                                                    disabled={seat.reserved || (isTodayWIB(selectedDate) && (getNowWIB().getHours() > 22 || (getNowWIB().getHours() === 22 && getNowWIB().getMinutes() >= 0)))}
                                                    title={getSeatTooltip(seat)}
                                                >
                                                    <div className={`w-4 h-4 rounded-sm border-2 ${getSeatStyle(seat)}`}></div>
                                                </button>
                                                <span className="text-[10px] font-bold mt-1 block text-green-500">
                                                    {seat.seat_number}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Middle Top Row (6 seats) */}
                                    <div className="absolute top-24 left-1/2 transform -translate-x-1/2 flex gap-1">
                                        {seats.slice(4, 10).map((seat) => (
                                            <div key={seat.id} className="text-center">
                                                <button
                                                    onClick={() => handleSeatClick(seat.id)}
                                                    className={getSeatButtonClass(seat)}
                                                    disabled={seat.reserved || (isTodayWIB(selectedDate) && (getNowWIB().getHours() > 22 || (getNowWIB().getHours() === 22 && getNowWIB().getMinutes() >= 0)))}
                                                    title={getSeatTooltip(seat)}
                                                >
                                                    <div className={`w-4 h-4 rounded-sm border-2 ${getSeatStyle(seat)}`}></div>
                                                </button>
                                                <span className="text-[10px] font-bold mt-1 block text-green-500">
                                                    {seat.seat_number}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Left Side (2 seats) */}
                                    <div className="absolute left-1 sm:left-32 top-1/2 transform -translate-y-1/2 flex flex-col gap-3">
                                        {seats.slice(10, 12).map((seat) => (
                                            <div key={seat.id} className="text-center">
                                                <button
                                                    onClick={() => handleSeatClick(seat.id)}
                                                    className={getSeatButtonClass(seat)}
                                                    disabled={seat.reserved || (isTodayWIB(selectedDate) && (getNowWIB().getHours() > 22 || (getNowWIB().getHours() === 22 && getNowWIB().getMinutes() >= 0)))}
                                                    title={getSeatTooltip(seat)}
                                                >
                                                    <div className={`w-4 h-4 rounded-sm border-2 ${getSeatStyle(seat)}`}></div>
                                                </button>
                                                <span className="text-[10px] font-bold mt-1 block text-green-500">
                                                    {seat.seat_number}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Right Side (2 seats) */}
                                    <div className="absolute right-1 sm:right-32 top-1/2 transform -translate-y-1/2 flex flex-col gap-3">
                                        {seats.slice(12, 14).map((seat) => (
                                            <div key={seat.id} className="text-center">
                                                <button
                                                    onClick={() => handleSeatClick(seat.id)}
                                                    className={getSeatButtonClass(seat)}
                                                    disabled={seat.reserved || (isTodayWIB(selectedDate) && (getNowWIB().getHours() > 22 || (getNowWIB().getHours() === 22 && getNowWIB().getMinutes() >= 0)))}
                                                    title={getSeatTooltip(seat)}
                                                >
                                                    <div className={`w-4 h-4 rounded-sm border-2 ${getSeatStyle(seat)}`}></div>
                                                </button>
                                                <span className="text-[10px] font-bold mt-1 block text-green-500">
                                                    {seat.seat_number}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Central Table */}
                                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gray-400 rounded-lg w-54 h-12 shadow-inner">
                                    </div>

                                    {/* Bottom Row (6 seats) */}
                                    <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 flex gap-1">
                                        {seats.slice(14, 20).map((seat) => (
                                            <div key={seat.id} className="text-center">
                                                <button
                                                    onClick={() => handleSeatClick(seat.id)}
                                                    className={getSeatButtonClass(seat)}
                                                    disabled={seat.reserved}
                                                    title={getSeatTooltip(seat)}
                                                >
                                                    <div className={`w-4 h-4 rounded-sm border-2 ${getSeatStyle(seat)}`}></div>
                                                </button>
                                                <span className="text-[10px] font-bold mt-1 block text-green-500">
                                                    {seat.seat_number}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                    
                                    
                                </div>
                            </div>
                            <div className="mt-3 flex items-center gap-6 text-sm">
                            <div className="flex items-center gap-2">
                                <span className="inline-block w-3.5 h-3.5 rounded-sm bg-green-500 border border-green-600" />
                                <span className="text-[var(--ink-base)]">Available</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="inline-block w-3.5 h-3.5 rounded-sm bg-red-600 border border-red-600" />
                                <span className="text-[var(--ink-base)]">Booked</span>
                            </div>
                        </div>
                        
                        {/* System Closed Message */}
                        {isTodayWIB(selectedDate) && (getNowWIB().getHours() > 22 || (getNowWIB().getHours() === 22 && getNowWIB().getMinutes() >= 0)) && (
                            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                                <div className="flex items-center gap-2 text-red-700">
                                    <Clock className="w-4 h-4" />
                                    <span className="text-sm font-medium">Sistem sudah tutup (setelah jam 22:00 WIB)</span>
                                </div>
                                <p className="text-xs text-red-600 mt-1">Booking tidak tersedia pada jam ini. Pilih tanggal yang lain atau Silakan coba lagi besok.</p>
                            </div>
                        )}
                        </div>
                        

                        {/* Right Side - Booking Details */}
                        <div className="space-y-6">
                            {/* Shuttle Information */}
                            <div className="space-y-4">
                                <h3 className="text-xl font-semibold text-[var(--ink-base)]">Harga Seat</h3>
                                {!selectedSeat && (
                                    <div className="text-sm text-[var(--ink-subtle)] mt-1">
                                        Pilih seat terlebih dahulu
                                    </div>
                                )}
                                
                                {selectedSeat && (
                                    <div className="bg-gray-50 rounded-lg p-4">
                                        <div className="text-lg font-medium text-[var(--ink-base)]">
                                            Seat {selectedSeat.seat_number} : Rp {totalPrice.toLocaleString('id-ID')}
                                        </div>
                                        <div className="text-sm text-gray-600 mt-1">
                                            {selectedSeats.length} seats • {selectedCategory === 'umum' ? 'Umum' : 'Pelajar'} • {isTwoShiftBooking ? `Shift ${selectedShift} + ${getSecondShift(selectedShift) || 'tidak tersedia'}` : `Shift ${selectedShift}`} (Rp {getSeatPrice().toLocaleString('id-ID')}/seat)
                                        </div>
                                    </div>
                                )}

                                {/* Route */}
                                <div className="flex items-center gap-4">
                                
                                </div>

                                {/* Time */}
                             
                            </div>

                            {/* Passenger Details */}
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg font-semibold text-[var(--ink-base)]">Details</h3>
                                </div>

                                

                                {/* Form Fields */}
                                <div className="space-y-4">
                                    <div className="relative">
                                        <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                                            <User className="w-5 h-5 text-[var(--brand-yellow)]" />
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="Nama Lengkap"
                                            value={passengerInfo.fullName}
                                            onChange={(e) => handleInputChange('fullName', e.target.value)}
                                            required
                                            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[var(--brand-yellow)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)]/20 transition-all"
                                        />
                                    </div>

                                    <div className="relative">
                                        <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                                            <Phone className="w-5 h-5 text-[var(--brand-yellow)]" />
                                        </div>
                                        <input
                                            type="tel"
                                            placeholder="Masukkan nomor hp"
                                            value={passengerInfo.phoneNumber}
                                            onChange={(e) => {
                                                const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 18);
                                                handleInputChange('phoneNumber', digitsOnly);
                                            }}
                                            maxLength={18}
                                            inputMode="numeric"
                                            pattern="[0-9]*"
                                            required
                                            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[var(--brand-yellow)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)]/20 transition-all"
                                        />
                                    </div>
                                    <div className="relative">
                                        <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                                            <Mail className="w-5 h-5 text-[var(--brand-yellow)]" />
                                        </div>
                                        <input
                                            type="email"
                                            placeholder="Masukkan email"
                                            value={(passengerInfo as any).email || ''}
                                            onChange={(e) => handleInputChange('email' as any, e.target.value)}
                                            required
                                            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[var(--brand-yellow)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)]/20 transition-all"
                                        />
                                    </div>

                                    {/* Document Upload Field - Only for Pelajar */}
                                    {selectedCategory === 'pelajar' ? (
                                    <div className="space-y-2">
                                        {/* Upload Indicator */}
                                        <div className="flex items-center gap-2 text-sm font-medium text-[var(--ink-base)]">
                                            <FileImage className="w-4 h-4 text-[var(--brand-yellow)]" />
                                            <span>
                                                    Upload Kartu Pelajar (Max 1MB)
                                            </span>
                                        </div>
                                        
                                        <div className="relative">
                                            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                                                <FileImage className="w-5 h-5 text-[var(--brand-yellow)]" />
                                            </div>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleFileChange}
                                                required
                                                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[var(--brand-yellow)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)]/20 transition-all cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[var(--brand-yellow)] file:text-black hover:file:bg-[var(--brand-yellow-hover)] file:cursor-pointer"
                                            />
                                        </div>
                                            
                                            {/* Pesan khusus untuk pelajar */}
                                            <div className="text-xs text-blue-600 bg-blue-50 p-2 rounded-lg border border-blue-200">
                                                💡 Unggah kartu pelajar/KTM kamu ya untuk verifikasi!
                                        </div>
                                        
                                        {passengerInfo.documentImage && (
                                            <div className="text-xs text-green-600 flex items-center gap-1">
                                                <FileImage className="w-3 h-3" />
                                                File berhasil diupload: {passengerInfo.documentImage.name}
                                            </div>
                                        )}

                                        {previewUrl && (
                                            <div className="mt-3 flex items-center gap-4 p-3 bg-white border-2 border-[#E5E7EB] rounded-[12px] shadow-sm">
                                                <img
                                                    src={previewUrl}
                                                    alt="Preview dokumen"
                                                    className="w-40 h-28 object-cover rounded-[10px] shadow-[0_8px_18px_rgba(0,0,0,0.12)]"
                                                />
                                                <div className="flex-1">
                                                    <div className="text-[14px] font-medium text-[var(--ink-base)]">
                                                        {passengerInfo.documentImage?.name}
                                                    </div>
                                                    <div className="text-[12px] text-[var(--ink-subtle)]">
                                                        {(passengerInfo.documentImage ? (passengerInfo.documentImage.size / 1024).toFixed(1) : '0')} KB
                                                    </div>
                                                    <div className="mt-2 flex items-center gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setPreviewUrl(null);
                                                                handleInputChange('documentImage', null);
                                                            }}
                                                            className="px-3 py-1.5 rounded-[8px] bg-gray-200 text-[var(--ink-base)] hover:bg-gray-300 transition-colors cursor-pointer text-sm"
                                                        >
                                                            Hapus
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    ) : null}
                                </div>

                                {/* Next Button */}
                                <button
                                    onClick={onContinueToReview}
                                    disabled={
                                        !passengerInfo.fullName || 
                                        !passengerInfo.phoneNumber || 
                                        !(passengerInfo as any).email || 
                                        (selectedCategory === 'pelajar' && !passengerInfo.documentImage) || 
                                        selectedSeats.length === 0 || 
                                        (isTodayWIB(selectedDate) && (getNowWIB().getHours() > 22 || (getNowWIB().getHours() === 22 && getNowWIB().getMinutes() >= 0))) ||
                                        (isTwoShiftBooking && selectedShift === 'C') || // Can't book 2 shifts if starting from C
                                        isLoading // Disable when loading
                                    }
                                    className={`w-full py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                                        !passengerInfo.fullName || 
                                        !passengerInfo.phoneNumber || 
                                        !(passengerInfo as any).email || 
                                        (selectedCategory === 'pelajar' && !passengerInfo.documentImage) || 
                                        selectedSeats.length === 0 || 
                                        (isTodayWIB(selectedDate) && (getNowWIB().getHours() > 22 || (getNowWIB().getHours() === 22 && getNowWIB().getMinutes() >= 0))) ||
                                        (isTwoShiftBooking && selectedShift === 'C') ||
                                        isLoading
                                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-50'
                                            : 'bg-[var(--brand-yellow)] text-black hover:bg-[var(--brand-yellow-hover)] cursor-pointer'
                                    }`}
                                >
                                    {isLoading && <Loader2 className="w-5 h-5 animate-spin" />}
                                    {isLoading ? 'Memproses...' : buttonText}
                                </button>
                            </div>
                        </div>
                        
                    </div>
                    
                </div>
            </div>
        </div>
    );
}
