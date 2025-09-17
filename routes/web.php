<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
Route::get('/reservation', function () {
    return Inertia::render('reservation');
})->name('reservation');

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

// Public page: Cek Status Seat
Route::get('/cek-status', function () {
    return Inertia::render('check-status');
})->name('check-status');

// Public page: Contact
Route::get('/contact', function () {
    return Inertia::render('contact');
})->name('contact');

Route::middleware(['auth', 'verified', 'admin'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    // Dashboard API
    Route::get('api/dashboard/stats', [\App\Http\Controllers\DashboardController::class, 'getTodayStats'])->name('dashboard.stats');

    // Manage Booking Page
    Route::get('manage-booking', [\App\Http\Controllers\ManageBookingController::class, 'index'])->name('manage-booking');
    Route::post('manage-booking/{booking}/status', [\App\Http\Controllers\ManageBookingController::class, 'updateStatus'])->name('manage-booking.update-status');
    Route::put('manage-booking/{booking}/reschedule', [\App\Http\Controllers\ManageBookingController::class, 'reschedule'])->name('manage-booking.reschedule');
    
    // Booking dari Admin Page
    Route::get('admin-booking', function () {
        return Inertia::render('admin/admin-booking');
    })->name('admin-booking');

    // Settings Page
    Route::get('setting-booking', function () {
        return Inertia::render('admin/settings');
    })->name('setting-booking');
    
    // Settings API (for testing)
    Route::post('api/shift-availability', [App\Http\Controllers\Api\ShiftAvailabilityController::class, 'saveAvailability']);
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
