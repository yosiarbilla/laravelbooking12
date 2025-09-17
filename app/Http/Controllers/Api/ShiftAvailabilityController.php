<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ShiftAvailability;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ShiftAvailabilityController extends Controller
{
    /**
     * Get shift availability for a specific date
     */
    public function getAvailability(Request $request): JsonResponse
    {
        $date = $request->query('date');
        
        if (!$date) {
            return response()->json(['error' => 'Date parameter is required'], 400);
        }

        // Get availability from database
        $availability = ShiftAvailability::where('date', $date)->first();
        
        if ($availability) {
            return response()->json([
                'date' => $date,
                'shifts' => [
                    'shift_a' => $availability->shift_a,
                    'shift_b' => $availability->shift_b,
                    'shift_c' => $availability->shift_c,
                ]
            ]);
        }

        // If no record found, return default (all shifts active)
        return response()->json([
            'date' => $date,
            'shifts' => [
                'shift_a' => true,
                'shift_b' => true,
                'shift_c' => true,
            ]
        ]);
    }

    /**
     * Save shift availability for a specific date
     */
    public function saveAvailability(Request $request): JsonResponse
    {
        $request->validate([
            'date' => 'required|date',
            'shifts' => 'required|array',
            'shifts.shift_a' => 'required|boolean',
            'shifts.shift_b' => 'required|boolean',
            'shifts.shift_c' => 'required|boolean',
        ]);

        $date = $request->input('date');
        $shifts = $request->input('shifts');

        // Update or create availability record
        ShiftAvailability::updateOrCreate(
            ['date' => $date],
            [
                'shift_a' => $shifts['shift_a'],
                'shift_b' => $shifts['shift_b'],
                'shift_c' => $shifts['shift_c'],
            ]
        );

        return response()->json([
            'message' => 'Shift availability saved successfully',
            'date' => $date,
            'shifts' => $shifts
        ]);
    }
}
