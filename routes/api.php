<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\SeatController;
use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\ShiftAvailabilityController;
use App\Http\Controllers\Api\HolidaySettingsController;
use App\Http\Controllers\Api\AppearanceController;

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// Seats availability (public)
Route::get('/seats', [SeatController::class, 'index']);

// Shift availability (public)
Route::get('/shift-availability', [ShiftAvailabilityController::class, 'getAvailability']);
Route::post('/shift-availability', [ShiftAvailabilityController::class, 'saveAvailability']);

// Holiday settings (public)
Route::get('/holiday-settings', [HolidaySettingsController::class, 'index']);
Route::get('/holiday-settings/current', [HolidaySettingsController::class, 'getCurrentHoliday']);
Route::post('/holiday-settings', [HolidaySettingsController::class, 'store']);
Route::put('/holiday-settings/{id}', [HolidaySettingsController::class, 'update']);
Route::delete('/holiday-settings/{id}', [HolidaySettingsController::class, 'destroy']);

// Bookings (public for now, can add auth later)
Route::post('/bookings', [BookingController::class, 'store']);
Route::post('/bookings/{invoice}/proof', [BookingController::class, 'uploadProof']);
Route::get('/bookings/{invoice}/status', [BookingController::class, 'status']);

// Appearance settings (authenticated)
Route::middleware('auth')->group(function () {
    Route::get('/appearance', [AppearanceController::class, 'get']);
    Route::post('/appearance', [AppearanceController::class, 'update']);
});


