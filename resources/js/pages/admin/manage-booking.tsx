import React, { useState, useEffect } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import { Check, X, Eye, MoreVertical, Search, Filter, Calendar, Bell, XCircle } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { manageBooking } from '@/routes';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import Swal from 'sweetalert2';

// Function to format date to DD-MM-YYYY
const formatDateToDDMMYYYY = (dateString: string): string => {
  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};

// New Booking Alert Component
const NewBookingAlert = ({ 
  show, 
  count, 
  onClose 
}: { 
  show: boolean; 
  count: number; 
  onClose: () => void; 
}) => {
  if (!show) return null;

  return (
    <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-right-5 duration-300">
      <div className="bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg border border-green-600 max-w-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0">
              <Bell className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h4 className="font-semibold text-sm">Ada Booking Baru!</h4>
              <p className="text-xs opacity-90">
                {count} booking baru telah ditambahkan
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 ml-3 text-white hover:text-gray-200 transition-colors"
          >
            <XCircle className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

// Skeleton Loading Component untuk Manage Booking
const ManageBookingSkeleton = () => {
  return (
    <div className="px-6 lg:px-8 py-6">
      {/* Header Skeleton */}
      <div className="flex items-end gap-3">
        <div className="h-8 bg-gray-200 rounded animate-pulse w-48"></div>
      </div>

      {/* Seat Layout Preview Skeleton */}
      <div className="mt-4 w-full bg-white dark:bg-neutral-900 border border-[#E5E7EB] dark:border-sidebar-border rounded-[16px] p-6 space-y-5">
        <div className="h-6 bg-gray-200 rounded animate-pulse w-32"></div>
        
        {/* Form Controls Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[600px]">
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded animate-pulse w-24"></div>
            <div className="h-10 bg-gray-200 rounded-[12px] animate-pulse"></div>
          </div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded animate-pulse w-20"></div>
            <div className="h-10 bg-gray-200 rounded-[12px] animate-pulse"></div>
          </div>
        </div>
        
        {/* Date and Shift Indicators Skeleton */}
        <div className="w-full flex justify-center">
          <div className="flex flex-wrap gap-2">
            <div className="h-8 bg-gray-200 rounded-[8px] animate-pulse w-32"></div>
            <div className="h-8 bg-gray-200 rounded-[8px] animate-pulse w-40"></div>
          </div>
        </div>
        
        {/* Room Layout Skeleton */}
        <div className="w-full flex justify-center">
          <div className="bg-gray-100 dark:bg-neutral-800 border-4 border-gray-300 rounded-lg p-6 relative animate-pulse" style={{ height: '350px', width: '600px' }}>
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
            <div className="absolute top-12 left-1/2 -translate-x-1/2 flex gap-10">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="text-center">
                  <div className="w-4 h-4 bg-gray-300 rounded-sm border-2 border-gray-400 animate-pulse"></div>
                  <div className="h-3 bg-gray-300 rounded animate-pulse w-4 mt-1"></div>
                </div>
              ))}
            </div>

            {/* Middle Top Row */}
            <div className="absolute top-24 left-1/2 -translate-x-1/2 flex gap-1">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="text-center">
                  <div className="w-4 h-4 bg-gray-300 rounded-sm border-2 border-gray-400 animate-pulse"></div>
                  <div className="h-3 bg-gray-300 rounded animate-pulse w-4 mt-1"></div>
                </div>
              ))}
            </div>

            {/* Left Side */}
            <div className="absolute left-1 sm:left-32 top-1/2 -translate-y-1/2 flex flex-col gap-3">
              {[1, 2].map((i) => (
                <div key={i} className="text-center">
                  <div className="w-4 h-4 bg-gray-300 rounded-sm border-2 border-gray-400 animate-pulse"></div>
                  <div className="h-3 bg-gray-300 rounded animate-pulse w-4 mt-1"></div>
                </div>
              ))}
            </div>

            {/* Right Side */}
            <div className="absolute right-1 sm:right-32 top-1/2 -translate-y-1/2 flex flex-col gap-3">
              {[1, 2].map((i) => (
                <div key={i} className="text-center">
                  <div className="w-4 h-4 bg-gray-300 rounded-sm border-2 border-gray-400 animate-pulse"></div>
                  <div className="h-3 bg-gray-300 rounded animate-pulse w-4 mt-1"></div>
                </div>
              ))}
            </div>

            {/* Central Table */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-400 rounded-lg w-54 h-12 shadow-inner"></div>

            {/* Bottom Row */}
            <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-1">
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
        <div className="flex items-center gap-6 text-sm mt-3">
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

      {/* Table Skeleton */}
      <div className="mt-6 bg-white dark:bg-neutral-900 rounded-[16px] shadow-[0_8px_24px_rgba(15,23,42,0.08)] border border-[#E5E7EB] dark:border-sidebar-border">
        {/* Table Header Skeleton */}
        <div className="px-6 py-4 border-b border-[#E5E7EB] dark:border-sidebar-border">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="h-4 bg-gray-200 rounded animate-pulse w-32"></div>
            
            {/* Search and Filter Skeleton */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="h-10 bg-gray-200 rounded-[8px] animate-pulse w-64"></div>
              <div className="h-10 bg-gray-200 rounded-[8px] animate-pulse w-40"></div>
              <div className="h-10 bg-gray-200 rounded-[8px] animate-pulse w-32"></div>
            </div>
          </div>
        </div>

        {/* Table Content Skeleton */}
        <div className="w-full overflow-x-auto">
          <table className="w-full table-auto min-w-[1000px]">
            <thead>
              <tr className="border-b border-[#E5E7EB] dark:border-sidebar-border">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
                  <th key={i} className="px-6 py-3">
                    <div className="h-3 bg-gray-200 rounded animate-pulse w-16"></div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map((row) => (
                <tr key={row} className={`border-b border-[#E5E7EB] dark:border-sidebar-border last:border-0 ${row % 2 === 1 ? 'bg-gray-50 dark:bg-neutral-900/40' : ''}`}>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((col) => (
                    <td key={col} className="px-6 py-5">
                      <div className="h-4 bg-gray-200 rounded animate-pulse w-20"></div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Skeleton */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 px-6 py-4">
          <div className="h-4 bg-gray-200 rounded animate-pulse w-48"></div>
          <div className="flex items-center gap-2">
            <div className="h-9 bg-gray-200 rounded-[10px] animate-pulse w-20"></div>
            <div className="h-9 bg-gray-200 rounded-[10px] animate-pulse w-9"></div>
            <div className="h-9 bg-gray-200 rounded-[10px] animate-pulse w-9"></div>
            <div className="h-9 bg-gray-200 rounded-[10px] animate-pulse w-20"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

type Booking = {
  id: number;
  invoice_number: string;
  full_name: string;
  phone_number: string;
  email?: string;
  booking_date: string;
  shift: string;
  shift_display?: string;
  all_shifts?: string[];
  seat_id: number;
  seat_display?: string;
  all_seats?: number[];
  category: string;
  status: 'pending' | 'paid' | 'confirmed' | 'rejected' | 'cancelled' | 'mixed';
  document_url?: string | null;
  payment_proof_url?: string | null;
  user_id?: number | null;
  is_admin_booking?: boolean; // true means admin booking
  is_two_shift_booking?: boolean;
  booking_count?: number;
  all_booking_ids?: number[];
  created_at?: string; // Timestamp when booking was created
  updated_at?: string; // Timestamp when booking was last updated
};

export default function ManageBooking() {
  const { bookings } = usePage().props as any;
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewTitle, setPreviewTitle] = useState<string>('Preview');
  const todayLocal = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(todayLocal);
  const [selectedShift, setSelectedShift] = useState<'A' | 'B' | 'C'>('A');
  const [seats, setSeats] = useState(Array.from({ length: 20 }, (_, i) => ({ id: i + 1, seat_number: String(i + 1).padStart(2, '0'), reserved: false })));
  const [isLoading, setIsLoading] = useState(true);
  const [isSeatsLoading, setIsSeatsLoading] = useState(false);
  
  // Search and Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
  
  // New booking alert states
  const [showNewBookingAlert, setShowNewBookingAlert] = useState(false);
  const [newBookingCount, setNewBookingCount] = useState(0);
  const [lastBookingCount, setLastBookingCount] = useState(0);
  
  // Reschedule modal states
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [selectedBookingForReschedule, setSelectedBookingForReschedule] = useState<Booking | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleShift, setRescheduleShift] = useState('');
  const [rescheduleSeatId, setRescheduleSeatId] = useState<number | null>(null);
  const [availableSeatsForReschedule, setAvailableSeatsForReschedule] = useState<number[]>([]);
  const [isLoadingRescheduleSeats, setIsLoadingRescheduleSeats] = useState(false);
  const getSeatClasses = (reserved: boolean) =>
    reserved
      ? 'w-4 h-4 rounded-sm border-2 bg-red-500 border-red-600'
      : 'w-4 h-4 rounded-sm border-2 bg-green-500 border-green-600';
  const getShiftTime = (shift: string) => {
    switch (shift) {
      case 'A': return '10:00 - 14:00';
      case 'B': return '14:00 - 18:00';
      case 'C': return '18:00 - 22:00';
      default: return '';
    }
  };

  // Function to check if booking is new (created within last 1 hour in WIB timezone)
  const isNewBooking = (booking: Booking) => {
    // Get current time in WIB (UTC+7)
    const now = new Date();
    const wibOffset = 7 * 60; // WIB is UTC+7
    const wibTime = new Date(now.getTime() + (wibOffset * 60 * 1000));
    
    // Get booking time in WIB
    const bookingTime = new Date(booking.created_at || booking.updated_at || Date.now());
    const bookingWibTime = new Date(bookingTime.getTime() + (wibOffset * 60 * 1000));
    
    // Calculate difference in minutes
    const diffInMinutes = (wibTime.getTime() - bookingWibTime.getTime()) / (1000 * 60);
    
    // Badge "NEW" hilang setelah 1 jam ATAU ketika status sudah bukan "pending"
    const isWithinOneHour = diffInMinutes <= 60; // 1 jam
    const isStillPending = booking.status === 'pending';
    
    return isWithinOneHour && isStillPending;
  };

  // Function to format date and time to Asia/Jakarta timezone
  const formatDateTimeWIB = (dateString: string) => {
    const date = new Date(dateString);
    
    // Format using toLocaleString with Asia/Jakarta timezone
    const options: Intl.DateTimeFormatOptions = {
      timeZone: 'Asia/Jakarta',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    };
    
    const formatted = date.toLocaleString('en-GB', options);
    // Convert from DD/MM/YYYY, HH:MM:SS to DD-MM-YYYY HH:MM:SS
    const [datePart, timePart] = formatted.split(', ');
    const [day, month, year] = datePart.split('/');
    
    return `${day}-${month}-${year} ${timePart} WIB`;
  };
  // Initial loading effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // New booking detection effect
  useEffect(() => {
    if (!bookings?.data || isLoading) return;
    
    const currentBookingCount = bookings.data.length;
    
    // Check if there are new bookings (only after initial load)
    if (lastBookingCount > 0 && currentBookingCount > lastBookingCount) {
      const newCount = currentBookingCount - lastBookingCount;
      setNewBookingCount(newCount);
      setShowNewBookingAlert(true);
      
      // Auto hide alert after 5 seconds
      const timer = setTimeout(() => {
        setShowNewBookingAlert(false);
      }, 5000);
      
      return () => clearTimeout(timer);
    }
    
    // Update last booking count
    setLastBookingCount(currentBookingCount);
  }, [bookings?.data, isLoading, lastBookingCount]);

  // Filter and search effect
  useEffect(() => {
    if (!bookings?.data) return;
    
    let filtered = bookings.data;
    
    // Search filter
    if (searchTerm.trim()) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter((booking: Booking) => 
        booking.invoice_number.toLowerCase().includes(searchLower) ||
        booking.full_name.toLowerCase().includes(searchLower) ||
        booking.phone_number.toLowerCase().includes(searchLower) ||
        (booking.email && booking.email.toLowerCase().includes(searchLower)) ||
        booking.booking_date.toLowerCase().includes(searchLower) ||
        booking.shift.toLowerCase().includes(searchLower) ||
        booking.seat_id.toString().includes(searchLower) ||
        booking.category.toLowerCase().includes(searchLower) ||
        booking.status.toLowerCase().includes(searchLower)
      );
    }
    
    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter((booking: Booking) => booking.status === statusFilter);
    }
    
    // Category filter
    if (categoryFilter !== 'all') {
      filtered = filtered.filter((booking: Booking) => booking.category === categoryFilter);
    }
    
    setFilteredBookings(filtered);
  }, [bookings?.data, searchTerm, statusFilter, categoryFilter]);

  // Seat loading effect
  React.useEffect(() => {
    const run = async () => {
      setIsSeatsLoading(true);
      try {
        const params = new URLSearchParams({ date: selectedDate, shift: selectedShift });
        const res = await fetch(`/api/seats?${params.toString()}`, { headers: { Accept: 'application/json' } });
        if (!res.ok) return;
        const json = await res.json();
        const reservedSet = new Set<number>((json?.data || []).filter((s: any) => s.reserved).map((s: any) => Number(s.id)));
        setSeats(prev => prev.map(s => ({ ...s, reserved: reservedSet.has(s.id) })));
      } catch {}
      finally {
        // Add minimum loading time for better UX
        setTimeout(() => {
          setIsSeatsLoading(false);
        }, 500);
      }
    };
    run();
  }, [selectedDate, selectedShift]);

  // Custom SweetAlert configuration
  const getSwalConfig = () => {
    const isDark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
    return {
      customClass: {
        popup: 'swal-popup-custom',
        title: 'swal-title-custom',
        content: 'swal-content-custom',
        confirmButton: 'swal-confirm-custom',
        cancelButton: 'swal-cancel-custom',
        input: 'swal-input-custom'
      },
      background: isDark ? '#171717' : '#ffffff',
      color: isDark ? '#f3f4f6' : '#1f2937',
      buttonsStyling: false,
      showClass: {
        popup: 'animate__animated animate__fadeInDown animate__faster'
      },
      hideClass: {
        popup: 'animate__animated animate__fadeOutUp animate__faster'
      }
    } as const;
  };

  const updateStatus = async (id: number, status: Booking['status'], rejectionReason?: string) => {
    const form = new FormData();
    form.append('status', status);
    if (rejectionReason) {
      form.append('rejection_reason', rejectionReason);
    }
    
    try {
      const response = await fetch(`/manage-booking/${id}/status`, { 
        method: 'POST', 
        body: form, 
        headers: { 
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
        },
        credentials: 'same-origin'
      });
      
      if (response.ok) {
        router.reload({ only: ['bookings'] });
      } else {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
        console.error('Update status error:', errorData);
        Swal.fire({
          ...getSwalConfig(),
          icon: 'error',
          title: 'Gagal!',
          text: errorData.error || 'Gagal mengupdate status booking',
          confirmButtonText: 'OK',
          confirmButtonColor: '#ef4444'
        });
      }
    } catch (error) {
      console.error('Error updating status:', error);
      Swal.fire({
        ...getSwalConfig(),
        icon: 'error',
        title: 'Error!',
        text: 'Terjadi kesalahan saat mengupdate status',
        confirmButtonText: 'OK',
        confirmButtonColor: '#ef4444'
      });
    }
  };

  // Function to show confirm booking popup
  const showConfirmPopup = (booking: Booking) => {
    Swal.fire({
      ...getSwalConfig(),
      icon: 'question',
      title: 'Konfirmasi Booking',
      html: `
        <div class="text-left space-y-3">
          <p class="text-gray-600">Apakah Anda yakin ingin mengkonfirmasi booking ini?</p>
          <div class="bg-gray-50 p-4 rounded-lg space-y-2">
            <div class="flex justify-between">
              <span class="font-medium">Invoice:</span>
              <span>${booking.invoice_number}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-medium">Nama:</span>
              <span>${booking.full_name}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-medium">Seat:</span>
              <span>${booking.seat_id}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-medium">Tanggal:</span>
              <span>${formatDateToDDMMYYYY(booking.booking_date)}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-medium">Shift:</span>
              <span>${booking.shift_display || booking.shift}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-medium">Kategori:</span>
              <span class="capitalize">${booking.category}</span>
            </div>
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Ya, Konfirmasi',
      cancelButtonText: 'Batal',
      confirmButtonColor: '#10b981',
      cancelButtonColor: '#6b7280',
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        updateStatus(booking.id, 'confirmed');
        Swal.fire({
          ...getSwalConfig(),
          icon: 'success',
          title: 'Berhasil!',
          text: 'Booking berhasil dikonfirmasi',
          confirmButtonText: 'OK',
          confirmButtonColor: '#10b981',
          timer: 2000,
          timerProgressBar: true
        });
      }
    });
  };

  // Function to show reject booking popup
  const showRejectPopup = (booking: Booking) => {
    Swal.fire({
      ...getSwalConfig(),
      icon: 'warning',
      title: 'Tolak Booking',
      html: `
        <div class="text-left space-y-3">
          <p class="text-gray-600">Apakah Anda yakin ingin menolak booking ini?</p>
          <div class="bg-gray-50 p-4 rounded-lg space-y-2">
            <div class="flex justify-between">
              <span class="font-medium">Invoice:</span>
              <span>${booking.invoice_number}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-medium">Nama:</span>
              <span>${booking.full_name}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-medium">Seat:</span>
              <span>${booking.seat_id}</span>
            </div>
          </div>
        </div>
      `,
      input: 'textarea',
      inputPlaceholder: 'Masukkan alasan penolakan...',
      inputAttributes: {
        'aria-label': 'Alasan penolakan'
      },
      showCancelButton: true,
      confirmButtonText: 'Ya, Tolak',
      cancelButtonText: 'Batal',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      reverseButtons: true,
      inputValidator: (value) => {
        if (!value || value.trim().length < 5) {
          return 'Alasan penolakan minimal 5 karakter!';
        }
      }
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        updateStatus(booking.id, 'rejected', result.value.trim());
        Swal.fire({
          ...getSwalConfig(),
          icon: 'success',
          title: 'Berhasil!',
          text: 'Booking berhasil ditolak',
          confirmButtonText: 'OK',
          confirmButtonColor: '#ef4444',
          timer: 2000,
          timerProgressBar: true
        });
      }
    });
  };

  // Function to show reschedule modal
  const openRescheduleModal = (booking: Booking) => {
    setSelectedBookingForReschedule(booking);
    setRescheduleDate(booking.booking_date);
    setRescheduleShift(booking.shift);
    setRescheduleSeatId(booking.seat_id);
    setShowRescheduleModal(true);
    fetchAvailableSeatsForReschedule(booking.booking_date, booking.shift);
  };

  const fetchAvailableSeatsForReschedule = async (date: string, shift: string) => {
    setIsLoadingRescheduleSeats(true);
    try {
      const response = await fetch(`/api/seats?date=${date}&shift=${shift}`, {
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Response is not JSON');
      }
      
      const data = await response.json();
      console.log('Seat data for reschedule:', data);
      
      // Extract available seat IDs from the response
      const availableSeats = (data?.data || [])
        .filter((seat: any) => !seat.reserved)
        .map((seat: any) => parseInt(seat.id));
      
      console.log('Available seats for reschedule:', availableSeats);
      setAvailableSeatsForReschedule(availableSeats);
    } catch (error) {
      console.error('Error fetching available seats:', error);
      // Fallback: show all seats as available if API fails
      setAvailableSeatsForReschedule(Array.from({ length: 20 }, (_, i) => i + 1));
    } finally {
      setIsLoadingRescheduleSeats(false);
    }
  };

  const handleRescheduleDateChange = (date: string) => {
    setRescheduleDate(date);
    setRescheduleSeatId(null);
    if (rescheduleShift && date) {
      fetchAvailableSeatsForReschedule(date, rescheduleShift);
    } else {
      setAvailableSeatsForReschedule([]);
    }
  };

  const handleRescheduleShiftChange = (shift: string) => {
    setRescheduleShift(shift);
    setRescheduleSeatId(null);
    if (rescheduleDate && shift) {
      fetchAvailableSeatsForReschedule(rescheduleDate, shift);
    } else {
      setAvailableSeatsForReschedule([]);
    }
  };

  const handleRescheduleSubmit = () => {
    if (!selectedBookingForReschedule || !rescheduleDate || !rescheduleShift || !rescheduleSeatId) {
      Swal.fire({
        title: 'Error',
        text: 'Mohon lengkapi semua field',
        icon: 'error',
        confirmButtonText: 'OK'
      });
      return;
    }

    // Tutup modal terlebih dahulu
    setShowRescheduleModal(false);

    const swalConfig = getSwalConfig();
    
    Swal.fire({
      ...swalConfig,
      title: 'Konfirmasi Reschedule',
      html: `
        <div class="text-left space-y-3">
          <div class="bg-gray-50 dark:bg-neutral-800 rounded-lg p-4 space-y-2">
            <div class="flex justify-between">
              <span class="font-medium">Invoice:</span>
              <span>${selectedBookingForReschedule.invoice_number}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-medium">Nama:</span>
              <span>${selectedBookingForReschedule.full_name}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-medium">Tanggal Lama:</span>
              <span>${formatDateToDDMMYYYY(selectedBookingForReschedule.booking_date)}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-medium">Tanggal Baru:</span>
              <span>${formatDateToDDMMYYYY(rescheduleDate)}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-medium">Shift Lama:</span>
              <span>${selectedBookingForReschedule.shift}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-medium">Shift Baru:</span>
              <span>${rescheduleShift}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-medium">Seat Lama:</span>
              <span>${selectedBookingForReschedule.seat_id}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-medium">Seat Baru:</span>
              <span>${rescheduleSeatId}</span>
            </div>
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Ya, Reschedule',
      cancelButtonText: 'Batal',
      confirmButtonColor: '#3b82f6',
      cancelButtonColor: '#6b7280',
      customClass: {
        popup: 'swal-popup-custom',
        title: 'swal-title-custom',
        confirmButton: 'swal-confirm-custom',
        cancelButton: 'swal-cancel-custom',
        htmlContainer: 'swal-html-custom'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        updateBookingReschedule();
      } else {
        // Jika user cancel, buka kembali modal
        setShowRescheduleModal(true);
      }
    });
  };

  const updateBookingReschedule = async () => {
    if (!selectedBookingForReschedule) return;

    try {
      console.log('Reschedule data:', {
        bookingId: selectedBookingForReschedule.id,
        newDate: rescheduleDate,
        newShift: rescheduleShift,
        newSeatId: rescheduleSeatId
      });

      const response = await fetch(`/manage-booking/${selectedBookingForReschedule.id}/reschedule`, {
        method: 'PUT',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
          'X-Requested-With': 'XMLHttpRequest'
        },
        credentials: 'same-origin',
        body: JSON.stringify({
          booking_date: rescheduleDate,
          shift: rescheduleShift,
          seat_id: rescheduleSeatId
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Response is not JSON');
      }

      const data = await response.json();
      
      if (data.success) {
        Swal.fire({
          title: 'Berhasil!',
          text: `Booking berhasil di-reschedule ke tanggal ${formatDateToDDMMYYYY(rescheduleDate)}, shift ${rescheduleShift}, seat ${rescheduleSeatId}`,
          icon: 'success',
          confirmButtonText: 'OK'
        });
        setShowRescheduleModal(false);
        router.reload();
      } else {
        throw new Error(data.message || 'Gagal melakukan reschedule');
      }
    } catch (error) {
      console.error('Error rescheduling booking:', error);
      Swal.fire({
        title: 'Error',
        text: error instanceof Error ? error.message : 'Gagal melakukan reschedule',
        icon: 'error',
        confirmButtonText: 'OK'
      });
    }
  };

  const badgeClass = (status: Booking['status']) => {
    if (status === 'confirmed') return 'bg-[#D1FADF] text-[#065F46]';
    if (status === 'rejected' || status === 'cancelled') return 'bg-[#FF0000] text-white';
    if (status === 'paid') return 'bg-[#D9E7FF] text-[#1E40AF]';
    return 'bg-[#FEEFCB] text-[#9A6A00]';
  };

  const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Manage Booking', href: manageBooking().url },
  ];

  const meta: any = bookings as any;
  const links: any[] = (meta && meta.links) || [];
  const prevLink = links.find((l) => typeof l.label === 'string' && l.label.toLowerCase().includes('previous'));
  const nextLink = links.find((l) => typeof l.label === 'string' && l.label.toLowerCase().includes('next'));

  const go = (url?: string | null) => {
    if (!url) return;
    router.visit(url, { preserveScroll: true });
  };

  // Show skeleton loader while loading
  if (isLoading) {
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Manage Booking">
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
        </Head>
        <ManageBookingSkeleton />
      </AppLayout>
    );
  }

  return (
    <>
      <NewBookingAlert 
        show={showNewBookingAlert} 
        count={newBookingCount} 
        onClose={() => setShowNewBookingAlert(false)} 
      />
      <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Manage Booking">
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <style>{`
          .swal-popup-custom {
            font-family: 'Poppins', ui-sans-serif, system-ui, sans-serif !important;
            border-radius: 16px !important;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important;
            border: 1px solid #E5E7EB !important;
          }
          
          .swal-title-custom {
            font-size: 1.5rem !important;
            font-weight: 600 !important;
            color: #1f2937 !important;
            margin-bottom: 1rem !important;
          }
          
          .swal-content-custom {
            font-size: 0.875rem !important;
            color: #6b7280 !important;
            line-height: 1.5 !important;
          }
          
          .swal-confirm-custom {
            background-color: #10b981 !important;
            border: none !important;
            border-radius: 8px !important;
            padding: 0.75rem 1.5rem !important;
            font-size: 0.875rem !important;
            font-weight: 500 !important;
            color: white !important;
            transition: all 0.2s ease !important;
            box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05) !important;
            cursor: pointer !important;
          }
          
          .swal-confirm-custom:hover {
            background-color: #059669 !important;
            transform: translateY(-1px) !important;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1) !important;
          }
          
          .swal-cancel-custom {
            background-color: #6b7280 !important;
            border: none !important;
            border-radius: 8px !important;
            padding: 0.75rem 1.5rem !important;
            font-size: 0.875rem !important;
            font-weight: 500 !important;
            color: white !important;
            transition: all 0.2s ease !important;
            box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05) !important;
            cursor: pointer !important;
          }
          
          .swal-cancel-custom:hover {
            background-color: #4b5563 !important;
            transform: translateY(-1px) !important;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1) !important;
          }
          
          .swal-input-custom {
            border: 2px solid #E5E7EB !important;
            border-radius: 8px !important;
            padding: 0.75rem !important;
            font-size: 0.875rem !important;
            color: #1f2937 !important;
            transition: border-color 0.2s ease !important;
          }
          
          .swal-input-custom:focus {
            border-color: #FFD200 !important;
            outline: none !important;
            box-shadow: 0 0 0 3px rgba(255, 210, 0, 0.1) !important;
          }
          
          .swal2-html-container {
            margin: 1rem 0 !important;
          }
          
          .swal2-actions {
            margin-top: 1.5rem !important;
            gap: 0.75rem !important;
          }
          
          /* Dark mode support via .dark on <html> */
          .dark .swal-popup-custom {
            background-color: #171717 !important; /* neutral-900 */
            border-color: #262626 !important; /* neutral-800 */
          }
          .dark .swal-title-custom {
            color: #f3f4f6 !important; /* gray-100 */
          }
          .dark .swal-content-custom {
            color: #e5e7eb !important; /* gray-200 */
          }
          .dark .swal-input-custom {
            background-color: #262626 !important; /* neutral-800 */
            border-color: #404040 !important; /* neutral-700 */
            color: #f3f4f6 !important;
          }
          .dark .swal-input-custom:focus {
            border-color: #FFD200 !important;
          }
        `}</style>
      </Head>
      <div className="px-6 lg:px-8 py-6">
        <div className="flex items-end gap-3">
          <h1 className="text-[32px] leading-tight font-bold text-[var(--ink-base)] dark:text-neutral-100">Manage Booking</h1>
          
        </div>

        {/* Seat Layout Preview (dynamic) */}
        <div className="mt-4 w-full bg-white dark:bg-neutral-900 border border-[#E5E7EB] dark:border-sidebar-border rounded-[16px] p-6 space-y-5">
        <h3 className="text-lg font-semibold text-[var(--ink-base)] dark:text-neutral-100">Preview Seat</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[600px]">
            <div className="relative">
              <label className="block text-sm font-medium text-[var(--ink-base)] dark:text-neutral-200 mb-2">Pilih Tanggal</label>
              <input type="date" min={todayLocal} value={selectedDate} onChange={e=>setSelectedDate(e.target.value)} className="w-full px-4 py-2 bg-white dark:bg-neutral-900 border-2 border-[#E5E7EB] dark:border-sidebar-border rounded-[12px] text-[var(--ink-base)] dark:text-neutral-100 focus:border-[var(--brand-yellow)] focus:outline-none" />
            </div>
            <div className="relative">
              <label className="block text-sm font-medium text-[var(--ink-base)] dark:text-neutral-200 mb-2">Pilih Shift</label>
              <select value={selectedShift} onChange={e=>setSelectedShift(e.target.value as any)} className="w-full px-4 py-2 bg-white dark:bg-neutral-900 border-2 border-[#E5E7EB] dark:border-sidebar-border rounded-[12px] text-[var(--ink-base)] dark:text-neutral-100 focus:border-[var(--brand-yellow)] focus:outline-none">
                <option value="A">Shift A (10:00 - 14:00)</option>
                <option value="B">Shift B (14:00 - 18:00)</option>
                <option value="C">Shift C (18:00 - 22:00)</option>
              </select>
            </div>
          </div>
          
          {/* Date and Shift Indicators - Centered above seat layout */}
          <div className="w-full flex justify-center">
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--brand-yellow)] rounded-[8px]">
                <span className="font-medium">{formatDateToDDMMYYYY(selectedDate)}</span>
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--brand-yellow)] rounded-[8px]">
                <span className="font-medium">Shift {selectedShift} ({getShiftTime(selectedShift)})</span>
              </span>
            </div>
          </div>
          
          <div className="w-full flex justify-center">
            {isSeatsLoading ? (
              <div className="bg-gray-100 dark:bg-neutral-800 border-4 border-gray-300 rounded-lg p-6 relative animate-pulse" style={{ height: '350px', width: '600px' }}>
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
                <div className="absolute top-12 left-1/2 -translate-x-1/2 flex gap-10">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="text-center">
                      <div className="w-4 h-4 bg-gray-300 rounded-sm border-2 border-gray-400 animate-pulse"></div>
                      <div className="h-3 bg-gray-300 rounded animate-pulse w-4 mt-1"></div>
                    </div>
                  ))}
                </div>

                {/* Middle Top Row */}
                <div className="absolute top-24 left-1/2 -translate-x-1/2 flex gap-1">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="text-center">
                      <div className="w-4 h-4 bg-gray-300 rounded-sm border-2 border-gray-400 animate-pulse"></div>
                      <div className="h-3 bg-gray-300 rounded animate-pulse w-4 mt-1"></div>
                    </div>
                  ))}
                </div>

                {/* Left Side */}
                <div className="absolute left-1 sm:left-32 top-1/2 -translate-y-1/2 flex flex-col gap-3">
                  {[1, 2].map((i) => (
                    <div key={i} className="text-center">
                      <div className="w-4 h-4 bg-gray-300 rounded-sm border-2 border-gray-400 animate-pulse"></div>
                      <div className="h-3 bg-gray-300 rounded animate-pulse w-4 mt-1"></div>
                    </div>
                  ))}
                </div>

                {/* Right Side */}
                <div className="absolute right-1 sm:right-32 top-1/2 -translate-y-1/2 flex flex-col gap-3">
                  {[1, 2].map((i) => (
                    <div key={i} className="text-center">
                      <div className="w-4 h-4 bg-gray-300 rounded-sm border-2 border-gray-400 animate-pulse"></div>
                      <div className="h-3 bg-gray-300 rounded animate-pulse w-4 mt-1"></div>
                    </div>
                  ))}
                </div>

                {/* Central Table */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-400 rounded-lg w-54 h-12 shadow-inner"></div>

                {/* Bottom Row */}
                <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-1">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="text-center">
                      <div className="w-4 h-4 bg-gray-300 rounded-sm border-2 border-gray-400 animate-pulse"></div>
                      <div className="h-3 bg-gray-300 rounded animate-pulse w-4 mt-1"></div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
            <div className="bg-gray-100 dark:bg-neutral-800 border-4 border-black rounded-lg p-6 relative" style={{ height: '350px', width: '600px' }}>
              <div className="absolute left-2 top-4 bottom-4 w-2 bg-gray-300 rounded" />
              <div className="absolute right-2 top-4 bottom-4 w-2 bg-gray-300 rounded" />
              <div className="absolute left-8 right-8 top-2 h-2 bg-gray-300 rounded" />
              <div className="absolute left-8 right-8 bottom-2 h-2 bg-gray-300 rounded" />

              <div className="absolute top-8 right-14 bg-gray-300 border border-gray-500 rounded px-3 py-1 text-xs font-bold text-gray-700">
                FRONT DESK
              </div>

              <div className="absolute top-12 left-1/2 -translate-x-1/2 flex gap-10">
                {seats.slice(0, 4).map(seat => (
                  <div key={seat.id} className="text-center">
                    <div className="p-1">
                      <div className={getSeatClasses(seat.reserved)} />
                    </div>
                    <span className="text-[10px] font-bold mt-1 block text-green-500">{seat.seat_number}</span>
                  </div>
                ))}
              </div>

              <div className="absolute top-24 left-1/2 -translate-x-1/2 flex gap-1">
                {seats.slice(4, 10).map(seat => (
                  <div key={seat.id} className="text-center">
                    <div className="p-1">
                      <div className={getSeatClasses(seat.reserved)} />
                    </div>
                    <span className="text-[10px] font-bold mt-1 block text-green-500">{seat.seat_number}</span>
                  </div>
                ))}
              </div>

              <div className="absolute left-1 sm:left-32 top-1/2 -translate-y-1/2 flex flex-col gap-3">
                {seats.slice(10, 12).map(seat => (
                  <div key={seat.id} className="text-center">
                    <div className="p-1">
                      <div className={getSeatClasses(seat.reserved)} />
                    </div>
                    <span className="text-[10px] font-bold mt-1 block text-green-500">{seat.seat_number}</span>
                  </div>
                ))}
              </div>

              <div className="absolute right-1 sm:right-32 top-1/2 -translate-y-1/2 flex flex-col gap-3">
                {seats.slice(12, 14).map(seat => (
                  <div key={seat.id} className="text-center">
                    <div className="p-1">
                      <div className={getSeatClasses(seat.reserved)} />
                    </div>
                    <span className="text-[10px] font-bold mt-1 block text-green-500">{seat.seat_number}</span>
                  </div>
                ))}
              </div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-400 rounded-lg w-54 h-12 shadow-inner" />

              <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-1">
                {seats.slice(14, 20).map(seat => (
                  <div key={seat.id} className="text-center">
                    <div className="p-1">
                      <div className={getSeatClasses(seat.reserved)} />
                    </div>
                    <span className="text-[10px] font-bold mt-1 block text-green-500">{seat.seat_number}</span>
                  </div>
                ))}
              </div>
            </div>
            )}
          </div>
          <div className="flex items-center gap-6 text-sm mt-3">
            <div className="flex items-center gap-2">
              <span className="inline-block w-3.5 h-3.5 rounded-sm bg-green-500 border border-green-600" />
              <span className="text-[var(--ink-base)] dark:text-neutral-200">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block w-3.5 h-3.5 rounded-sm bg-red-500 border border-red-600" />
              <span className="text-[var(--ink-base)] dark:text-neutral-200">Booked</span>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-white dark:bg-neutral-900 rounded-[16px] shadow-[0_8px_24px_rgba(15,23,42,0.08)] border border-[#E5E7EB] dark:border-sidebar-border" style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}>
          <div className="px-6 py-4 border-b border-[#E5E7EB] dark:border-sidebar-border">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="text-[14px] text-[#6B7280] dark:text-neutral-400 uppercase tracking-wide">Daftar Booking</div>
              
              {/* Search and Filter Controls */}
              <div className="flex flex-col sm:flex-row gap-3">
                {/* Search Bar */}
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <Search className="w-4 h-4 text-[#6B7280] dark:text-neutral-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Cari data booking..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full sm:w-64 pl-10 pr-4 py-2 bg-white dark:bg-neutral-900 border-2 border-[#E5E7EB] dark:border-sidebar-border rounded-[8px] text-[var(--ink-base)] dark:text-neutral-100 focus:border-[var(--brand-yellow)] focus:outline-none text-sm placeholder-[#6B7280] dark:placeholder-neutral-400"
                  />
                </div>
                
                {/* Status Filter */}
                {/* <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <Filter className="w-4 h-4 text-[#6B7280] dark:text-neutral-400" />
                  </div>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full sm:w-40 pl-10 pr-8 py-2 bg-white dark:bg-neutral-900 border-2 border-[#E5E7EB] dark:border-sidebar-border rounded-[8px] text-[var(--ink-base)] dark:text-neutral-100 focus:border-[var(--brand-yellow)] focus:outline-none text-sm appearance-none cursor-pointer"
                  >
                    <option value="all">Semua Status</option>
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="rejected">Rejected</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                 */}
                {/* Category Filter */}
                {/* <div className="relative">
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="w-full sm:w-32 pl-3 pr-8 py-2 bg-white dark:bg-neutral-900 border-2 border-[#E5E7EB] dark:border-sidebar-border rounded-[8px] text-[var(--ink-base)] dark:text-neutral-100 focus:border-[var(--brand-yellow)] focus:outline-none text-sm appearance-none cursor-pointer"
                  >
                    <option value="all">Semua</option>
                    <option value="umum">Umum</option>
                    <option value="pelajar">Pelajar</option>
                  </select>
                </div> */}
              </div>
            </div>
          </div>
          {/* Search Results Info */}
          {(searchTerm || statusFilter !== 'all' || categoryFilter !== 'all') && (
            <div className="px-6 py-3 bg-blue-50 dark:bg-blue-900/20 border-b border-blue-200 dark:border-blue-800">
              <div className="text-sm text-blue-700 dark:text-blue-300">
                Menampilkan {filteredBookings.length} dari {bookings.data.length} booking
                {(searchTerm || statusFilter !== 'all' || categoryFilter !== 'all') && (
                  <span className="ml-2">
                    <button
                      onClick={() => {
                        setSearchTerm('');
                        setStatusFilter('all');
                        setCategoryFilter('all');
                      }}
                      className="text-blue-600 dark:text-blue-400 underline hover:no-underline cursor-pointer"
                    >
                      Reset filter
                    </button>
                  </span>
                )}
              </div>
            </div>
          )}

          {bookings.data.length === 0 ? (
            <div className="py-16 text-center text-[#6B7280]">
              <div className="text-lg font-semibold text-[var(--ink-base)]">Belum ada booking</div>
              <div className="mt-1">Booking baru akan tampil di sini.</div>
            </div>
          ) : filteredBookings.length === 0 ? (
            <div className="py-16 text-center text-[#6B7280]">
              <div className="text-lg font-semibold text-[var(--ink-base)]">Tidak ada hasil ditemukan</div>
              <div className="mt-1">Coba ubah kata kunci pencarian atau filter.</div>
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <table className="w-full table-auto min-w-[1000px]">
                <thead>
                  <tr className="border-b border-[#E5E7EB] dark:border-sidebar-border">
                    <th className="px-6 py-3 text-left text-[12px] font-medium text-[#6B7280] uppercase tracking-wide">Invoice</th>
                    <th className="px-6 py-3 text-left text-[12px] font-medium text-[#6B7280] dark:text-neutral-400 uppercase tracking-wide">NEW</th>
                    <th className="px-6 py-3 text-left text-[12px] font-medium text-[#6B7280] dark:text-neutral-400 uppercase tracking-wide">Nama</th>
                    <th className="px-6 py-3 text-left text-[12px] font-medium text-[#6B7280] dark:text-neutral-400 uppercase tracking-wide">Kontak</th>
                    <th className="px-6 py-3 text-left text-[12px] font-medium text-[#6B7280] dark:text-neutral-400 uppercase tracking-wide">Email</th>
                    <th className="px-6 py-3 text-left text-[12px] font-medium text-[#6B7280] dark:text-neutral-400 uppercase tracking-wide">Tanggal Input</th>
                    <th className="px-6 py-3 text-left text-[12px] font-medium text-[#6B7280] dark:text-neutral-400 uppercase tracking-wide">Tanggal/Shift</th>
                    <th className="px-6 py-3 text-left text-[12px] font-medium text-[#6B7280] dark:text-neutral-400 uppercase tracking-wide hidden md:table-cell">Seat</th>
                    <th className="px-6 py-3 text-left text-[12px] font-medium text-[#6B7280] dark:text-neutral-400 uppercase tracking-wide hidden md:table-cell">Kategori</th>
                    <th className="px-6 py-3 text-left text-[12px] font-medium text-[#6B7280] dark:text-neutral-400 uppercase tracking-wide hidden sm:table-cell">KTP</th>
                    <th className="px-6 py-3 text-left text-[12px] font-medium text-[#6B7280] dark:text-neutral-400 uppercase tracking-wide hidden sm:table-cell">Bukti</th>
                    <th className="px-6 py-3 text-left text-[12px] font-medium text-[#6B7280] dark:text-neutral-400 uppercase tracking-wide">Status</th>
                    <th className="px-6 py-3 text-left text-[12px] font-medium text-[#6B7280] dark:text-neutral-400 uppercase tracking-wide">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((b: Booking, idx: number) => (
                    <tr key={b.id} className={`border-b border-[#E5E7EB] dark:border-sidebar-border last:border-0 ${idx % 2 === 1 ? 'bg-gray-50 dark:bg-neutral-900/40' : ''}`}>
                      <td className="px-6 py-5 align-middle text-[14px] text-[var(--ink-base)] dark:text-neutral-100 font-medium whitespace-nowrap">{b.invoice_number}</td>
                      <td className="px-6 py-5 align-middle text-center">
                        {isNewBooking(b) ? (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 animate-pulse">
                            NEW
                          </span>
                        ) : (
                          <span className="text-gray-400 dark:text-gray-600">-</span>
                        )}
                      </td>
                      <td className="px-6 py-5 align-middle text-[14px] text-[var(--ink-base)] dark:text-neutral-100 whitespace-nowrap max-w-[200px] overflow-hidden text-ellipsis">{b.full_name}</td>
                      <td className="px-6 py-5 align-middle text-[14px] text-[var(--ink-base)] dark:text-neutral-100 whitespace-nowrap max-w-[160px] overflow-hidden text-ellipsis">
                        {b.phone_number}
                      </td>
                      <td className="px-6 py-5 align-middle text-[14px] text-[var(--ink-base)] dark:text-neutral-100 whitespace-nowrap max-w-[220px] overflow-hidden text-ellipsis">
                        {b.email || '-'}
                      </td>
                      <td className="px-6 py-5 align-middle text-[14px] text-[var(--ink-base)] dark:text-neutral-100 whitespace-nowrap max-w-[180px]">
                        <div className="text-xs">
                          {b.created_at ? formatDateTimeWIB(b.created_at) : '-'}
                        </div>
                      </td>
                      <td className="px-6 py-5 align-middle text-[14px] text-[var(--ink-base)] dark:text-neutral-100 whitespace-nowrap">{formatDateToDDMMYYYY(b.booking_date)} / {b.shift_display || b.shift}</td>
                      <td className="px-6 py-5 align-middle text-center text-[14px] text-[var(--ink-base)] dark:text-neutral-100 whitespace-nowrap hidden md:table-cell">{b.seat_display || b.seat_id}</td>
                      <td className="px-6 py-5 align-middle text-[14px] capitalize whitespace-nowrap hidden md:table-cell dark:text-neutral-100">{b.category}</td>
                      <td className="px-6 py-5 align-middle whitespace-nowrap hidden sm:table-cell">
                        {b.document_url ? (
                          <button onClick={() => { setPreviewTitle('KTP'); setPreviewUrl(b.document_url || null); }} className="inline-flex items-center gap-2 text-[#7C3AED] underline cursor-pointer"><Eye className="w-4 h-4"/>Preview</button>
                        ) : (
                          <span className="text-[#6B7280]">
                            {b.is_admin_booking ? 'Booking dari Admin' : '-'}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-5 align-middle whitespace-nowrap hidden sm:table-cell">
                        {b.payment_proof_url ? (
                          <button onClick={() => { setPreviewTitle('Bukti Pembayaran'); setPreviewUrl(b.payment_proof_url || null); }} className="inline-flex items-center gap-2 text-[#7C3AED] underline cursor-pointer"><Eye className="w-4 h-4"/>Preview</button>
                        ) : (
                          <span className="text-[#6B7280]">
                            {b.is_admin_booking ? 'Booking dari Admin' : '-'}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-5 align-middle whitespace-nowrap">
                        <span className={`inline-flex items-center px-3 py-1 rounded-[999px] text-[12px] font-medium ${badgeClass(b.status)}`}>{b.status}</span>
                      </td>
                      <td className="px-6 py-5 align-middle whitespace-nowrap">
                        {b.status === 'cancelled' ? (
                          <div className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] border-2 border-red-500 bg-red-50 dark:bg-red-900/20">
                            <X className="w-5 h-5 text-red-600 dark:text-red-400" />
                          </div>
                        ) : (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] border border-[#E5E7EB] dark:border-sidebar-border hover:bg-gray-50 dark:hover:bg-neutral-800 cursor-pointer">
                              <MoreVertical className="w-5 h-5 text-[var(--ink-base)]" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="min-w-[160px]">
                            {b.status === 'pending' && (
                              <>
                                <DropdownMenuItem onClick={() => showConfirmPopup(b)} className="gap-2 cursor-pointer">
                              <Check className="w-4 h-4 text-green-600" /> Confirm
                            </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => showRejectPopup(b)} className="gap-2 cursor-pointer">
                              <X className="w-4 h-4 text-red-600" /> Reject
                            </DropdownMenuItem>
                              </>
                            )}
                            {(b.status === 'pending' || b.status === 'paid' || b.status === 'confirmed') && (
                              <DropdownMenuItem onClick={() => openRescheduleModal(b)} className="gap-2 cursor-pointer">
                                <Calendar className="w-4 h-4 text-blue-600" /> Reschedule
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="flex flex-col md:flex-row items-center justify-between gap-3 px-6 py-4">
            <div className="text-sm text-[#6B7280]">
              {(searchTerm || statusFilter !== 'all' || categoryFilter !== 'all') ? (
                <span>Menampilkan {filteredBookings.length} hasil dari {bookings.data.length} total booking</span>
              ) : (
                typeof meta.from !== 'undefined' && typeof meta.to !== 'undefined' && typeof meta.total !== 'undefined' && (
                <span>Showing {meta.from} to {meta.to} of {meta.total} results</span>
                )
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => go(prevLink?.url)}
                disabled={!prevLink?.url}
                className={`inline-flex items-center gap-2 px-4 h-9 rounded-[10px] border text-sm transition-colors ${prevLink?.url ? 'bg-white dark:bg-neutral-900 border-[#E5E7EB] dark:border-sidebar-border hover:bg-gray-50 dark:hover:bg-neutral-800 text-[var(--ink-base)] cursor-pointer' : 'bg-gray-100 dark:bg-neutral-800 border-gray-200 dark:border-sidebar-border text-gray-400 cursor-not-allowed'}`}
              >
                ‹ Previous
              </button>
              {/* numbered page buttons (max 3 visible around current) */}
              {Array.isArray(links) && links.filter((l:any)=> typeof l.label==='string' && !l.label.toLowerCase().includes('previous') && !l.label.toLowerCase().includes('next')).map((l:any, idx:number) => (
                <button key={idx} disabled={!l.url} onClick={() => go(l.url)} className={`min-w-9 h-9 px-3 rounded-[10px] border text-sm ${l.active ? 'bg-[#FFD200] text-white border-transparent' : 'bg-white dark:bg-neutral-900 border-[#E5E7EB] dark:border-sidebar-border hover:bg-gray-50 dark:hover:bg-neutral-800 text-[var(--ink-base)]'} ${!l.url ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                  dangerouslySetInnerHTML={{ __html: l.label }}
                />
              ))}
              <button
                onClick={() => go(nextLink?.url)}
                disabled={!nextLink?.url}
                className={`inline-flex items-center gap-2 px-4 h-9 rounded-[10px] border text-sm transition-colors ${nextLink?.url ? 'bg-white dark:bg-neutral-900 border-[#E5E7EB] dark:border-sidebar-border hover:bg-gray-50 dark:hover:bg-neutral-800 text-[var(--ink-base)] cursor-pointer' : 'bg-gray-100 dark:bg-neutral-800 border-gray-200 dark:border-sidebar-border text-gray-400 cursor-not-allowed'}`}
              >
                Next ›
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Preview */}
      <Dialog open={!!previewUrl} onOpenChange={(open) => { if (!open) setPreviewUrl(null); }}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden rounded-[16px] border border-[#E5E7EB] dark:border-sidebar-border bg-white dark:bg-neutral-900">
          <div className="px-4 py-3 border-b border-[#E5E7EB] dark:border-sidebar-border text-[14px] font-medium text-[var(--ink-base)]">
            {previewTitle}
          </div>
          <div className="bg-white dark:bg-neutral-900 grid place-items-center p-4">
            {previewUrl && (
              <img src={previewUrl} alt={previewTitle} className="max-h-[70vh] w-auto rounded-[12px] shadow-[0_10px_30px_rgba(16,24,40,0.15)]" />
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal Reschedule */}
      <Dialog open={showRescheduleModal} onOpenChange={setShowRescheduleModal}>
        <DialogContent className="max-w-4xl w-[95vw] max-h-[90vh] p-0 overflow-y-auto rounded-[16px] border border-[#E5E7EB] dark:border-sidebar-border bg-white dark:bg-neutral-900">
          <div className="px-6 py-4 border-b border-[#E5E7EB] dark:border-sidebar-border">
            <h2 className="text-lg font-semibold text-[var(--ink-base)]">Reschedule Booking</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Pilih tanggal, shift, dan seat yang baru untuk booking ini
            </p>
          </div>
          
          <div className="p-6 space-y-6">
            {/* Booking Info */}
            {selectedBookingForReschedule && (
              <div className="bg-gray-50 dark:bg-neutral-800 rounded-lg p-4">
                <h3 className="font-medium text-[var(--ink-base)] mb-3">Informasi Booking</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
                    <span className="text-gray-600 dark:text-gray-400">Invoice:</span>
                    <span className="ml-2 font-medium">{selectedBookingForReschedule.invoice_number}</span>
            </div>
            <div>
                    <span className="text-gray-600 dark:text-gray-400">Nama:</span>
                    <span className="ml-2 font-medium">{selectedBookingForReschedule.full_name}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Tanggal Lama:</span>
                    <span className="ml-2 font-medium">{formatDateToDDMMYYYY(selectedBookingForReschedule.booking_date)}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Shift Lama:</span>
                    <span className="ml-2 font-medium">{selectedBookingForReschedule.shift}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Seat Lama:</span>
                    <span className="ml-2 font-medium">{selectedBookingForReschedule.seat_id}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Form Reschedule */}
            <div className="space-y-4">
              {/* Date and Shift Selection - Side by Side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Date Selection */}
                <div>
                  <label className="block text-sm font-medium text-[var(--ink-base)] mb-2">
                    Tanggal Baru
                  </label>
                  <input
                    type="date"
                    value={rescheduleDate}
                    onChange={(e) => handleRescheduleDateChange(e.target.value)}
                    min={todayLocal}
                    className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-sidebar-border rounded-lg bg-white dark:bg-neutral-800 text-[var(--ink-base)] focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

                {/* Shift Selection */}
                <div>
                  <label className="block text-sm font-medium text-[var(--ink-base)] mb-2">
                    Shift Baru
                  </label>
                  <select
                    value={rescheduleShift}
                    onChange={(e) => handleRescheduleShiftChange(e.target.value)}
                    className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-sidebar-border rounded-lg bg-white dark:bg-neutral-800 text-[var(--ink-base)] focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Pilih Shift</option>
                    <option value="A">Shift A (08:00 - 12:00)</option>
                    <option value="B">Shift B (13:00 - 17:00)</option>
                    <option value="C">Shift C (18:00 - 22:00)</option>
                  </select>
                </div>
              </div>

              {/* Seat Selection */}
              <div>
                <label className="block text-sm font-medium text-[var(--ink-base)] mb-2">
                  Seat Baru
                </label>
                {isLoadingRescheduleSeats ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <span className="ml-2 text-gray-600 dark:text-gray-400">Memuat seat tersedia...</span>
                  </div>
                ) : (
                  <div className="w-full flex justify-center overflow-x-auto">
                    <div className="bg-gray-100 border-4 border-black rounded-lg p-4 relative" style={{ height: '280px', width: '480px', minWidth: '480px' }}>
                      {/* Gray Rails */}
                      <div className="absolute left-2 top-4 bottom-4 w-2 bg-gray-300 rounded"></div>
                      <div className="absolute right-2 top-4 bottom-4 w-2 bg-gray-300 rounded"></div>
                      <div className="absolute left-8 right-8 top-2 h-2 bg-gray-300 rounded"></div>
                      <div className="absolute left-8 right-8 bottom-2 h-2 bg-gray-300 rounded"></div>

                      {/* FRONT DESK */}
                      <div className="absolute top-6 right-10 bg-gray-300 border border-gray-500 rounded px-2 py-1 text-xs font-bold text-gray-700">
                        FRONT DESK
                      </div>

                      {/* Top Row (4 seats) */}
                      <div className="absolute top-10 left-1/2 transform -translate-x-1/2 flex gap-8">
                        {Array.from({ length: 4 }, (_, i) => {
                          const seatNumber = i + 1;
                          const isDateShiftSelected = rescheduleDate && rescheduleShift;
                          const isAvailable = isDateShiftSelected ? availableSeatsForReschedule.includes(seatNumber) : false;
                          const isSelected = rescheduleSeatId === seatNumber;
                          const isDisabled = !isDateShiftSelected || !isAvailable;
                          
                          return (
                            <div key={seatNumber} className="text-center">
              <button
                                onClick={() => {
                                  if (!isDateShiftSelected) {
                                    return;
                                  }
                                  console.log('Seat selected:', seatNumber);
                                  setRescheduleSeatId(seatNumber);
                                }}
                                disabled={isDisabled}
                                className={`
                                  block p-1 transition-transform
                                  ${isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-105'}
                                `}
                                title={
                                  !isDateShiftSelected
                                    ? 'Pilih tanggal dan shift dulu' 
                                    : isAvailable 
                                      ? `Seat ${String(seatNumber).padStart(2, '0')} (Available)` 
                                      : `Seat ${String(seatNumber).padStart(2, '0')} (Unavailable)`
                                }
                              >
                                <div className={`
                                  w-4 h-4 rounded-sm border-2
                                  ${isSelected 
                                    ? 'bg-[var(--brand-yellow)] border-black text-black' 
                                    : isAvailable 
                                      ? 'bg-green-500 border-green-600 text-white' 
                                      : 'bg-red-600 border-red-700 text-white'
                                  }
                                `}></div>
              </button>
                              <span className="text-[10px] font-bold mt-1 block text-green-500">
                                {String(seatNumber).padStart(2, '0')}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Middle Top Row (6 seats) */}
                      <div className="absolute top-20 left-1/2 transform -translate-x-1/2 flex gap-1">
                        {Array.from({ length: 6 }, (_, i) => {
                          const seatNumber = i + 5;
                          const isDateShiftSelected = rescheduleDate && rescheduleShift;
                          const isAvailable = isDateShiftSelected ? availableSeatsForReschedule.includes(seatNumber) : false;
                          const isSelected = rescheduleSeatId === seatNumber;
                          const isDisabled = !isDateShiftSelected || !isAvailable;
                          
                          return (
                            <div key={seatNumber} className="text-center">
              <button
                onClick={() => {
                                  if (!isDateShiftSelected) {
                                    return;
                                  }
                                  setRescheduleSeatId(seatNumber);
                                }}
                                disabled={isDisabled}
                                className={`
                                  block p-1 transition-transform
                                  ${isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-105'}
                                `}
                                title={
                                  !isDateShiftSelected
                                    ? 'Pilih tanggal dan shift dulu' 
                                    : isAvailable 
                                      ? `Seat ${String(seatNumber).padStart(2, '0')} (Available)` 
                                      : `Seat ${String(seatNumber).padStart(2, '0')} (Unavailable)`
                                }
                              >
                                <div className={`
                                  w-4 h-4 rounded-sm border-2
                                  ${isSelected 
                                    ? 'bg-[var(--brand-yellow)] border-black text-black' 
                                    : isAvailable 
                                      ? 'bg-green-500 border-green-600 text-white' 
                                      : 'bg-red-600 border-red-700 text-white'
                                  }
                                `}></div>
              </button>
                              <span className="text-[10px] font-bold mt-1 block text-green-500">
                                {String(seatNumber).padStart(2, '0')}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Left Side (2 seats) */}
                      <div className="absolute left-1 sm:left-24 top-1/2 transform -translate-y-1/2 flex flex-col gap-2">
                        {Array.from({ length: 2 }, (_, i) => {
                          const seatNumber = i + 11;
                          const isDateShiftSelected = rescheduleDate && rescheduleShift;
                          const isAvailable = isDateShiftSelected ? availableSeatsForReschedule.includes(seatNumber) : false;
                          const isSelected = rescheduleSeatId === seatNumber;
                          const isDisabled = !isDateShiftSelected || !isAvailable;
                          
                          return (
                            <div key={seatNumber} className="text-center">
                              <button
                                onClick={() => {
                                  if (!isDateShiftSelected) {
                                    return;
                                  }
                                  console.log('Seat selected:', seatNumber);
                                  setRescheduleSeatId(seatNumber);
                                }}
                                disabled={isDisabled}
                                className={`
                                  block p-1 transition-transform
                                  ${isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-105'}
                                `}
                                title={
                                  !isDateShiftSelected
                                    ? 'Pilih tanggal dan shift dulu' 
                                    : isAvailable 
                                      ? `Seat ${String(seatNumber).padStart(2, '0')} (Available)` 
                                      : `Seat ${String(seatNumber).padStart(2, '0')} (Unavailable)`
                                }
                              >
                                <div className={`
                                  w-4 h-4 rounded-sm border-2
                                  ${isSelected 
                                    ? 'bg-[var(--brand-yellow)] border-black text-black' 
                                    : isAvailable 
                                      ? 'bg-green-500 border-green-600 text-white' 
                                      : 'bg-red-600 border-red-700 text-white'
                                  }
                                `}></div>
              </button>
                              <span className="text-[10px] font-bold mt-1 block text-green-500">
                                {String(seatNumber).padStart(2, '0')}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Right Side (2 seats) */}
                      <div className="absolute right-1 sm:right-24 top-1/2 transform -translate-y-1/2 flex flex-col gap-2">
                        {Array.from({ length: 2 }, (_, i) => {
                          const seatNumber = i + 13;
                          const isDateShiftSelected = rescheduleDate && rescheduleShift;
                          const isAvailable = isDateShiftSelected ? availableSeatsForReschedule.includes(seatNumber) : false;
                          const isSelected = rescheduleSeatId === seatNumber;
                          const isDisabled = !isDateShiftSelected || !isAvailable;
                          
                          return (
                            <div key={seatNumber} className="text-center">
                              <button
                                onClick={() => {
                                  if (!isDateShiftSelected) {
                                    return;
                                  }
                                  console.log('Seat selected:', seatNumber);
                                  setRescheduleSeatId(seatNumber);
                                }}
                                disabled={isDisabled}
                                className={`
                                  block p-1 transition-transform
                                  ${isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-105'}
                                `}
                                title={
                                  !isDateShiftSelected
                                    ? 'Pilih tanggal dan shift dulu' 
                                    : isAvailable 
                                      ? `Seat ${String(seatNumber).padStart(2, '0')} (Available)` 
                                      : `Seat ${String(seatNumber).padStart(2, '0')} (Unavailable)`
                                }
                              >
                                <div className={`
                                  w-4 h-4 rounded-sm border-2
                                  ${isSelected 
                                    ? 'bg-[var(--brand-yellow)] border-black text-black' 
                                    : isAvailable 
                                      ? 'bg-green-500 border-green-600 text-white' 
                                      : 'bg-red-600 border-red-700 text-white'
                                  }
                                `}></div>
                              </button>
                              <span className="text-[10px] font-bold mt-1 block text-green-500">
                                {String(seatNumber).padStart(2, '0')}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Central Table */}
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gray-400 rounded-lg w-40 h-10 shadow-inner">
                      </div>

                      {/* Bottom Row (6 seats) */}
                      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex gap-1">
                        {Array.from({ length: 6 }, (_, i) => {
                          const seatNumber = i + 15;
                          const isDateShiftSelected = rescheduleDate && rescheduleShift;
                          const isAvailable = isDateShiftSelected ? availableSeatsForReschedule.includes(seatNumber) : false;
                          const isSelected = rescheduleSeatId === seatNumber;
                          const isDisabled = !isDateShiftSelected || !isAvailable;
                          
                          return (
                            <div key={seatNumber} className="text-center">
                              <button
                                onClick={() => {
                                  if (!isDateShiftSelected) {
                                    return;
                                  }
                                  console.log('Seat selected:', seatNumber);
                                  setRescheduleSeatId(seatNumber);
                                }}
                                disabled={isDisabled}
                                className={`
                                  block p-1 transition-transform
                                  ${isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-105'}
                                `}
                                title={
                                  !isDateShiftSelected
                                    ? 'Pilih tanggal dan shift dulu' 
                                    : isAvailable 
                                      ? `Seat ${String(seatNumber).padStart(2, '0')} (Available)` 
                                      : `Seat ${String(seatNumber).padStart(2, '0')} (Unavailable)`
                                }
                              >
                                <div className={`
                                  w-4 h-4 rounded-sm border-2
                                  ${isSelected 
                                    ? 'bg-[var(--brand-yellow)] border-black text-black' 
                                    : isAvailable 
                                      ? 'bg-green-500 border-green-600 text-white' 
                                      : 'bg-red-600 border-red-700 text-white'
                                  }
                                `}></div>
                              </button>
                              <span className="text-[10px] font-bold mt-1 block text-green-500">
                                {String(seatNumber).padStart(2, '0')}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Legend */}
                <div className="mt-3 flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-3.5 h-3.5 rounded-sm bg-green-500 border border-green-600" />
                    <span className="text-[var(--ink-base)]">Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-3.5 h-3.5 rounded-sm bg-red-600 border border-red-700" />
                    <span className="text-[var(--ink-base)]">Booked</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-3.5 h-3.5 rounded-sm bg-[var(--brand-yellow)] border border-black" />
                    <span className="text-[var(--ink-base)]">Selected</span>
                  </div>
                </div>
                
                {/* Instruction Message */}
                {(!rescheduleDate || !rescheduleShift) && (
                  <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center gap-2 text-blue-700">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-medium">Pilih tanggal dan shift terlebih dahulu untuk melihat seat yang tersedia</span>
                    </div>
                  </div>
                )}
                
                {rescheduleDate && rescheduleShift && availableSeatsForReschedule.length === 0 && !isLoadingRescheduleSeats && (
                  <p className="text-sm text-red-600 dark:text-red-400 mt-2">
                    Tidak ada seat tersedia untuk tanggal dan shift yang dipilih
                  </p>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t border-[#E5E7EB] dark:border-sidebar-border">
              <button
                onClick={() => setShowRescheduleModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-neutral-700 rounded-lg hover:bg-gray-200 dark:hover:bg-neutral-600 transition-colors"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  console.log('Button clicked - Debug info:', {
                    rescheduleDate,
                    rescheduleShift,
                    rescheduleSeatId,
                    selectedBookingForReschedule: !!selectedBookingForReschedule
                  });
                  handleRescheduleSubmit();
                }}
                disabled={!rescheduleDate || !rescheduleShift || !rescheduleSeatId}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed cursor-pointer transition-colors"
                title={
                  !rescheduleDate || !rescheduleShift 
                    ? 'Pilih tanggal dan shift terlebih dahulu' 
                    : !rescheduleSeatId 
                      ? 'Pilih seat terlebih dahulu' 
                      : 'Klik untuk melakukan reschedule'
                }
              >
                Reschedule Booking
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

    </AppLayout>
    </>
  );
}


