<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use Illuminate\Http\Request;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function getTodayStats()
    {
        // Get today's date in WIB timezone
        $today = Carbon::now('Asia/Jakarta')->format('Y-m-d');
        
        // Get today's bookings
        $todayBookings = Booking::where('booking_date', $today)->get();
        
        // Calculate today's revenue based on category
        $todayRevenue = 0;
        foreach ($todayBookings as $booking) {
            if ($booking->status === 'confirmed') {
                if ($booking->category === 'umum') {
                    $todayRevenue += 35000;
                } elseif ($booking->category === 'pelajar') {
                    $todayRevenue += 25000;
                }
            }
        }
        
        // Get other stats
        $totalBookings = Booking::count();
        $pendingBookings = Booking::where('status', 'pending')->count();
        $confirmedBookings = Booking::where('status', 'confirmed')->count();
        $cancelledBookings = Booking::where('status', 'cancelled')->count();
        $todayBookingsCount = $todayBookings->count();
        
        // Get this week's bookings (Monday to Sunday)
        $startOfWeek = Carbon::now('Asia/Jakarta')->startOfWeek();
        $endOfWeek = Carbon::now('Asia/Jakarta')->endOfWeek();
        $thisWeekBookings = Booking::whereBetween('booking_date', [$startOfWeek->format('Y-m-d'), $endOfWeek->format('Y-m-d')])->count();
        
        // Calculate occupancy rate (assuming 20 seats per shift, 3 shifts per day = 60 total seats per day)
        $totalSeatsPerDay = 60; // 20 seats × 3 shifts
        $occupiedSeatsToday = $todayBookings->where('status', 'confirmed')->count();
        $occupancyRate = $totalSeatsPerDay > 0 ? round(($occupiedSeatsToday / $totalSeatsPerDay) * 100) : 0;
        
        return response()->json([
            'totalBookings' => $totalBookings,
            'pendingBookings' => $pendingBookings,
            'confirmedBookings' => $confirmedBookings,
            'cancelledBookings' => $cancelledBookings,
            'todayBookings' => $todayBookingsCount,
            'thisWeekBookings' => $thisWeekBookings,
            'todayRevenue' => $todayRevenue,
            'occupancyRate' => $occupancyRate,
            'lastUpdated' => Carbon::now('Asia/Jakarta')->format('Y-m-d H:i:s')
        ]);
    }
}
