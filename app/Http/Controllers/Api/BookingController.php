<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Mail\BookingConfirmation;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Mail;
use Illuminate\Http\Request;

class BookingController extends Controller
{
    // create booking (pending)
    public function store(Request $request)
    {
        try {
            \Log::info('Booking request received', [
                'data' => $request->all(),
                'files' => $request->files->all()
            ]);
            
            $validated = $request->validate([
            'seat_id' => 'required|exists:seats,id',
            'booking_date' => 'required|date',
            'shift' => 'required|in:A,B,C',
            'category' => 'required|in:umum,pelajar',
            'full_name' => 'required|string',
            'phone_number' => 'required|string|max:20',
            'email' => 'required|email',
            'document' => 'nullable|file|mimes:jpg,jpeg,png,pdf|max:1024',
            'invoice_number' => 'required|string|unique:bookings,invoice_number',
            'is_two_shift_booking' => 'nullable|string|in:true,false',
            'booking_shifts' => 'nullable|string',
            'is_admin_booking' => 'nullable|string|in:true,false',
        ]);

        $documentPath = null;
        if ($request->hasFile('document')) {
            $documentPath = $request->file('document')->store('proofs/documents', 'public');
        }

        // Check if booking is created by admin (from request or authenticated admin users)
        $isAdminBooking = ($validated['is_admin_booking'] ?? 'false') === 'true' || ($request->user() && $request->user()->isAdmin());
        
        // Parse booking shifts for 2-shift booking
        $bookingShifts = [];
        if (!empty($validated['booking_shifts'])) {
            $bookingShifts = json_decode($validated['booking_shifts'], true);
        }
        
        // Create bookings for each shift
        $bookings = [];
        $shiftsToBook = !empty($bookingShifts) ? $bookingShifts : [$validated['shift']];
        
        foreach ($shiftsToBook as $index => $shift) {
            // Create unique invoice number for each booking record
            $uniqueInvoiceNumber = count($shiftsToBook) > 1 
                ? $validated['invoice_number'] . '-' . ($index + 1)
                : $validated['invoice_number'];
                
            $booking = Booking::create([
                'invoice_number' => $uniqueInvoiceNumber,
                'user_id' => optional($request->user())->id,
                'seat_id' => $validated['seat_id'],
                'booking_date' => $validated['booking_date'],
                'shift' => $shift,
                'category' => $validated['category'],
                'full_name' => $validated['full_name'],
                'phone_number' => $validated['phone_number'],
                'email' => $validated['email'],
                'document_path' => $documentPath,
                'status' => $isAdminBooking ? 'confirmed' : 'pending',
                'is_admin_booking' => $isAdminBooking,
                'is_two_shift_booking' => $validated['is_two_shift_booking'] === 'true',
            ]);
            $bookings[] = $booking->load('seat');
        }

        // Send email notification to user
        try {
            $firstBooking = $bookings[0];
            $originalInvoiceNumber = $validated['invoice_number'];
            $allShifts = array_column($bookings, 'shift');
            $isTwoShiftBooking = count($bookings) > 1;
            
            Mail::to($firstBooking->email)->send(new BookingConfirmation(
                $firstBooking,
                $originalInvoiceNumber,
                $allShifts,
                $isTwoShiftBooking
            ));
        } catch (\Exception $e) {
            // Log email error but don't fail the booking
            \Log::error('Failed to send booking confirmation email: ' . $e->getMessage());
        }

        return response()->json(['data' => $bookings], 201);
        
        } catch (\Exception $e) {
            \Log::error('Booking creation failed: ' . $e->getMessage(), [
                'trace' => $e->getTraceAsString()
            ]);
            
            return response()->json([
                'message' => 'Gagal membuat booking: ' . $e->getMessage()
            ], 500);
        }
    }

    // upload/replace payment proof by invoice
    public function uploadProof(Request $request, string $invoice)
    {
        $request->validate([
            'document' => 'required|file|mimes:jpg,jpeg,png,pdf|max:1024',
        ]);

        // Find booking by invoice number (handle both original and suffixed invoices)
        $booking = Booking::where('invoice_number', trim($invoice))
            ->orWhere('invoice_number', 'LIKE', trim($invoice) . '-%')
            ->first();
            
        if (!$booking) {
            return response()->json(['message' => 'Booking tidak ditemukan untuk invoice ini.'], 404);
        }

        // Update payment proof for all bookings with this invoice number (for 2-shift booking)
        $bookings = Booking::where('invoice_number', trim($invoice))
            ->orWhere('invoice_number', 'LIKE', trim($invoice) . '-%')
            ->get();

        foreach ($bookings as $booking) {
            if ($booking->payment_proof_path) {
                Storage::disk('public')->delete($booking->payment_proof_path);
            }
            $booking->payment_proof_path = $request->file('document')->store('proofs/payments', 'public');
            $booking->save();
        }

        // Return original invoice number without suffix for user display
        $originalInvoiceNumber = $booking->invoice_number;
        if (strpos($originalInvoiceNumber, '-') !== false) {
            $originalInvoiceNumber = substr($originalInvoiceNumber, 0, strpos($originalInvoiceNumber, '-'));
        }
        $bookingData = $booking->toArray();
        $bookingData['invoice_number'] = $originalInvoiceNumber;
        
        return response()->json(['message' => 'Uploaded', 'data' => $bookingData]);
    }

    // get status by invoice
    public function status(string $invoice)
    {
        // Find booking by invoice number (handle both original and suffixed invoices)
        $booking = Booking::where('invoice_number', trim($invoice))
            ->orWhere('invoice_number', 'LIKE', trim($invoice) . '-%')
            ->first();
        
        if (!$booking) {
            return response()->json([
                'message' => 'Data tidak ditemukan'
            ], 404);
        }
        
        // Get all bookings with this invoice number (for 2-shift booking)
        $allBookings = Booking::where('invoice_number', trim($invoice))
            ->orWhere('invoice_number', 'LIKE', trim($invoice) . '-%')
            ->get();
        
        // Return the first booking with additional info about all shifts
        $bookingData = $booking->toArray();
        $bookingData['all_shifts'] = $allBookings->pluck('shift')->sort()->values()->toArray();
        $bookingData['is_two_shift_booking'] = $allBookings->count() > 1;
        
        // Return original invoice number without suffix for user display
        $originalInvoiceNumber = $booking->invoice_number;
        if (strpos($originalInvoiceNumber, '-') !== false) {
            $originalInvoiceNumber = substr($originalInvoiceNumber, 0, strpos($originalInvoiceNumber, '-'));
        }
        $bookingData['invoice_number'] = $originalInvoiceNumber;
        
        return response()->json(['data' => $bookingData]);
    }
}
