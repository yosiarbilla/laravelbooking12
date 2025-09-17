<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\HolidaySettings;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class HolidaySettingsController extends Controller
{
    /**
     * Get all holiday settings
     */
    public function index(): JsonResponse
    {
        $holidays = HolidaySettings::orderBy('start_date', 'desc')->get();
        
        return response()->json([
            'holidays' => $holidays
        ]);
    }

    /**
     * Get current active holiday
     */
    public function getCurrentHoliday(): JsonResponse
    {
        $holiday = HolidaySettings::getCurrentHoliday();
        
        return response()->json([
            'holiday' => $holiday
        ]);
    }

    /**
     * Store a new holiday setting
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'description' => 'nullable|string|max:255',
            'is_active' => 'boolean'
        ]);

        $holiday = HolidaySettings::create([
            'start_date' => $request->input('start_date'),
            'end_date' => $request->input('end_date'),
            'description' => $request->input('description'),
            'is_active' => $request->input('is_active', true)
        ]);

        return response()->json([
            'message' => 'Holiday setting created successfully',
            'holiday' => $holiday
        ], 201);
    }

    /**
     * Update a holiday setting
     */
    public function update(Request $request, $id): JsonResponse
    {
        $request->validate([
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'description' => 'nullable|string|max:255',
            'is_active' => 'boolean'
        ]);

        $holiday = HolidaySettings::findOrFail($id);
        
        $holiday->update([
            'start_date' => $request->input('start_date'),
            'end_date' => $request->input('end_date'),
            'description' => $request->input('description'),
            'is_active' => $request->input('is_active', true)
        ]);

        return response()->json([
            'message' => 'Holiday setting updated successfully',
            'holiday' => $holiday
        ]);
    }

    /**
     * Delete a holiday setting
     */
    public function destroy($id): JsonResponse
    {
        $holiday = HolidaySettings::findOrFail($id);
        $holiday->delete();

        return response()->json([
            'message' => 'Holiday setting deleted successfully'
        ]);
    }
}