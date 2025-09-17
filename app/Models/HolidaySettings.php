<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class HolidaySettings extends Model
{
    use HasFactory;

    protected $table = 'holiday_settings';

    protected $fillable = [
        'start_date',
        'end_date',
        'description',
        'is_active',
    ];

    protected $casts = [
        'start_date' => 'date',
        'end_date' => 'date',
        'is_active' => 'boolean',
    ];

    /**
     * Check if a date falls within any active holiday period
     */
    public static function isHoliday($date)
    {
        return self::where('is_active', true)
            ->where('start_date', '<=', $date)
            ->where('end_date', '>=', $date)
            ->exists();
    }

    /**
     * Get the current active holiday period
     */
    public static function getCurrentHoliday()
    {
        $today = now()->toDateString();
        
        return self::where('is_active', true)
            ->where('start_date', '<=', $today)
            ->where('end_date', '>=', $today)
            ->first();
    }
}