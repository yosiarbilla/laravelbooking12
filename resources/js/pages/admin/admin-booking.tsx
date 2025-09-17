import React, { useState, useEffect } from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { adminBooking } from '@/routes';
import { Calendar, Clock, Users, User, Phone, Mail, FileImage, Loader2 } from 'lucide-react';
import Swal from 'sweetalert2';

export default function AdminBooking() {
  const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Booking dari Admin', href: adminBooking().url },
  ];

  // Form state
  const [formData, setFormData] = useState({
    selectedDate: new Date().toISOString().split('T')[0],
    selectedShift: 'A',
    selectedCategory: 'umum',
    selectedSeats: [] as string[],
    isTwoShiftBooking: false
  });

  // Customer data state - single customer only
  const [customer, setCustomer] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    documentImage: null as File | null
  });

  const [isLoading, setIsLoading] = useState(false);

  // Seats state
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

  // Helper functions
  const getNowWIB = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
  const isTodayWIB = (dateString: string) => {
    const now = getNowWIB();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const todayStr = `${y}-${m}-${d}`;
    return dateString === todayStr;
  };

  const getSeatStyle = (seat: any) => {
    if (formData.selectedSeats.includes(seat.id)) {
      return 'bg-[var(--brand-yellow)] border-black text-black';
    }
    return seat.reserved ? 'bg-red-500 border-red-600 text-white' : 'bg-green-500 border-green-600 text-white';
  };

  const getSeatButtonClass = (seat: any) => {
    if (seat.reserved) {
      return 'block p-1 transition-transform cursor-not-allowed opacity-50';
    }
    return 'block p-1 cursor-pointer hover:scale-105 transition-transform';
  };

  const getSeatTooltip = (seat: any) => {
    if (seat.reserved) {
      return `Seat ${seat.seat_number} (Unavailable)`;
    }
    return `Seat ${seat.seat_number} (Available)`;
  };

  const handleSeatClick = (seatId: string) => {
    const seatObj = seats.find((s: any) => s.id === seatId);
    if (seatObj?.reserved) return;
    
    setFormData(prev => {
      const isSelected = prev.selectedSeats.includes(seatId);
      
      if (isSelected) {
        // Remove seat if already selected
        return {
          ...prev,
          selectedSeats: prev.selectedSeats.filter(id => id !== seatId)
        };
      } else {
        // Admin can only select 1 seat
        return {
          ...prev,
          selectedSeats: [seatId]
        };
      }
    });
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCustomerChange = (field: string, value: string | File | null) => {
    setCustomer(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const getSeatPrice = () => {
    if (formData.isTwoShiftBooking) {
      return formData.selectedCategory === 'pelajar' ? 40000 : 60000;
    }
    return 35000;
  };

  const getSecondShift = (firstShift: string) => {
    if (firstShift === 'A') return 'B';
    if (firstShift === 'B') return 'C';
    return null;
  };

  const getBookingShifts = () => {
    if (formData.isTwoShiftBooking) {
      const secondShift = getSecondShift(formData.selectedShift);
      return secondShift ? [formData.selectedShift, secondShift] : [formData.selectedShift];
    }
    return [formData.selectedShift];
  };

  const totalPrice = formData.selectedSeats.length * getSeatPrice();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  // Update seat availability from API
  useEffect(() => {
    const fetchAvailability = async () => {
      try {
        const params = new URLSearchParams({ 
          date: formData.selectedDate, 
          shift: formData.selectedShift 
        });
        const res = await fetch(`/api/seats?${params.toString()}`, { 
          headers: { Accept: 'application/json' } 
        });
        if (!res.ok) return;
        const json = await res.json();
        const map: Record<string, boolean> = {};
        (json?.data || []).forEach((s: any) => { 
          map[String(s.id)] = !!s.reserved; 
        });
        setSeats(prev => prev.map(seat => ({ 
          ...seat, 
          reserved: !!map[seat.id] 
        })));
      } catch (e) {
        console.error('Failed to load seats availability', e);
      }
    };
    fetchAvailability();
  }, [formData.selectedDate, formData.selectedShift]);

  const selectedSeat = seats.find(seat => formData.selectedSeats.includes(seat.id));

  // Generate consistent 15-digit invoice number
  const generateInvoiceNumber = (index: number = 0) => {
    const timestamp = Date.now().toString();
    const randomPart = Math.random().toString(36).substr(2, 5).toUpperCase();
    const indexPart = (index + 1).toString().padStart(2, '0');
    
    // Format: INV + 10 digit timestamp + 3 digit index + 2 digit random = 15 digit total
    const invoiceNumber = `INV${timestamp}${indexPart}${randomPart}`.substring(0, 15);
    return invoiceNumber;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate customer data
    if (!customer.fullName || !customer.phoneNumber || !customer.email) {
      await Swal.fire({
        icon: 'error',
        title: 'Data Tidak Lengkap',
        text: 'Mohon lengkapi nama, nomor HP, dan email customer',
        confirmButtonColor: '#f59e0b'
      });
      return;
    }

    if (formData.selectedSeats.length === 0) {
      await Swal.fire({
        icon: 'error',
        title: 'Seat Belum Dipilih',
        text: 'Mohon pilih seat untuk customer',
        confirmButtonColor: '#f59e0b'
      });
      return;
    }

    if (formData.selectedCategory === 'pelajar' && !customer.documentImage) {
      await Swal.fire({
        icon: 'error',
        title: 'Dokumen Belum Diupload',
        text: 'Mohon upload kartu pelajar untuk kategori pelajar',
        confirmButtonColor: '#f59e0b'
      });
      return;
    }

    setIsLoading(true);

    try {
      const invoiceNumber = generateInvoiceNumber();
      
      const bookingData = {
        seat_id: formData.selectedSeats[0],
        booking_date: formData.selectedDate,
        shift: formData.selectedShift,
        category: formData.selectedCategory,
        full_name: customer.fullName,
        phone_number: customer.phoneNumber,
        email: customer.email,
        invoice_number: invoiceNumber,
        is_two_shift_booking: formData.isTwoShiftBooking.toString(),
        booking_shifts: JSON.stringify(getBookingShifts()),
        is_admin_booking: 'true'
      };

      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(bookingData)
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Gagal membuat booking');
      }

      const result = await response.json();
      
      // Show success message
      await Swal.fire({
        icon: 'success',
        title: 'Booking Berhasil!',
        html: `
          <div class="text-left">
            <p><strong>Status:</strong> CONFIRMED</p>
            <p><strong>Invoice:</strong> ${invoiceNumber}</p>
            <p><strong>Customer:</strong> ${customer.fullName}</p>
            <p><strong>Seat:</strong> ${result.data[0]?.seat?.seat_number || 'N/A'}</p>
            <p><strong>Shift:</strong> ${getBookingShifts().join(' + ')}</p>
            <p><strong>Total:</strong> Rp ${totalPrice.toLocaleString('id-ID')}</p>
          </div>
        `,
        confirmButtonColor: '#10b981',
        confirmButtonText: 'OK'
      });
      
      // Reset form
      setFormData({
        selectedDate: new Date().toISOString().split('T')[0],
        selectedShift: 'A',
        selectedCategory: 'umum',
        selectedSeats: [],
        isTwoShiftBooking: false
      });
      setCustomer({
        fullName: '',
        phoneNumber: '',
        email: '',
        documentImage: null
      });
      
    } catch (error) {
      console.error('Error creating booking:', error);
      await Swal.fire({
        icon: 'error',
        title: 'Booking Gagal',
        text: error instanceof Error ? error.message : 'Terjadi kesalahan saat membuat booking',
        confirmButtonColor: '#ef4444'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Booking dari Admin">
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </Head>
      
      <div className="px-6 lg:px-8 py-6">
        <div className="flex items-end gap-3">
          <h1 className="text-[32px] leading-tight font-bold text-[var(--ink-base)] dark:text-neutral-100">Booking dari Admin</h1>
        </div>

        <div className="mt-6 bg-white dark:bg-neutral-900 rounded-[16px] shadow-[0_8px_24px_rgba(15,23,42,0.08)] border border-[#E5E7EB] dark:border-sidebar-border">
          <div className="px-6 py-4 border-b border-[#E5E7EB] dark:border-sidebar-border">
            <h2 className="text-xl font-semibold text-[var(--ink-base)] dark:text-neutral-100">Form Booking Manual</h2>
            <p className="text-sm text-[#6B7280] dark:text-neutral-400 mt-1">Buat booking untuk customer secara manual</p>
          </div>

          <div className="p-6">
             <form onSubmit={handleSubmit} className="space-y-6">
              {/* Booking Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="relative">
                  <label className="block text-sm font-medium text-[var(--ink-base)] dark:text-neutral-200 mb-2">
                    <Calendar className="w-4 h-4 inline mr-2" />
                    Pilih Tanggal Booking
                  </label>
                   <input 
                     type="date" 
                     value={formData.selectedDate}
                     onChange={(e) => handleInputChange('selectedDate', e.target.value)}
                     min={new Date().toISOString().split('T')[0]}
                     className="w-full px-4 py-3 bg-white dark:bg-neutral-900 border-2 border-[#E5E7EB] dark:border-sidebar-border rounded-[12px] text-[var(--ink-base)] dark:text-neutral-100 focus:border-[var(--brand-yellow)] focus:outline-none"
                   />
                </div>

                <div className="relative">
                  <label className="block text-sm font-medium text-[var(--ink-base)] dark:text-neutral-200 mb-2">
                    <Clock className="w-4 h-4 inline mr-2" />
                    Pilih Shift
                  </label>
                   <select 
                     value={formData.selectedShift}
                     onChange={(e) => handleInputChange('selectedShift', e.target.value)}
                     className="w-full px-4 py-3 bg-white dark:bg-neutral-900 border-2 border-[#E5E7EB] dark:border-sidebar-border rounded-[12px] text-[var(--ink-base)] dark:text-neutral-100 focus:border-[var(--brand-yellow)] focus:outline-none"
                   >
                     <option value="A">Shift A (10:00 - 14:00)</option>
                     <option value="B">Shift B (14:00 - 18:00)</option>
                     <option value="C">Shift C (18:00 - 22:00)</option>
                   </select>
                </div>

                <div className="relative">
                  <label className="block text-sm font-medium text-[var(--ink-base)] dark:text-neutral-200 mb-2">
                    <Users className="w-4 h-4 inline mr-2" />
                    Pilih Kategori
                  </label>
                   <select 
                     value={formData.selectedCategory}
                     onChange={(e) => handleInputChange('selectedCategory', e.target.value)}
                     className="w-full px-4 py-3 bg-white dark:bg-neutral-900 border-2 border-[#E5E7EB] dark:border-sidebar-border rounded-[12px] text-[var(--ink-base)] dark:text-neutral-100 focus:border-[var(--brand-yellow)] focus:outline-none"
                   >
                     <option value="umum">Umum (Rp 35.000)</option>
                     <option value="pelajar">Pelajar (Rp 25.000)</option>
                   </select>
                </div>
              </div>

              {/* Two Shift Booking Toggle */}
              <div className="mb-6">
                {/* Price Reminder */}
                <div className="mb-3 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      <span className="font-medium">Harga Booking 2 Shift:</span> Pelajar Rp 40.000 • Umum Rp 60.000
                    </p>
                  </div>
                </div>
                <div className="bg-white dark:bg-gray-700 border-2 border-[#E5E7EB] dark:border-gray-600 rounded-[12px] p-4 shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-[var(--ink-subtle)] dark:text-gray-400" />
                    <div>
                      <p className="font-medium text-[var(--ink-base)] dark:text-white">Booking 2 Shift</p>
                      <p className="text-sm text-[var(--ink-subtle)] dark:text-gray-300">
                        Booking untuk {formData.isTwoShiftBooking && getSecondShift(formData.selectedShift) ? `${formData.selectedShift} & ${getSecondShift(formData.selectedShift)}` : `${formData.selectedShift}`}
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isTwoShiftBooking}
                      onChange={(e) => handleInputChange('isTwoShiftBooking', e.target.checked)}
                      disabled={formData.selectedShift === 'C'}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[var(--brand-yellow)]/20 dark:peer-focus:ring-[var(--brand-yellow)]/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-[var(--brand-yellow)]"></div>
                  </label>
                </div>
              </div>

              {/* Customer Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-[var(--ink-base)] dark:text-neutral-100">Data Customer</h3>
                
                <div className="bg-gray-50 dark:bg-neutral-800 rounded-lg p-4 border border-gray-200 dark:border-neutral-700">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                        <User className="w-5 h-5 text-[var(--brand-yellow)]" />
                      </div>
                      <input
                        type="text"
                        placeholder="Nama Lengkap"
                        value={customer.fullName}
                        onChange={(e) => handleCustomerChange('fullName', e.target.value)}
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
                        placeholder="Nomor HP"
                        value={customer.phoneNumber}
                        onChange={(e) => {
                          const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 18);
                          handleCustomerChange('phoneNumber', digitsOnly);
                        }}
                        maxLength={18}
                        required
                        className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[var(--brand-yellow)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)]/20 transition-all"
                      />
                    </div>

                    <div className="relative md:col-span-2">
                      <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                        <Mail className="w-5 h-5 text-[var(--brand-yellow)]" />
                      </div>
                      <input
                        type="email"
                        placeholder="Email"
                        value={customer.email}
                        onChange={(e) => handleCustomerChange('email', e.target.value)}
                        required
                        className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[var(--brand-yellow)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)]/20 transition-all"
                      />
                    </div>

                    {/* Document Upload for Pelajar */}
                    {formData.selectedCategory === 'pelajar' && (
                      <div className="relative md:col-span-2">
                        <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                          <FileImage className="w-5 h-5 text-[var(--brand-yellow)]" />
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              handleCustomerChange('documentImage', e.target.files[0]);
                            }
                          }}
                          className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[var(--brand-yellow)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)]/20 transition-all cursor-pointer"
                          required
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
              {/* Seat Selection */}
              <div className="space-y-6">
                {/* Booking Indicator */}
                {formData.selectedSeats.length > 0 && (
                  <div className="p-4 bg-[var(--brand-yellow)] rounded-[12px] shadow-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-black" />
                        <span className="text-black font-medium">
                          Admin akan Booking {formData.isTwoShiftBooking ? '2 Shift' : 'Shift'} {getBookingShifts().join(' + ')} seat {formData.selectedSeats.map(seatId => seats.find(s => s.id === seatId)?.seat_number).join(', ')} ({formData.selectedCategory}) pada tanggal {formatDate(formData.selectedDate)} - Rp {totalPrice.toLocaleString('id-ID')} - Status: CONFIRMED
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Left Side - Seat Selection */}
                  <div className="space-y-6">
                    {/* Info Text */}
                    <div className="text-sm text-[var(--ink-subtle)] bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-blue-600" />
                        <span className="font-medium text-blue-800">Admin Booking</span>
                      </div>
                      <p className="text-blue-700 mt-1">
                        Pilih 1 seat untuk customer. Booking akan otomatis berstatus CONFIRMED.
                      </p>
                    </div>
                    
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
                                type="button"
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

                        {/* Middle Top Row (6 seats) */}
                        <div className="absolute top-24 left-1/2 transform -translate-x-1/2 flex gap-1">
                          {seats.slice(4, 10).map((seat) => (
                            <div key={seat.id} className="text-center">
                              <button
                                type="button"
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

                        {/* Left Side (2 seats) */}
                        <div className="absolute left-1 sm:left-32 top-1/2 transform -translate-y-1/2 flex flex-col gap-3">
                          {seats.slice(10, 12).map((seat) => (
                            <div key={seat.id} className="text-center">
                              <button
                                type="button"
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

                        {/* Right Side (2 seats) */}
                        <div className="absolute right-1 sm:right-32 top-1/2 transform -translate-y-1/2 flex flex-col gap-3">
                          {seats.slice(12, 14).map((seat) => (
                            <div key={seat.id} className="text-center">
                              <button
                                type="button"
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

                        {/* Central Table */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gray-400 rounded-lg w-54 h-12 shadow-inner">
                        </div>

                        {/* Bottom Row (6 seats) */}
                        <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 flex gap-1">
                          {seats.slice(14, 20).map((seat) => (
                            <div key={seat.id} className="text-center">
                              <button
                                type="button"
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
                        <span className="inline-block w-3.5 h-3.5 rounded-sm bg-red-500 border border-red-600" />
                        <span className="text-[var(--ink-base)]">Booked</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Side - Booking Summary */}
                  <div className="space-y-6">
                    {/* Price Information */}
                    <div className="space-y-4">
                      <h3 className="text-xl font-semibold text-[var(--ink-base)] dark:text-neutral-100">Ringkasan Booking</h3>
                      {!selectedSeat && (
                        <div className="text-sm text-[var(--ink-subtle)] mt-1">
                          Pilih seat terlebih dahulu
                        </div>
                      )}
                      
                      {selectedSeat && (
                        <div className="bg-gray-50 dark:bg-neutral-800 rounded-lg p-4">
                          <div className="text-lg font-medium text-[var(--ink-base)] dark:text-neutral-100">
                            Seat {selectedSeat.seat_number} : Rp {totalPrice.toLocaleString('id-ID')}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-neutral-400 mt-1">
                            {formData.selectedSeats.length} seats • {formData.selectedCategory === 'umum' ? 'Umum' : 'Pelajar'} (Rp {getSeatPrice().toLocaleString('id-ID')}/seat)
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Customer Info Summary */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-[var(--ink-base)] dark:text-neutral-100">Data Customer</h3>
                      <div className="space-y-3">
                        <div className="bg-gray-50 dark:bg-neutral-800 rounded-lg p-4 space-y-2">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-[var(--ink-base)] dark:text-neutral-100">Customer</span>
                            {formData.selectedSeats[0] && (
                              <span className="text-xs bg-[var(--brand-yellow)] text-black px-2 py-1 rounded">
                                Seat {seats.find(s => s.id === formData.selectedSeats[0])?.seat_number}
                              </span>
                            )}
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600 dark:text-neutral-400">Nama:</span>
                            <span className="text-sm font-medium text-[var(--ink-base)] dark:text-neutral-100">
                              {customer.fullName || '-'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600 dark:text-neutral-400">HP:</span>
                            <span className="text-sm font-medium text-[var(--ink-base)] dark:text-neutral-100">
                              {customer.phoneNumber || '-'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600 dark:text-neutral-400">Email:</span>
                            <span className="text-sm font-medium text-[var(--ink-base)] dark:text-neutral-100">
                              {customer.email || '-'}
                            </span>
                          </div>
                        </div>
                        <div className="bg-gray-50 dark:bg-neutral-800 rounded-lg p-4">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600 dark:text-neutral-400">Kategori:</span>
                            <span className="text-sm font-medium text-[var(--ink-base)] dark:text-neutral-100">
                              {formData.selectedCategory === 'umum' ? 'Umum' : 'Pelajar'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={
                    !customer.fullName || 
                    !customer.phoneNumber || 
                    !customer.email || 
                    (formData.selectedCategory === 'pelajar' && !customer.documentImage) || 
                    formData.selectedSeats.length === 0 || 
                    isLoading
                  }
                  className={`px-6 py-3 font-semibold rounded-lg transition-colors flex items-center gap-2 ${
                    !customer.fullName || 
                    !customer.phoneNumber || 
                    !customer.email || 
                    (formData.selectedCategory === 'pelajar' && !customer.documentImage) || 
                    formData.selectedSeats.length === 0 || 
                    isLoading
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-50'
                      : 'bg-[var(--brand-yellow)] text-black hover:bg-[var(--brand-yellow-hover)] cursor-pointer'
                  }`}
                >
                  {isLoading && <Loader2 className="w-5 h-5 animate-spin" />}
                  {isLoading ? 'Memproses...' : 'Buat Booking (CONFIRMED)'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
