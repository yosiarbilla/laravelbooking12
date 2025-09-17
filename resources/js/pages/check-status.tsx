import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { CheckCircle2, XCircle, Search, Home as HomeIcon, ChevronRight, Eye, Calendar, Clock, User, Phone, Mail, MapPin } from 'lucide-react';
import NavbarNew from '@/components/navbar-new';
import { Dialog, DialogContent } from '@/components/ui/dialog';

export default function CheckStatus() {
  const [invoice, setInvoice] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [result, setResult] = React.useState<null | {
    status: string;
    rejection_reason?: string | null;
    booking?: any;
  }>(null);
  const [showDetailsModal, setShowDetailsModal] = React.useState(false);

  // Check for invoice parameter in URL on component mount
  React.useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const invoiceParam = urlParams.get('invoice');
    if (invoiceParam) {
      setInvoice(invoiceParam);
      // Auto-submit if invoice is provided in URL
      handleInvoiceCheck(invoiceParam);
    }
  }, []);

  const handleInvoiceCheck = async (invoiceNumber: string) => {
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const res = await fetch(`/api/bookings/${encodeURIComponent(invoiceNumber)}/status`, {
        headers: { Accept: 'application/json' },
        credentials: 'same-origin',
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j?.message || 'Invoice tidak ditemukan.');
      }
      const j = await res.json();
      const booking = j?.data;
      setResult({ 
        status: booking?.status || 'pending', 
        rejection_reason: booking?.rejection_reason,
        booking: booking
      });
    } catch (err: any) {
      setError(err?.message || 'Gagal memuat status.');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = invoice.trim();
    if (!trimmed) {
      setError('Masukkan nomor invoice.');
      return;
    }
    await handleInvoiceCheck(trimmed);
  };

  const badgeClass = (status: string) => {
    if (status === 'confirmed') return 'bg-[#D1FADF] text-[#065F46]';
    if (status === 'rejected' || status === 'cancelled') return 'bg-[#FF0000] text-white';
    if (status === 'paid') return 'bg-[#D9E7FF] text-[#1E40AF]';
    return 'bg-[#FEEFCB] text-[#9A6A00]';
  };

  const formatDateToDDMMYYYY = (dateString: string): string => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900">
      <Head title="Cek Status Seat">
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </Head>

      {/* Navbar konsisten */}
      <NavbarNew />

      {/* Breadcrumb bar */}
      <div className="w-full bg-[var(--brand-yellow)]">
        <div className="max-w-[1280px] mx-auto px-8 h-12 flex items-center gap-3 text-sm text-[#2B2B2B]">
          <HomeIcon className="w-4 h-4" />
          <Link href="/" className="hover:opacity-80">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="font-medium">Cek Status Seat</span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-[var(--ink-base)] dark:text-neutral-100">Cek Status Seat</h1>
        <p className="mt-2 text-[15px] text-[#6B7280] dark:text-neutral-400">Masukkan nomor invoice untuk melihat status booking Anda.</p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2">
              <Search className="w-5 h-5 text-[var(--brand-yellow)]" />
            </div>
            <input
              type="text"
              placeholder="Masukkan nomor invoice (contoh: INV-XXXX)"
              value={invoice}
              onChange={(e) => setInvoice(e.target.value)}
              required
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[var(--brand-yellow)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)]/20 transition-all"
            />
          </div>
          <div className="flex gap-3">
            <button type="submit" disabled={loading} className={`px-5 py-3 rounded-lg text-sm font-semibold text-black bg-[var(--brand-yellow)] hover:brightness-95 transition ${loading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}>
              {loading ? 'Memeriksa…' : 'Cek Status'}
            </button>
            <button type="button" onClick={()=>{setInvoice(''); setResult(null); setError(null);}} className="px-5 py-3 rounded-lg text-sm font-semibold border-2 border-gray-200 hover:bg-gray-50 dark:hover:bg-neutral-800">
              Reset
            </button>
          </div>
        </form>

        {error && (
          <div className="mt-4 px-4 py-3 rounded-lg border border-red-200 bg-red-50 text-red-700 text-sm">{error}</div>
        )}

        {result && (
          <div className="mt-6 p-5 rounded-2xl border border-[#E5E7EB] dark:border-sidebar-border bg-white dark:bg-neutral-900 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
            <div className="flex items-center justify-between gap-3">
              <div className="text-[15px] text-[#374151] dark:text-neutral-300">Status Booking</div>
              <div className="flex items-center gap-3">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${badgeClass(result.status)}`}>
                  {result.status}
                </span>
                <button
                  onClick={() => setShowDetailsModal(true)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
                >
                  <Eye className="w-3 h-3" />
                  Details
                </button>
              </div>
            </div>
            {(result.status === 'rejected' || result.status === 'cancelled') && (
              <div className="mt-4 flex items-start gap-2 text-sm">
                <XCircle className="w-4 h-4 text-red-600 mt-0.5" />
                <div className="text-[#6B7280] dark:text-neutral-400">
                  <div className="font-medium text-[var(--ink-base)] dark:text-neutral-100 mb-1">Alasan Penolakan</div>
                  <div>{result.rejection_reason || 'Tidak ada alasan yang diberikan.'}</div>
                </div>
              </div>
            )}
            {result.status === 'confirmed' && (
              <div className="mt-4 flex items-center gap-2 text-sm text-green-700">
                <CheckCircle2 className="w-4 h-4" />
                <span>Booking Anda telah dikonfirmasi.</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal Details */}
      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent className="max-w-2xl w-[95vw] max-h-[90vh] p-0 overflow-y-auto rounded-[16px] border border-[#E5E7EB] dark:border-sidebar-border bg-white dark:bg-neutral-900">
          <div className="px-6 py-4 border-b border-[#E5E7EB] dark:border-sidebar-border">
            <h2 className="text-lg font-semibold text-[var(--ink-base)]">Detail Booking</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Informasi lengkap booking Anda
            </p>
          </div>
          
          <div className="px-6 py-4 space-y-6">
            {result?.booking && (
              <>
                {/* Invoice & Status */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Invoice Number</label>
                    <div className="p-3 bg-gray-50 dark:bg-neutral-800 rounded-lg">
                      <span className="text-sm font-mono text-gray-900 dark:text-gray-100">{result.booking.invoice_number}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Status</label>
                    <div className="p-3 bg-gray-50 dark:bg-neutral-800 rounded-lg">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${badgeClass(result.booking.status)}`}>
                        {result.booking.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Personal Information */}
                <div className="space-y-4">
                  <h3 className="text-md font-semibold text-[var(--ink-base)] flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Informasi Pribadi
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Nama Lengkap</label>
                      <div className="p-3 bg-gray-50 dark:bg-neutral-800 rounded-lg">
                        <span className="text-sm text-gray-900 dark:text-gray-100">{result.booking.full_name}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Kategori</label>
                      <div className="p-3 bg-gray-50 dark:bg-neutral-800 rounded-lg">
                        <span className="text-sm text-gray-900 dark:text-gray-100 capitalize">{result.booking.category}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        Nomor Telepon
                      </label>
                      <div className="p-3 bg-gray-50 dark:bg-neutral-800 rounded-lg">
                        <span className="text-sm text-gray-900 dark:text-gray-100">{result.booking.phone_number}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        Email
                      </label>
                      <div className="p-3 bg-gray-50 dark:bg-neutral-800 rounded-lg">
                        <span className="text-sm text-gray-900 dark:text-gray-100">{result.booking.email}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Booking Details */}
                <div className="space-y-4">
                  <h3 className="text-md font-semibold text-[var(--ink-base)] flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Detail Booking
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Tanggal Booking
                      </label>
                      <div className="p-3 bg-gray-50 dark:bg-neutral-800 rounded-lg">
                        <span className="text-sm text-gray-900 dark:text-gray-100">{formatDateToDDMMYYYY(result.booking.booking_date)}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Shift
                      </label>
                      <div className="p-3 bg-gray-50 dark:bg-neutral-800 rounded-lg">
                        <span className="text-sm text-gray-900 dark:text-gray-100">
                          {result.booking.all_shifts && result.booking.all_shifts.length > 1 
                            ? `Shift ${result.booking.all_shifts.join(' & ')}`
                            : `Shift ${result.booking.shift}`
                          }
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        Nomor Seat
                      </label>
                      <div className="p-3 bg-gray-50 dark:bg-neutral-800 rounded-lg">
                        <span className="text-sm text-gray-900 dark:text-gray-100">Seat {result.booking.seat_id}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Rejection Reason (if applicable) */}
                {(result.booking.status === 'rejected' || result.booking.status === 'cancelled') && result.booking.rejection_reason && (
                  <div className="space-y-4">
                    <h3 className="text-md font-semibold text-[var(--ink-base)] flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-red-600" />
                      Alasan Penolakan
                    </h3>
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                      <p className="text-sm text-red-700 dark:text-red-300">{result.booking.rejection_reason}</p>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          <div className="px-6 py-4 border-t border-[#E5E7EB] dark:border-sidebar-border flex justify-end">
            <button
              onClick={() => setShowDetailsModal(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-neutral-700 rounded-lg hover:bg-gray-200 dark:hover:bg-neutral-600 transition-colors cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}


