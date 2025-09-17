import React, { useState, useEffect } from 'react';
import { ArrowLeft, User, Phone, Calendar, Clock, Tag, CreditCard, Copy, Check } from 'lucide-react';

type Props = {
  passengerInfo: { fullName: string; phoneNumber: string; email?: string; documentImage?: File | null };
  selectedSeats: string[];
  selectedDate: string;
  selectedShift: string;
  selectedCategory: string;
  isTwoShiftBooking?: boolean;
  bookingShifts?: string[];
  totalPrice: number;
  invoiceNumber: string;
  onBackToBook: () => void;
  onContinueToConfirmed: () => void;
  onInvoiceNumberUpdate?: (newInvoiceNumber: string) => void;
};

export default function PaySection({ 
  passengerInfo, 
  selectedSeats, 
  selectedDate, 
  selectedShift, 
  selectedCategory, 
  isTwoShiftBooking = false,
  bookingShifts = [],
  totalPrice, 
  invoiceNumber, 
  onBackToBook, 
  onContinueToConfirmed,
  onInvoiceNumberUpdate
}: Props) {
  const [loading, setLoading] = useState(false);
  const [showBackModal, setShowBackModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [currentInvoiceNumber, setCurrentInvoiceNumber] = useState(invoiceNumber);
  const [hasTransferred, setHasTransferred] = useState(false);

  // Update currentInvoiceNumber when invoiceNumber prop changes
  useEffect(() => {
    setCurrentInvoiceNumber(invoiceNumber);
  }, [invoiceNumber]);

  const bankInfo = {
    bank: 'BANK JAGO',
    name: 'YOSI ARBILLA',
    account: '108395116993'
  };

  const handleBackClick = () => {
    setShowBackModal(true);
  };

  const handleBackConfirm = () => {
    setShowBackModal(false);
    onBackToBook();
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const submitBooking = async () => {
    if (selectedSeats.length === 0) {
      alert('Pilih seat terlebih dahulu');
      return;
    }

    setLoading(true);
    try {
      // Get CSRF token
      const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
      
      const formData = new FormData();
      formData.append('seat_id', selectedSeats[0]); // Ambil seat pertama
      formData.append('booking_date', selectedDate);
      formData.append('shift', selectedShift);
      formData.append('category', selectedCategory);
      formData.append('full_name', passengerInfo.fullName);
      formData.append('phone_number', passengerInfo.phoneNumber);
      formData.append('email', passengerInfo.email || '');
      formData.append('invoice_number', currentInvoiceNumber);
      formData.append('is_two_shift_booking', isTwoShiftBooking.toString());
      formData.append('booking_shifts', JSON.stringify(bookingShifts));
      formData.append('is_admin_booking', 'false'); // User booking
      
      if (passengerInfo.documentImage) {
        formData.append('document', passengerInfo.documentImage);
      }

      // Debug: Log form data
      console.log('Sending booking data:', {
        seat_id: selectedSeats[0],
        booking_date: selectedDate,
        shift: selectedShift,
        category: selectedCategory,
        full_name: passengerInfo.fullName,
        phone_number: passengerInfo.phoneNumber,
        email: passengerInfo.email,
        invoice_number: currentInvoiceNumber,
        is_two_shift_booking: isTwoShiftBooking.toString(),
        booking_shifts: JSON.stringify(bookingShifts),
        is_admin_booking: 'false'
      });

      const response = await fetch(`${window.location.origin}/api/bookings`, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
          ...(csrfToken && { 'X-CSRF-TOKEN': csrfToken }),
        },
        credentials: 'same-origin',
      });

      if (!response.ok) {
        let errorMessage = 'Gagal membuat booking';
        try {
          const error = await response.json();
          errorMessage = error.message || error.error || errorMessage;
        } catch (e) {
          errorMessage = `HTTP ${response.status}: ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      onContinueToConfirmed();
    } catch (error: any) {
      console.error('Booking error:', error);
      
      let errorMessage = 'Terjadi kesalahan saat membuat booking';
      
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        errorMessage = 'Tidak dapat terhubung ke server. Pastikan server Laravel berjalan.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 lg:px-8 py-8">
      <div className="w-full bg-white border border-[var(--card-border)] rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.10)] overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[var(--divider)]">
          <div className="flex items-center gap-4">
            <button
              onClick={handleBackClick}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[color:var(--brand-yellow)]/15 text-[var(--ink-base)] hover:bg-[color:var(--brand-yellow)] hover:text-black transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
            <h2 className="text-2xl font-semibold text-[var(--ink-base)]">Pembayaran</h2>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Booking Details */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-[var(--ink-base)]">Detail Booking</h3>
            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-3">
                <User className="w-4 h-4 text-[var(--brand-yellow)]" />
                <span className="text-[var(--ink-base)]">{passengerInfo.fullName}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[var(--brand-yellow)]" />
                <span className="text-[var(--ink-base)]">{passengerInfo.phoneNumber}</span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-[var(--brand-yellow)]" />
                <span className="text-[var(--ink-base)]">
                  {new Date(selectedDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[var(--brand-yellow)]" />
                <span className="text-[var(--ink-base)]">
                  {isTwoShiftBooking && bookingShifts.length > 1 
                    ? `Shift ${bookingShifts.join(' + ')}` 
                    : `Shift ${selectedShift}`
                  }
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Tag className="w-4 h-4 text-[var(--brand-yellow)]" />
                <span className="text-[var(--ink-base)] capitalize">{selectedCategory}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-24 text-[var(--ink-subtle)]">Seat</span>
                <span className="text-[var(--ink-base)] font-medium">{selectedSeats.join(', ')}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-24 text-[var(--ink-subtle)]">Invoice</span>
                <span className="text-[var(--ink-base)] font-medium">{currentInvoiceNumber}</span>
              </div>
              <div className="pt-2 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-[var(--ink-base)]">Total</span>
                  <span className="text-lg font-bold text-[var(--ink-base)]">Rp {totalPrice.toLocaleString('id-ID')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Instructions */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-[var(--ink-base)]">Instruksi Pembayaran</h3>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-black-600" />
                <span className="font-semibold text-black-800">Transfer Manual</span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Bank:</span>
                  <span className="font-medium text-[var(--ink-base)]">{bankInfo.bank}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Nama:</span>
                  <span className="font-medium text-[var(--ink-base)]">{bankInfo.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Rekening:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-[var(--ink-base)]">{bankInfo.account}</span>
                    <button
                      onClick={() => copyToClipboard(bankInfo.account)}
                      className="p-1 rounded hover:bg-blue-100 transition-colors"
                    >
                      {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4 text-blue-600" />}
                    </button>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Jumlah:</span>
                  <span className="font-bold text-[var(--brand-black)]">Rp {totalPrice.toLocaleString('id-ID')}</span>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800">
                <strong>Catatan:</strong> Lakukan transfer sesuai nominal yang tertera. Setelah transfer, klik tombol "Konfirmasi" untuk melanjutkan ke langkah upload bukti pembayaran.
              </p>
            </div>

            {/* Transfer Confirmation Checkbox */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <input
                  id="hasTransferred"
                  type="checkbox"
                  checked={hasTransferred}
                  onChange={(e) => setHasTransferred(e.target.checked)}
                  className="w-5 h-5 text-[var(--brand-yellow)] bg-white border-2 border-gray-300 rounded focus:ring-[var(--brand-yellow)] focus:ring-2"
                />
                <label htmlFor="hasTransferred" className="text-sm font-medium text-blue-800 cursor-pointer">
                  Sudah transfer?
                </label>
              </div>
              <p className="text-xs text-blue-600 mt-2">
                Centang checkbox ini setelah Anda melakukan transfer untuk mengaktifkan tombol konfirmasi.
              </p>
            </div>

            <button
              onClick={submitBooking}
              disabled={loading || !hasTransferred}
              className={`w-full py-3 rounded-lg font-medium transition-all ${
                loading || !hasTransferred
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-50'
                  : 'bg-[var(--brand-yellow)] text-black hover:bg-[var(--brand-yellow-hover)] cursor-pointer'
              }`}
            >
              {loading ? 'Memproses...' : 'Konfirmasi'}
            </button>
          </div>
        </div>
      </div>

      {/* Back Confirmation Modal */}
      {showBackModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md mx-4">
            <h3 className="text-lg font-semibold text-[var(--ink-base)] mb-4">Konfirmasi</h3>
            <p className="text-gray-600 mb-6">Apakah Anda yakin ingin kembali ke halaman sebelumnya? Data yang sudah diisi akan tersimpan.</p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowBackModal(false)}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Batal
              </button>
              <button
                onClick={handleBackConfirm}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors"
              >
                Ya, Kembali
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


