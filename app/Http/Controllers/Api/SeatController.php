<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Seat;
use App\Models\Booking;
use Illuminate\Http\Request;

class SeatController extends Controller
{
    // list seats with availability for given date and shift
    public function index(Request $request)
    {
        $request->validate([
            'date' => 'required|date',
            'shift' => 'required|in:A,B,C',
        ]);

        $bookedSeatIds = Booking::query()
            ->whereDate('booking_date', $request->date)
            ->where('shift', $request->shift)
            ->where('status', 'confirmed')
            ->pluck('seat_id')
            ->all();

        $seats = Seat::orderBy('seat_number')
            ->get()
            ->map(function (Seat $seat) use ($bookedSeatIds) {
                return [
                    'id' => $seat->id,
                    'seat_number' => $seat->seat_number,
                    'reserved' => in_array($seat->id, $bookedSeatIds),
                ];
            });

        return response()->json(['data' => $seats]);
    }
}
