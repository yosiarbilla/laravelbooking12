<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ManageBookingController extends Controller
{
    public function index()
    {
        // Get all bookings and group by original invoice number
        $allBookings = Booking::with('seat')
            ->orderBy('created_at', 'desc')
            ->get();

        // Group bookings by original invoice number
        $groupedBookings = $allBookings->groupBy(function ($booking) {
            return preg_replace('/-\d+$/', '', $booking->invoice_number);
        });

        // Transform grouped bookings into single entries
        $processedBookings = $groupedBookings->map(function ($bookings, $originalInvoiceNumber) {
            $firstBooking = $bookings->first();
            
            // Get all shifts for this original invoice number
            $allShifts = $bookings->pluck('shift')->sort()->values()->toArray();
            $shiftDisplay = count($allShifts) > 1 ? implode(' + ', $allShifts) : $firstBooking->shift;
            
            // Get all seat IDs
            $allSeats = $bookings->pluck('seat_id')->sort()->values()->toArray();
            $seatDisplay = count($allSeats) > 1 ? implode(', ', $allSeats) : $firstBooking->seat_id;
            
            // Check if all bookings have the same status
            $statuses = $bookings->pluck('status')->unique();
            $status = $statuses->count() === 1 ? $statuses->first() : 'mixed';
            
            return [
                'id' => $firstBooking->id, // Use first booking ID for actions
                'invoice_number' => $originalInvoiceNumber,
                'full_name' => $firstBooking->full_name,
                'phone_number' => $firstBooking->phone_number,
                'email' => $firstBooking->email,
                'booking_date' => $firstBooking->booking_date,
                'shift' => $firstBooking->shift,
                'shift_display' => $shiftDisplay,
                'all_shifts' => $allShifts,
                'seat_id' => $firstBooking->seat_id,
                'seat_display' => $seatDisplay,
                'all_seats' => $allSeats,
                'category' => $firstBooking->category,
                'status' => $status,
                'document_url' => $firstBooking->document_path ? asset('storage/'.$firstBooking->document_path) : null,
                'payment_proof_url' => $firstBooking->payment_proof_path ? asset('storage/'.$firstBooking->payment_proof_path) : null,
                'user_id' => $firstBooking->user_id,
                'is_admin_booking' => $firstBooking->is_admin_booking ?? false,
                'is_two_shift_booking' => $firstBooking->is_two_shift_booking ?? false,
                'booking_count' => $bookings->count(), // Number of individual bookings
                'all_booking_ids' => $bookings->pluck('id')->toArray(), // All booking IDs for this invoice
                'created_at' => $firstBooking->created_at,
                'updated_at' => $firstBooking->updated_at,
            ];
        });

        // Convert to paginated collection
        $currentPage = request()->get('page', 1);
        $perPage = 10;
        $offset = ($currentPage - 1) * $perPage;
        $items = $processedBookings->slice($offset, $perPage)->values();
        
        $bookings = new \Illuminate\Pagination\LengthAwarePaginator(
            $items,
            $processedBookings->count(),
            $perPage,
            $currentPage,
            [
                'path' => request()->url(),
                'pageName' => 'page',
            ]
        );

        return Inertia::render('admin/manage-booking', [
            'bookings' => $bookings,
        ]);
    }

    public function updateStatus(Request $request, Booking $booking)
    {
        try {
            $validated = $request->validate([
                'status' => 'required|in:pending,paid,confirmed,rejected,cancelled',
                'rejection_reason' => 'nullable|string|max:500',
            ]);

            $statusToSave = $validated['status'] === 'rejected' ? 'cancelled' : $validated['status'];
            
            // Get original invoice number (remove suffix for 2-shift booking)
            $originalInvoiceNumber = preg_replace('/-\d+$/', '', $booking->invoice_number);
            
            // Update all bookings with the same original invoice number (for 2-shift booking)
            $bookings = Booking::where('invoice_number', $originalInvoiceNumber)
                ->orWhere('invoice_number', 'LIKE', $originalInvoiceNumber . '-%')
                ->get();
            
            foreach ($bookings as $b) {
                $b->status = $statusToSave;
                $b->rejection_reason = $validated['rejection_reason'] ?? null;
                $b->save();
            }

            return response()->json([
                'message' => 'Status updated successfully', 
                'updated_count' => $bookings->count(),
                'booking' => $booking
            ]);
        } catch (\Exception $e) {
            \Log::error('Error updating booking status: ' . $e->getMessage());
            return response()->json(['error' => 'Failed to update status: ' . $e->getMessage()], 500);
        }
    }

    public function reschedule(Request $request, $id)
    {
        // Find booking by ID
        $booking = Booking::findOrFail($id);
        
        $validated = $request->validate([
            'booking_date' => 'required|date|after_or_equal:today',
            'shift' => 'required|in:A,B,C',
            'seat_id' => 'required|integer|exists:seats,id',
        ]);

        // Check if the new seat is available for the selected date and shift
        $existingBooking = Booking::where('booking_date', $validated['booking_date'])
            ->where('shift', $validated['shift'])
            ->where('seat_id', $validated['seat_id'])
            ->where('id', '!=', $booking->id)
            ->whereIn('status', ['pending', 'paid', 'confirmed'])
            ->first();

        if ($existingBooking) {
            return response()->json([
                'success' => false,
                'message' => 'Seat sudah dipesan untuk tanggal dan shift tersebut'
            ], 400);
        }

        // Update booking with new details
        $booking->booking_date = $validated['booking_date'];
        $booking->shift = $validated['shift'];
        $booking->seat_id = $validated['seat_id'];
        // Set status to confirmed after reschedule
        $booking->status = 'confirmed';
        $booking->save();

        return response()->json([
            'success' => true,
            'message' => 'Booking berhasil di-reschedule',
            'booking' => $booking
        ]);
    }
}



