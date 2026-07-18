<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Booking extends Model
{
    protected $fillable = [
        'user_id', 
        'event_id', 
        'seat_id', 
        'status', 
        'confirmation_code', 
        'booked_at'
    ];

    /**
     * 👥 බුකින් එක කරපු Customer ගේ විස්තර ලබා ගැනීම
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    /**
     * 📅 අදාළ ඉවෙන්ට් එකේ විස්තර ලබා ගැනීම
     */
    public function event(): BelongsTo
    {
        return $this->belongsTo(Event::class, 'event_id');
    }

    /**
     * 🪑 වෙන්කරවා ගත් අසුනේ (Seat) විස්තර ලබා ගැනීම
     */
    public function seat(): BelongsTo
    {
        return $this->belongsTo(Seat::class, 'seat_id');
    }
}