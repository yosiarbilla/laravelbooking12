<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Booking extends Model
{
    protected $fillable = [
        'invoice_number',
        'user_id',
        'seat_id',
        'booking_date',
        'shift',
        'category',
        'full_name',
        'phone_number',
        'email',
        'document_path',
        'payment_proof_path',
        'status',
        'rejection_reason',
        'is_admin_booking',
        'is_two_shift_booking',
    ];

    protected $casts = [
        'booking_date' => 'date',
    ];

    public function seat(): BelongsTo
    {
        return $this->belongsTo(Seat::class, 'seat_id');
    }
}
