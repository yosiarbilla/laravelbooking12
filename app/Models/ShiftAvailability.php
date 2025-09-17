<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ShiftAvailability extends Model
{
    use HasFactory;

    protected $table = 'shift_availability'; // Specify table name

    protected $fillable = [
        'date',
        'shift_a',
        'shift_b',
        'shift_c',
    ];

    protected $casts = [
        'date' => 'date',
        'shift_a' => 'boolean',
        'shift_b' => 'boolean',
        'shift_c' => 'boolean',
    ];
}