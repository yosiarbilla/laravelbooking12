import React, { useEffect, useState } from 'react';
import { Head, Link, usePage, router } from '@inertiajs/react';
import { ArrowLeft, Home, ChevronRight, Check } from 'lucide-react';
import { type SharedData } from '@/types';
import PublicLayout from '@/layouts/public-layout';
import BreadcrumbBar from '@/components/breadcrumb-bar';
import Stepper from '@/components/stepper';
import HeaderBand from '@/components/header-band';
import FilterRow from '@/components/filter-row';
import RouteBanner from '@/components/route-banner';
import PreviewSeatSection from '@/components/preview-seat-section';
import BookCard from '@/components/book-card';
import PaySection from '@/components/pay-section';
import UploadProofSection from '@/components/upload-proof-section';
import ConfirmationSection from '@/components/confirmation-section';

export default function Reservation() {
    const { auth } = usePage<SharedData>().props;
    const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
    const [currentStep, setCurrentStep] = useState(0);
    const [passengerInfo, setPassengerInfo] = useState({
        fullName: '',
        phoneNumber: '',
        email: '',
        documentImage: null as File | null
    });
    const [bookingDetails, setBookingDetails] = useState({
        selectedDate: new Date().toISOString().split('T')[0],
        selectedShift: 'A',
        selectedCategory: 'umum',
        isTwoShiftBooking: false,
        bookingShifts: ['A']
    });
    const [invoiceNumber, setInvoiceNumber] = useState<string>('');
    const [isHoliday, setIsHoliday] = useState(false);

    const STORAGE_KEY = 'reservation_draft_v1';

    // Check if current date is holiday
    useEffect(() => {
        const checkHoliday = async () => {
            try {
                const res = await fetch('/api/holiday-settings/current', { 
                    headers: { Accept: 'application/json' } 
                });
                if (!res.ok) {
                    setIsHoliday(false);
                    return;
                }
                const json = await res.json();
                setIsHoliday(!!json.holiday);
            } catch (error) {
                console.error('Failed to check holiday:', error);
                setIsHoliday(false);
            }
        };
        checkHoliday();
    }, []);

    // Restore draft on mount
    useEffect(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return;
            const draft = JSON.parse(raw);
            if (draft) {
                setSelectedSeats(draft.selectedSeats ?? []);
                setPassengerInfo({
                    fullName: draft.passengerInfo?.fullName ?? '',
                    phoneNumber: draft.passengerInfo?.phoneNumber ?? '',
                    email: draft.passengerInfo?.email ?? '',
                    documentImage: null,
                });
                setBookingDetails(draft.bookingDetails ?? bookingDetails);
                setInvoiceNumber(draft.invoiceNumber ?? '');
                setCurrentStep(draft.currentStep ?? 0);
            }
        } catch {}
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Persist draft whenever important state changes
    useEffect(() => {
        const draft = {
            selectedSeats,
            currentStep,
            passengerInfo: { fullName: passengerInfo.fullName, phoneNumber: passengerInfo.phoneNumber, email: passengerInfo.email },
            bookingDetails,
            invoiceNumber,
        };
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(draft)); } catch {}
    }, [selectedSeats, currentStep, passengerInfo.fullName, passengerInfo.phoneNumber, bookingDetails, invoiceNumber]);

    const handleSeatSelect = (seatId: string) => {
        setSelectedSeats(prev => {
            if (prev.includes(seatId)) {
                // Jika kursi sudah dipilih, batalkan pilihan
                return prev.filter(id => id !== seatId);
            } else {
                // Jika kursi belum dipilih, ganti dengan kursi yang dipilih (maksimal 1)
                return [seatId];
            }
        });
    };

    const handlePassengerInfoChange = (info: { fullName: string; phoneNumber: string; email?: string; documentImage?: File | null }) => {
        setPassengerInfo({
            fullName: info.fullName,
            phoneNumber: info.phoneNumber,
            email: info.email ?? '',
            documentImage: info.documentImage ?? null,
        });
    };

    const handleContinueToPay = () => {
        // Always generate new invoice number when entering pay section
        const timestamp = Date.now().toString();
        const randomPart = Math.random().toString(36).substr(2, 5).toUpperCase();
        const newInvoiceNumber = `INV${timestamp}${randomPart}`.substring(0, 15);
        setInvoiceNumber(newInvoiceNumber);
        
        setCurrentStep(1);
        // You can also redirect to a separate payment page here
        // router.visit('/payment');
    };

    const handleBackToBook = () => {
        setCurrentStep(0);
    };

    const handleContinueToConfirmed = () => {
        setCurrentStep(3);
    };

    const handleGoToUpload = () => {
        setCurrentStep(2);
    };

    const handleProofSubmitted = async (file: File) => {
        try {
            const formData = new FormData();
            formData.append('document', file);

            const response = await fetch(`/api/bookings/${invoiceNumber}/proof`, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json',
                },
                credentials: 'same-origin',
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || 'Gagal mengupload bukti pembayaran');
            }

            setCurrentStep(3);
        } catch (error: any) {
            alert(error.message || 'Terjadi kesalahan saat mengupload bukti pembayaran');
        }
    };

    const getTotalPrice = () => {
        let pricePerSeat;
        if (bookingDetails.isTwoShiftBooking) {
            pricePerSeat = bookingDetails.selectedCategory === 'umum' ? 60000 : 40000;
        } else {
            pricePerSeat = bookingDetails.selectedCategory === 'umum' ? 35000 : 25000;
        }
        return selectedSeats.length * pricePerSeat;
    };

    // Breadcrumb data
    const breadcrumbs = [
        { label: 'Home', href: '/' },
        { label: 'Reservation' }
    ];

    // Stepper data
    const steps = [
        { id: '1', label: 'Book', completed: true },
        { id: '2', label: 'Pay', completed: false },
        { id: '3', label: 'Upload Bukti Pembayaran', completed: false },
        { id: '4', label: 'Confirmed', completed: false }
    ];

    // Filter data
    const filters = [
    ];

    return (
        <PublicLayout auth={auth}>
            <Head title="Reservation">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
            </Head>
            
            {/* Breadcrumb Bar */}
            <BreadcrumbBar breadcrumbs={breadcrumbs} />

            {/* Stepper - Only show when not holiday */}
            {!isHoliday && <Stepper steps={steps} currentStep={currentStep} />}

            {/* Header Band */}
            {/* <HeaderBand 
                title="Booking" 
                showBackButton={true}
                backHref="/"
            /> */}

    

        

            {/* Preview Seat Section */}
            {/* <PreviewSeatSection 
                onSeatSelect={handleSeatSelect}
                selectedSeats={selectedSeats}
            /> */}

            {/* Conditional Rendering Based on Current Step */}
            {currentStep === 0 && (
                <BookCard 
                    onSeatSelect={handleSeatSelect}
                    selectedSeats={selectedSeats}
                    onPassengerInfoChange={handlePassengerInfoChange}
                    onContinueToReview={handleContinueToPay}
                    onBookingDetailsChange={setBookingDetails}
                />
            )}

            {currentStep === 1 && (
                <PaySection
                    passengerInfo={passengerInfo}
                    selectedSeats={selectedSeats}
                    selectedDate={bookingDetails.selectedDate}
                    selectedShift={bookingDetails.selectedShift}
                    selectedCategory={bookingDetails.selectedCategory}
                    isTwoShiftBooking={bookingDetails.isTwoShiftBooking}
                    bookingShifts={bookingDetails.bookingShifts}
                    totalPrice={getTotalPrice()}
                    invoiceNumber={invoiceNumber}
                    onBackToBook={handleBackToBook}
                    onContinueToConfirmed={handleGoToUpload}
                    onInvoiceNumberUpdate={(newInvoiceNumber) => setInvoiceNumber(newInvoiceNumber)}
                />
            )}

            {currentStep === 2 && (
                <UploadProofSection
                    passengerInfo={passengerInfo}
                    invoiceNumber={invoiceNumber}
                    selectedSeats={selectedSeats}
                    onBackToPay={() => setCurrentStep(1)}
                    onSubmitProof={handleProofSubmitted}
                />
            )}

            {currentStep === 3 && (
                <ConfirmationSection
                    passengerInfo={passengerInfo}
                    bookingDetails={bookingDetails}
                    selectedSeats={selectedSeats}
                    totalPrice={getTotalPrice()}
                    invoiceNumber={invoiceNumber}
                    onCheckStatus={() => router.visit('/status')}
                    onBookAgain={() => {
                        setCurrentStep(0);
                        setSelectedSeats([]);
                        setInvoiceNumber('');
                        try { localStorage.removeItem(STORAGE_KEY); } catch {}
                    }}
                />
            )}
        </PublicLayout>
    );
}
